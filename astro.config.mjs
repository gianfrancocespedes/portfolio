import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://gianfrancocespedes.dev",
  integrations: [sitemap()],
  // El valor por defecto ("jsx") elimina los saltos de línea entre etiquetas
  // en línea y pegaría palabras en los textos con <span>.
  compressHTML: true,
  // El CSS va dentro de cada página: en la primera visita, el navegador empieza
  // a pintar sin esperar a otro archivo.
  build: { inlineStylesheets: "always" },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Antonio",
      cssVariable: "--fuente-antonio",
      // La letra de reserva es mucho más ancha y el nombre de la portada se vería
      // encoger: es mejor que los titulares esperen a la suya.
      display: "block",
      weights: ["700"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Figtree",
      cssVariable: "--fuente-figtree",
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Shantell Sans",
      cssVariable: "--fuente-shantell",
      weights: ["600"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Conserva prefijos como -webkit-backdrop-filter.
      cssTarget: ["chrome111", "edge111", "firefox128", "safari16.4", "ios16.4"],
    },
  },
});
