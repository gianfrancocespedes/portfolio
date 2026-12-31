import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const proyectos = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/proyectos" }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      // Para listas donde el título completo no cabe.
      tituloCorto: z.string().optional(),
      subtitulo: z.string(),
      resumen: z.string(),
      // Una frase para la tarjeta; el resumen completo va en el detalle.
      resumenCorto: z.string(),
      orden: z.number(),
      // Columnas que ocupa la tarjeta, de 12.
      columnas: z.union([z.literal(5), z.literal(7), z.literal(12)]),
      estado: z.enum(["publicado", "en-desarrollo"]).default("publicado"),
      // La tarjeta muestra las tres primeras.
      tecnologias: z.array(z.string()),
      // Solo se enlazan los repos públicos: lo decide src/lib/repos.ts al compilar.
      repos: z.array(z.object({ nombre: z.string(), etiqueta: z.string() })).default([]),
      demo: z.object({ url: z.url(), etiqueta: z.string() }).optional(),
      // De arriba abajo. "enlace" describe la conexión con el nivel siguiente.
      arquitectura: z
        .array(
          z.object({
            nodos: z.array(
              z.object({
                nombre: z.string(),
                detalle: z.string().optional(),
                tipo: z.enum(["cliente", "servicio", "datos", "externo"]),
              }),
            ),
            enlace: z.string().optional(),
          }),
        )
        .default([]),
      capturas: z.array(z.object({ imagen: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { proyectos };
