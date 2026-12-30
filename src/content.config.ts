import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const proyectos = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/proyectos" }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      subtitulo: z.string(),
      resumen: z.string(),
      orden: z.number(),
      // Espacio que ocupa la tarjeta en el bento grid.
      tamano: z.enum(["grande", "ancho", "normal", "completo"]).default("normal"),
      estado: z.enum(["publicado", "en-desarrollo"]).default("publicado"),
      tecnologias: z.array(z.string()),
      // Solo se enlazan los repos públicos: lo decide src/lib/repos.ts al compilar.
      repos: z.array(z.object({ nombre: z.string(), etiqueta: z.string() })).default([]),
      demo: z.object({ url: z.url(), etiqueta: z.string() }).optional(),
      // Puntos breves para la tarjeta grande.
      destacados: z.array(z.string()).default([]),
      // De arriba abajo. "enlace" describe la conexión con el nivel siguiente.
      arquitectura: z
        .array(
          z.object({
            nodos: z.array(z.object({ nombre: z.string(), detalle: z.string().optional() })),
            enlace: z.string().optional(),
          }),
        )
        .default([]),
      capturas: z.array(z.object({ imagen: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { proyectos };
