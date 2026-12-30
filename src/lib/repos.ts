const USUARIO = "gianfrancocespedes";
const INTENTOS = 3;
const ESPERA_MAXIMA = 10_000;

export interface Repo {
  nombre: string;
  etiqueta: string;
}

export interface RepoPublico extends Repo {
  url: string;
}

const consultas = new Map<string, Promise<boolean>>();

const pausa = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Pregunta a GitHub sin autenticación: un repo privado responde 404, igual que
 * uno que no existe. Se usa la web y no la API porque esta limita a 60
 * peticiones por hora por IP, y las IP de Cloudflare Pages son compartidas.
 */
async function consultar(nombre: string): Promise<boolean> {
  const url = `https://github.com/${USUARIO}/${nombre}`;
  let motivo = "";

  for (let intento = 1; intento <= INTENTOS; intento++) {
    try {
      const { status } = await fetch(url, {
        method: "HEAD",
        signal: AbortSignal.timeout(ESPERA_MAXIMA),
      });
      if (status === 200) return true;
      if (status === 404) return false;
      motivo = `respondió ${status}`;
    } catch (error) {
      motivo = error instanceof Error ? error.message : String(error);
    }
    if (intento < INTENTOS) await pausa(1000 * intento);
  }

  const aviso = `No se pudo saber si el repo "${nombre}" es público: ${motivo}.`;
  // En Cloudflare se corta el build y sigue en línea la versión anterior.
  if (process.env.CF_PAGES) throw new Error(aviso);
  console.warn(`${aviso} Se oculta su enlace.`);
  return false;
}

export function esPublico(nombre: string): Promise<boolean> {
  let consulta = consultas.get(nombre);
  if (!consulta) {
    consulta = consultar(nombre);
    consultas.set(nombre, consulta);
  }
  return consulta;
}

/** Repos que se pueden enlazar. Los privados no llegan nunca al HTML. */
export async function reposPublicos(repos: Repo[]): Promise<RepoPublico[]> {
  const visibles = await Promise.all(repos.map((repo) => esPublico(repo.nombre)));
  return repos
    .filter((_, i) => visibles[i])
    .map((repo) => ({ ...repo, url: `https://github.com/${USUARIO}/${repo.nombre}` }));
}
