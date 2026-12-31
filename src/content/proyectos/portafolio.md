---
titulo: Este portafolio
subtitulo: Sitio estático en Astro
resumen: Sitio estático con una página por proyecto y transiciones nativas del navegador. Durante la compilación comprueba qué repositorios son públicos y solo enlaza esos.
resumenCorto: "Al compilarse, pregunta a GitHub qué repositorios son públicos y solo enlaza esos."
orden: 9
columnas: 12
tecnologias: [Astro, Tailwind CSS, TypeScript, View Transitions, Cloudflare Pages]
repos:
  - { nombre: portfolio, etiqueta: Repositorio }
capturas:
  - imagen: ../../assets/proyectos/portafolio-inicio.webp
    alt: Portada del portafolio con el nombre en grande, el retrato dibujado y un cable que une las especialidades
arquitectura:
  - nodos:
      - { nombre: Markdown, detalle: Un archivo por proyecto, tipo: datos }
      - { nombre: GitHub, detalle: Visibilidad de los repos, tipo: externo }
    enlace: compilación
  - nodos:
      - { nombre: Astro, detalle: HTML y CSS estáticos, tipo: servicio }
    enlace: despliegue
  - nodos:
      - { nombre: Cloudflare Pages, tipo: externo }
---

## El problema

La primera versión era un único archivo HTML con Tailwind compilado en el navegador. Servía para una página, pero contar cada proyecto con detalle habría obligado a copiar la cabecera, el menú y los estilos una y otra vez.

## Qué hace

- **Genera una página por proyecto** a partir de un archivo Markdown.
- **Oculta los enlaces a código privado** sin tener que recordarlo.
- **Respeta la preferencia de movimiento reducido** y se puede recorrer con el teclado.

## Decisiones técnicas

### Sin framework de interfaz

Astro entrega HTML y CSS. El único JavaScript es el del menú, la sección activa, el botón de copiar el correo, la demostración de Pendify y unas líneas que coordinan el dibujo del retrato.

### Transiciones entre páginas solo con CSS

La tarjeta y la cabecera del proyecto comparten nombre de transición, y el navegador anima el paso de una a otra. Donde no hay soporte, la navegación es la normal.

### La visibilidad se consulta al compilar

El build pregunta a GitHub por cada repositorio, sin credenciales. Si no obtiene una respuesta clara, el despliegue se detiene y sigue en línea la versión anterior.

### Contenido con esquema

Los datos de cada proyecto se validan al compilar, así que un campo mal escrito no llega a publicarse.
