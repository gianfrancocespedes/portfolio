export const CV = {
  href: "/assets/CV_Gianfranco_Cespedes.pdf",
  archivo: "Gianfranco Cespedes - CV.pdf",
};

export const GITHUB = "https://github.com/gianfrancocespedes";

export const contactos = [
  { icono: "email", nombre: "Email", valor: "gianmcf2@gmail.com", href: "mailto:gianmcf2@gmail.com" },
  // Enlace por nombre de usuario: no expone el número de teléfono.
  { icono: "whatsapp", nombre: "WhatsApp", valor: "@gianmcf2", href: "https://wa.me/gianmcf2" },
  {
    icono: "linkedin",
    nombre: "LinkedIn",
    valor: "gianfrancocespedes",
    href: "https://www.linkedin.com/in/gianfrancocespedes",
  },
  { icono: "github", nombre: "GitHub", valor: "gianfrancocespedes", href: GITHUB },
] as const;
