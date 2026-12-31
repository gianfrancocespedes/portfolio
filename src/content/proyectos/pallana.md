---
titulo: Pallana
subtitulo: Guardar enlaces y encontrarlos
resumen: App para guardar enlaces de cualquier sitio desde el menú Compartir y encontrarlos después. En Android, iOS y web, con la misma cuenta.
resumenCorto: "Guarda enlaces desde el menú Compartir y los encuentra después."
orden: 2
columnas: 5
estado: en-desarrollo
tecnologias: [Go, PostgreSQL, Astro, React Native, Swift, Kotlin]
repos:
  - { nombre: pallana, etiqueta: Repositorio }
arquitectura:
  - nodos:
      - { nombre: Compartir, detalle: Swift y Kotlin, tipo: cliente }
    enlace: guarda en el teléfono
  - nodos:
      - { nombre: App móvil, detalle: React Native + SQLite, tipo: cliente }
      - { nombre: Web, detalle: Astro + React, tipo: cliente }
    enlace: REST con tipos de OpenAPI
  - nodos:
      - { nombre: API, detalle: Go + Huma, tipo: servicio }
    enlace: SQL
  - nodos:
      - { nombre: PostgreSQL, detalle: Búsqueda sin tildes, tipo: datos }
---

## El problema

Guardamos enlaces en muchos sitios: favoritos, chats con uno mismo, capturas de pantalla. Luego no aparecen. Pallana los reúne en una lista ligera donde cada enlace ocupa una línea: logo, autor o sitio, y título.

El nombre viene del quechua *pallay*, «recoger» o «cosechar».

## Qué hace

- **Guarda desde el menú Compartir** del teléfono, con descripción y etiquetas opcionales.
- **Completa el título, el autor y el logo** en segundo plano, visitando la página enlazada.
- **Etiquetas con icono y color**, a elegir entre 589 iconos que se buscan en español y en inglés a la vez.
- **Señala los duplicados** sin bloquearlos, y conserva lo borrado 30 días en la papelera.

## Decisiones técnicas

### Guardar primero en el teléfono

La pantalla de Compartir escribe siempre en local, haya o no internet, y la app sincroniza después. Ningún enlace depende de la cobertura.

### Código nativo donde hacía falta

La extensión de iOS está hecha en Swift y la recepción en Android en Kotlin. Las librerías disponibles perdían enlaces al arrancar la app o no declaraban soporte para la versión de Expo en uso.

### Visitar páginas ajenas sin abrir la red interna

El servidor descarga direcciones que escribe cualquiera, así que comprueba la IP ya resuelta justo antes de conectar y rechaza las privadas. Un dominio no puede cambiar de destino entre la comprobación y la conexión.

### Una cola con reintentos espaciados

Si un sitio falla, se vuelve a probar al minuto, a los diez minutos, a la hora, a las seis y al día siguiente. Después se da por perdido.

### El contrato sale del código

La API genera su descripción OpenAPI, y de ella se obtienen los tipos de TypeScript de la web y el móvil. El SQL también se convierte en código Go con sqlc.

### Reglas compartidas mediante casos de prueba

Los mismos archivos de casos verifican el tratamiento de los enlaces en las distintas partes del proyecto.
