import { getCollection } from "astro:content";

export async function proyectosEnOrden() {
  const proyectos = await getCollection("proyectos");
  return proyectos.sort((a, b) => a.data.orden - b.data.orden);
}
