import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://gianfrancocespedes.dev",
  integrations: [sitemap()],
  // El valor por defecto ("jsx") elimina los saltos de línea entre etiquetas
  // en línea y pegaría palabras en los textos con <span>.
  compressHTML: true,
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Inter",
      cssVariable: "--fuente-inter",
      weights: ["300 800"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "JetBrains Mono",
      cssVariable: "--fuente-mono",
      weights: ["400 500"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "monospace"],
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
