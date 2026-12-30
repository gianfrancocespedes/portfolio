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

/* Fondo del navbar según el scroll */

const NAVBAR_SCROLLED = ["bg-fondo/85", "backdrop-blur-md", "border-b", "border-line/60"];

let ticking = false;

function updateNavbar() {
  const scrolled = window.scrollY > NAVBAR_SCROLL_OFFSET;
  NAVBAR_SCROLLED.forEach((cls) => navbar.classList.toggle(cls, scrolled));
  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateNavbar);
  },
  { passive: true },
);

updateNavbar();

/* Link activo del navbar según la sección visible. En las páginas de proyecto
   no hay secciones con id, así que se queda el que marca el HTML. */

const ACTIVE_LINK = ["text-accent", "bg-accent/10"];
const IDLE_LINK = ["text-slate-400"];

function paintLink(item: Element | null, isActive: boolean) {
  const anchor = item?.querySelector("a");
  if (!anchor) return;
  ACTIVE_LINK.forEach((cls) => anchor.classList.toggle(cls, isActive));
  IDLE_LINK.forEach((cls) => anchor.classList.toggle(cls, !isActive));
}

function setActiveLink(sectionId: string) {
  const current = links.querySelector(".active");
  const next = links.querySelector(`[data-ref="${CSS.escape(sectionId)}"]`);
  if (!next || current === next) return;

  current?.classList.remove("active");
  paintLink(current, false);
  next.classList.add("active");
  paintLink(next, true);
}

// rootMargin recorta la franja de detección a una banda central, de modo que
// la sección activa sea la que realmente domina la pantalla.
const observer = new IntersectionObserver(
  (entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry) => setActiveLink(entry.target.id));
  },
  { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
);

sections.forEach((section) => observer.observe(section));

/* Año del footer, para que no envejezca solo */

const anio = document.getElementById("anio");
if (anio) anio.textContent = String(new Date().getFullYear());

/* Animaciones de entrada */

// Si el visitante pidió reducir el movimiento, se muestra todo sin animar.
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Coloca la página en su ancla antes de medir qué se ve y qué no.
if (location.hash && window.scrollY === 0) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

if (!prefersReducedMotion) {
  window.addEventListener("load", () => document.documentElement.classList.add("scroll-suave"));

  // Solo se oculta lo que queda por debajo de la pantalla. Lo que ya se ve debe
  // seguir visible: al volver de un proyecto, su tarjeta participa en la
  // transición y no puede estar transparente.
  const revealTargets = [...document.querySelectorAll(".reveal")].filter(
    (el) => el.getBoundingClientRect().top >= window.innerHeight,
  );
  revealTargets.forEach((el) => el.classList.add("opacity-0"));

  const revealObserver = new IntersectionObserver(
    (entries, self) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("opacity-0");
        entry.target.classList.add("animate-fade-up");
        self.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
}

export {};
