/* Demostración de la página de Pendify: los cambios esperan en una cola, salen en orden y
   el servidor aplica cada uno una sola vez, igual que en Pendify. */

const raiz = document.querySelector<HTMLElement>("[data-recorrido]");
if (raiz) iniciar(raiz);

function iniciar(raiz: HTMLElement) {
  const buscar = <T extends HTMLElement>(selector: string) => raiz.querySelector<T>(selector)!;
  const nodo = (nombre: string) => buscar(`[data-nodo="${nombre}"]`);
  const enTelefono = [...buscar('[data-lista="telefono"]').children];
  const casillasTelefono = enTelefono.map((el) => el.querySelector("button")!);
  const enWeb = [...buscar('[data-lista="web"]').children];
  const casillas = [...buscar("[data-cola]").children];
  const guardado = buscar("[data-guardado]");
  const mensaje = buscar("[data-mensaje]");
  const marcarBoton = buscar<HTMLButtonElement>("[data-marcar]");
  const conexionBoton = buscar<HTMLButtonElement>("[data-conexion]");

  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
  const total = enTelefono.length;

  // Qué tarea lleva cada cambio, por orden: el cambio 1 es orden[0].
  let orden: number[] = [];
  let recibidas = 0;
  let hayRed = true;
  let enviando = false;
  let tocado = false;
  const cola: number[] = [];

  const cambios = (n: number) => (n === 1 ? "1 cambio" : `${n} cambios`);

  function pintar() {
    const marcadas = orden.length;
    const pendientes = marcadas - recibidas;
    const enviadas = orden.slice(0, recibidas);
    enTelefono.forEach((el, i) => el.classList.toggle("hecha", orden.includes(i)));
    casillasTelefono.forEach((el, i) => el.setAttribute("aria-pressed", String(orden.includes(i))));
    enWeb.forEach((el, i) => el.classList.toggle("hecha", enviadas.includes(i)));
    buscar('[data-cuenta="telefono"]').textContent = `${marcadas} de ${total}`;
    buscar('[data-cuenta="web"]').textContent = `${recibidas} de ${total}`;
    casillas.forEach((el, i) => el.classList.toggle("espera", cola.includes(i + 1)));
    guardado.textContent = recibidas ? `Último cambio: ${recibidas}` : "Guarda el cambio";
    raiz.dataset.red = hayRed ? "si" : "no";
    conexionBoton.textContent = hayRed ? "Quitar conexión" : "Recuperar conexión";

    const completo = marcadas === total;
    marcarBoton.textContent = completo && !pendientes ? "Empezar de nuevo" : "Marcar tarea";
    marcarBoton.disabled = completo && pendientes > 0;

    if (!tocado) return;
    let texto = "Cada cambio pasa por una cola antes de salir del teléfono.";
    if (!hayRed) {
      texto = pendientes
        ? `Sin conexión. ${cambios(pendientes)} a salvo en el teléfono.`
        : "Sin conexión. Puedes seguir marcando tareas.";
    } else if (pendientes) {
      texto = pendientes > 1 ? `Enviando ${cambios(pendientes)}, en orden.` : "Enviando el cambio.";
    } else if (recibidas) {
      texto = "Todo guardado. La web ya muestra lo mismo que el teléfono.";
    }
    if (mensaje.textContent !== texto) mensaje.textContent = texto;
  }

  function centro(el: HTMLElement) {
    const base = raiz.getBoundingClientRect();
    const caja = el.getBoundingClientRect();
    return [caja.left - base.left + caja.width / 2, caja.top - base.top + caja.height / 2];
  }

  /** Mueve un cambio de un nodo a otro y resalta el de llegada. */
  async function mover(numero: number, desde: string, hasta: string) {
    if (sinMovimiento.matches) return;
    const ficha = document.createElement("span");
    ficha.className = "cambio";
    ficha.textContent = String(numero);
    ficha.setAttribute("aria-hidden", "true");
    raiz.append(ficha);
    const punto = ([x, y]: number[]) => `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    try {
      await ficha.animate([{ transform: punto(centro(nodo(desde))) }, { transform: punto(centro(nodo(hasta))) }], {
        duration: 480,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
      }).finished;
    } finally {
      ficha.remove();
    }
    nodo(hasta).classList.add("activo");
    setTimeout(() => nodo(hasta).classList.remove("activo"), 250);
  }

  async function enviar() {
    if (enviando) return;
    enviando = true;
    // Con clics muy seguidos, un cambio puede llegar a la cola antes que el
    // anterior: solo sale el que toca.
    while (hayRed && cola[0] === recibidas + 1) {
      const numero = cola[0];
      await mover(numero, "cola", "api");
      // Sale de la cola cuando el servidor lo recibe, no antes.
      cola.shift();
      pintar();
      await Promise.all([mover(numero, "api", "postgres"), mover(numero, "api", "web")]);
      recibidas = numero;
      pintar();
    }
    enviando = false;
  }

  /** Sin una tarea concreta, marca la primera pendiente. */
  async function marcar(tarea = enTelefono.findIndex((_, i) => !orden.includes(i))) {
    if (orden.length === total) {
      if (recibidas < total) return;
      orden = [];
      recibidas = 0;
      pintar();
      return;
    }
    if (orden.includes(tarea)) return;
    const numero = orden.push(tarea);
    pintar();
    await mover(numero, "telefono", "cola");
    cola.push(numero);
    cola.sort((a, b) => a - b);
    pintar();
    enviar();
  }

  function alTocar(accion: () => void) {
    return () => {
      if (!tocado) {
        tocado = true;
        // Solo se anuncia lo que provoca la persona, no la demostración inicial.
        mensaje.setAttribute("aria-live", "polite");
      }
      accion();
    };
  }

  marcarBoton.addEventListener("click", alTocar(() => marcar()));
  casillasTelefono.forEach((boton, i) => {
    boton.disabled = false;
    // Una tarea hecha no se desmarca: la demostración solo avanza.
    boton.addEventListener(
      "click",
      alTocar(() => {
        if (!orden.includes(i)) marcar(i);
      }),
    );
  });
  conexionBoton.addEventListener(
    "click",
    alTocar(() => {
      hayRed = !hayRed;
      pintar();
      if (hayRed) enviar();
    }),
  );
  buscar("[data-controles]").classList.remove("invisible");

  // Una sola demostración, cuando el diagrama se ve por primera vez.
  if (!sinMovimiento.matches) {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observador.disconnect();
        setTimeout(() => {
          if (!tocado) marcar();
        }, 700);
      },
      { threshold: 0.35 },
    );
    observador.observe(raiz);
  }
}

export {};
