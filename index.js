const navbar = document.querySelector(".navbar");
const menuButton = document.querySelector(".navbar__menu");
const links = document.querySelector(".navbar__links");
const sections = document.querySelectorAll("main section");

const MOBILE_BREAKPOINT = 1024; // coincide con el prefijo lg: de Tailwind
const NAVBAR_SCROLL_OFFSET = 40;

/* Menú móvil */

// Clases de Tailwind que forman cada estado del panel deslizante.
const MENU_OPEN = ["visible", "opacity-100", "translate-x-0"];
const MENU_CLOSED = ["invisible", "opacity-0", "translate-x-full"];

function setMenu(open) {
  links.classList.remove(...(open ? MENU_CLOSED : MENU_OPEN));
  links.classList.add(...(open ? MENU_OPEN : MENU_CLOSED));
  menuButton.setAttribute("aria-expanded", String(open));
  // Evita que el fondo se desplace mientras el panel ocupa la pantalla.
  document.body.style.overflow = open ? "hidden" : "";
}

function toggleMenu() {
  if (window.innerWidth >= MOBILE_BREAKPOINT) return;
  setMenu(links.classList.contains("translate-x-full"));
}

menuButton.addEventListener("click", toggleMenu);
// Al pulsar un enlace el panel debe cerrarse antes de saltar a la sección.
links.addEventListener("click", (event) => {
  if (event.target.closest("a")) toggleMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !links.classList.contains("translate-x-full")) setMenu(false);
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

const NAVBAR_SCROLLED = ["bg-base/85", "backdrop-blur-md", "border-b", "border-line/60"];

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
  { passive: true }
);

updateNavbar();

/* Link activo del navbar según la sección visible */

const ACTIVE_LINK = ["text-accent", "bg-accent/10"];
const IDLE_LINK = ["text-slate-400"];

function paintLink(item, isActive) {
  const anchor = item?.querySelector("a");
  if (!anchor) return;
  ACTIVE_LINK.forEach((cls) => anchor.classList.toggle(cls, isActive));
  IDLE_LINK.forEach((cls) => anchor.classList.toggle(cls, !isActive));
}

function setActiveLink(sectionId) {
  const current = links.querySelector(".active");
  const next = links.querySelector(`[data-ref="${CSS.escape(sectionId)}"]`);
  if (!next || current === next) return;

  current?.classList.remove("active");
  paintLink(current, false);
  next.classList.add("active");
  paintLink(next, true);
}

// Estado inicial: todos apagados salvo el que ya viene marcado en el HTML.
links.querySelectorAll(".navbar__link").forEach((item) => {
  paintLink(item, item.classList.contains("active"));
});

// rootMargin recorta la franja de detección a una banda central, de modo que
// la sección activa sea la que realmente domina la pantalla.
const observer = new IntersectionObserver(
  (entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry) => setActiveLink(entry.target.id));
  },
  { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
);

sections.forEach((section) => observer.observe(section));

/* Año del footer, para que no envejezca solo */

const anio = document.getElementById("anio");
if (anio) anio.textContent = String(new Date().getFullYear());

/* Animaciones de entrada */

const revealTargets = document.querySelectorAll(".reveal");

// Si el visitante pidió reducir el movimiento, se muestra todo sin animar.
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealTargets.forEach((el) => el.classList.add("opacity-100"));
} else {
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
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
}
