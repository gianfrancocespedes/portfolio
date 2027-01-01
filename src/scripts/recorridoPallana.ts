/* Demostración de la página de Pallana: el enlace se guarda en el teléfono y
   después llega a la web con su título. */

const raiz = document.querySelector<HTMLElement>("[data-pallana]");
if (raiz) iniciar(raiz);

function iniciar(raiz: HTMLElement) {
  const buscar = <T extends HTMLElement>(selector: string) => raiz.querySelector<T>(selector)!;
  const guardar = buscar<HTMLButtonElement>("[data-guardar]");
  const repetir = buscar<HTMLButtonElement>("[data-repetir]");
  const mensaje = buscar("[data-mensaje]");
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

  const MENSAJES = [
    "Toca «Guardar enlace», como harías desde cualquier app del teléfono.",
    "Guardado en el teléfono. Así no depende de la conexión.",
    "Enviando. El servidor visita la página y busca su título.",
    "Listo. La web muestra el mismo enlace, con su título y su etiqueta.",
  ];
  let tocado = false;

  const pausa = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  function pintar(paso: number) {
    raiz.dataset.paso = String(paso);
    guardar.disabled = paso !== 0;
    repetir.disabled = paso !== 3;
    mensaje.textContent = MENSAJES[paso];
  }

  function resaltar(pantalla: string) {
    if (sinMovimiento.matches) return;
    const el = buscar(`[data-pantalla="${pantalla}"]`);
    el.classList.add("activo");
    setTimeout(() => el.classList.remove("activo"), 450);
  }

  async function reproducir() {
    pintar(1);
    resaltar("telefono");
    await pausa(1500);
    pintar(2);
    await pausa(1500);
    // El botón pulsado quedó desactivado: el foco pasa al siguiente.
    const conFoco = document.activeElement === document.body && tocado;
    pintar(3);
    resaltar("web");
    if (conFoco) repetir.focus({ preventScroll: true });
  }

  function alTocar(accion: () => void) {
    return () => {
      tocado = true;
      // Solo se anuncia lo que provoca la persona, no la demostración inicial.
      mensaje.setAttribute("aria-live", "polite");
      accion();
    };
  }

  guardar.addEventListener("click", alTocar(reproducir));
  repetir.addEventListener(
    "click",
    alTocar(() => {
      pintar(0);
      guardar.focus({ preventScroll: true });
    }),
  );
  pintar(0);
  repetir.classList.remove("invisible");

  // Una sola demostración, cuando se ve por primera vez.
  if (!sinMovimiento.matches) {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observador.disconnect();
        setTimeout(() => {
          if (!tocado) reproducir();
        }, 900);
      },
      { threshold: 0.35 },
    );
    observador.observe(raiz);
  }
}

export {};
