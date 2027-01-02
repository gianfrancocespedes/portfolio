const navbar = document.querySelector<HTMLElement>(".navbar")!;
const menuButton = document.querySelector<HTMLButtonElement>(".navbar__menu")!;
const links = document.querySelector<HTMLElement>(".navbar__links")!;
const sections = document.querySelectorAll<HTMLElement>("main section[id]");

const MOBILE_BREAKPOINT = 1024; // coincide con el prefijo lg: de Tailwind
const NAVBAR_SCROLL_OFFSET = 40;

/* Menú móvil */

// Clases de Tailwind que forman cada estado del panel deslizante.
const MENU_OPEN = ["visible", "opacity-100", "translate-x-0"];
const MENU_CLOSED = ["invisible", "opacity-0", "translate-x-full"];

function setMenu(open: boolean) {
  links.classList.remove(...(open ? MENU_CLOSED : MENU_OPEN));
  links.classList.add(...(open ? MENU_OPEN : MENU_CLOSED));
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  // Evita que el fondo se desplace mientras el panel ocupa la pantalla.
  document.body.style.overflow = open ? "hidden" : "";
}

const menuCerrado = () => links.classList.contains("translate-x-full");

function toggleMenu() {
  if (window.innerWidth >= MOBILE_BREAKPOINT) return;
  setMenu(menuCerrado());
}

menuButton.addEventListener("click", toggleMenu);
// Al pulsar un enlace el panel debe cerrarse antes de saltar a la sección.
links.addEventListener("click", (event) => {
  if ((event.target as Element).closest("a")) toggleMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menuCerrado()) setMenu(false);
});

// Al cruzar el breakpoint hay que dejar el panel cerrado. Las clases de estado
// se conservan siempre: en escritorio las neutralizan los prefijos lg:, y si se
// quitaran, el <ul> quedaría como una capa fija a pantalla completa tapando el
// contenido (y sin translate-x-full el siguiente toggle abriría al revés).
let eraMovil = window.innerWidth < MOBILE_BREAKPOINT;

window.addEventListener("resize", () => {
  const esMovil = window.innerWidth < MOBILE_BREAKPOINT;
  if (esMovil === eraMovil) return;
  eraMovil = esMovil;
  setMenu(false);
});

/* Arriba del todo el navbar va suelto; al bajar, flota en su barra. Con el pie a
   la vista, el fondo que asoma en el rebote del scroll pasa a ser el del pie. */

const barra = navbar.querySelector<HTMLElement>(".contenedor")!;
const bandas = document.querySelectorAll<HTMLElement>(".oscura");
const CENTRO_BARRA = 40; // 0.5rem de margen y la mitad de sus 4rem

let ticking = false;
let pieVisible = false;

/** Si la barra está sobre una zona azul tan ancha como ella. */
const sobreOscuro = () =>
  [...bandas].some((banda) => {
    const { top, bottom, width } = banda.getBoundingClientRect();
    return top <= CENTRO_BARRA && bottom > CENTRO_BARRA && width > barra.offsetWidth * 0.8;
  });

function updateScroll() {
  const scrolled = window.scrollY > NAVBAR_SCROLL_OFFSET;
  navbar.classList.toggle("flotante", scrolled);
  navbar.classList.toggle("sobre-oscuro", scrolled && sobreOscuro());
  document.documentElement.classList.toggle("final", scrolled && pieVisible);
  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateScroll);
  },
  { passive: true },
);

updateScroll();

new IntersectionObserver(([pie]) => {
  pieVisible = pie.isIntersecting;
  updateScroll();
}).observe(document.querySelector("footer")!);

/* Link activo del navbar según la sección visible. En las páginas de proyecto
   no hay secciones con id, así que se queda el que marca el HTML. */

function setActiveLink(sectionId: string) {
  links.querySelector(".active")?.classList.remove("active");
  links.querySelector(`[data-ref="${CSS.escape(sectionId)}"]`)?.classList.add("active");
}

// rootMargin recorta la franja de detección a una banda central, de modo que
// la sección activa sea la que realmente domina la pantalla. En la frontera
// entre dos hay que recordar ambas: al salir una, la otra no vuelve a avisar.
const visibles = new Set<Element>();
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) visibles.add(target);
      else visibles.delete(target);
    });
    const actual = [...sections].filter((section) => visibles.has(section)).pop();
    if (actual) setActiveLink(actual.id);
  },
  { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
);

sections.forEach((section) => observer.observe(section));

/* Año del footer, para que no envejezca solo */

const anio = document.getElementById("anio");
if (anio) anio.textContent = String(new Date().getFullYear());

/* Los enlaces a secciones no dejan su ancla en la URL ni en el historial. El href
   se conserva: sirve sin JavaScript, en otra pestaña y desde otras páginas. */

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="/#"]');
  if (!link || link.pathname !== location.pathname) return;
  const section = document.getElementById(link.hash.slice(1));
  if (!section) return;

  event.preventDefault();
  // El navegador movería el foco a la sección; sin ancla hay que hacerlo a mano.
  section.tabIndex = -1;
  section.addEventListener("blur", () => section.removeAttribute("tabindex"), { once: true });
  section.focus({ preventScroll: true });
  section.scrollIntoView();
});

/* Al llegar con ancla, coloca la página sin esperar al navegador, que puede
   hacerlo después de activar el desplazamiento suave y bajaría animado. El ancla
   se borra tras cargar: hasta entonces el navegador la usa para no perder el sitio. */

const destino = location.hash ? document.getElementById(location.hash.slice(1)) : null;
if (destino && window.scrollY === 0) destino.scrollIntoView();
if (destino?.matches("main section, .tarjeta")) {
  window.addEventListener("load", () => {
    history.replaceState(history.state, "", location.pathname + location.search);
  });
}

/* Desplazamiento suave. Se activa tras cargar: si estuviera desde el principio,
   al llegar a /#proyectos desde otra página se bajaría animado desde arriba. */

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("load", () => document.documentElement.classList.add("scroll-suave"));
}

export {};
