---
titulo: gmcf.link
subtitulo: Acortador de enlaces
resumen: Acortador de URLs propio que se ejecuta en el borde de la red de Cloudflare, sin servidor ni base de datos que mantener.
resumenCorto: "Acortador de enlaces propio, sin servidor que mantener."
orden: 5
columnas: 5
tecnologias: [JavaScript, Cloudflare Workers, Workers KV]
repos:
  - { nombre: gmcf.link, etiqueta: Repositorio }
demo: { url: "https://gmcf.link", etiqueta: Ver sitio }
capturas:
  - imagen: ../../assets/proyectos/gmcf-link-inicio.webp
    alt: Página de gmcf.link con el formulario para acortar una dirección y los enlaces ya creados
arquitectura:
  - nodos:
      - { nombre: Navegador, tipo: cliente }
    enlace: gmcf.link/código
  - nodos:
      - { nombre: Cloudflare Worker, detalle: JavaScript, tipo: servicio }
    enlace: clave → destino
  - nodos:
      - { nombre: Workers KV, detalle: Enlaces, tipo: datos }
---

## El problema

Quería enlaces cortos con mi propio dominio, sin depender de un servicio externo ni mantener un servidor encendido para algo tan pequeño.

## Qué hace

- **Redirige** cada código a su dirección original.
- **Crea enlaces** con un código elegido o generado al azar.
- **Incluye una página sencilla** para crearlos desde el navegador.

## Decisiones técnicas

### Todo en un Worker

La interfaz, la API y la redirección viven en un único archivo que Cloudflare ejecuta cerca de quien hace clic.

### Workers KV como almacén

Un acortador lee mucho más de lo que escribe y siempre busca por clave, que es justo el caso para el que está pensado KV.

### Escritura protegida

Cualquiera puede seguir un enlace, pero crear o borrar exige una clave.
