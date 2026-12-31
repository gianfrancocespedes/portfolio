---
titulo: Registro de servicios
subtitulo: Servicios turísticos e impresión
resumen: Sistema para registrar servicios turísticos y generar en PDF las tarjetas que se imprimen para cada uno.
resumenCorto: "Registra servicios turísticos e imprime sus tarjetas en PDF."
orden: 7
columnas: 5
tecnologias: [Go, PostgreSQL, Astro, React, Tailwind CSS]
repos:
  - { nombre: regservices-back, etiqueta: Backend }
  - { nombre: regservices-front, etiqueta: Frontend }
arquitectura:
  - nodos:
      - { nombre: Web, detalle: Astro + React, tipo: cliente }
    enlace: REST
  - nodos:
      - { nombre: API, detalle: Go · net/http, tipo: servicio }
    enlace: SQL
  - nodos:
      - { nombre: PostgreSQL, tipo: datos }
---

## El problema

Cada servicio turístico reúne fecha, pasajero, hora, agencia, guía y dirección del hotel, y todo eso acaba en una tarjeta de papel. El sistema evita escribirla a mano y deja claro cuáles faltan por imprimir.

## Qué hace

- **Registra servicios** y muestra los últimos guardados para confirmar lo que se acaba de escribir.
- **Busca** por agencia o código de referencia, y consulta los de un día concreto.
- **Genera un PDF listo para imprimir** con los servicios pendientes.
- **Marca lo impreso**, para no repetir ni olvidar tarjetas.

## Decisiones técnicas

### Go con la biblioteca estándar

El servidor usa `net/http` y su única dependencia es el driver de PostgreSQL. Para once rutas no hacía falta un framework.

### El PDF se genera en el navegador

Las tarjetas se componen con React y se reparten de 18 en 18 por hoja A4, sin cargar al servidor.

### La impresión es un estado del registro

Cada servicio sabe si está pendiente o impreso, y de ahí sale la lista de trabajo.
