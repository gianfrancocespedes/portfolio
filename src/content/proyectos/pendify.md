---
titulo: Pendify
subtitulo: Agenda semanal de tareas
resumen: Agenda de tareas organizada por semanas que se escribe como un documento. Web y app móvil comparten la misma API, funcionan sin conexión y se sincronizan en tiempo real.
orden: 1
tamano: grande
estado: en-desarrollo
tecnologias: [Go, PostgreSQL, WebSocket, Astro, React, React Native, Expo, Zustand, Clerk]
repos:
  - { nombre: pendify, etiqueta: Repositorio }
destacados:
  - Cada cambio se ve al instante y viaja en una cola que el servidor aplica una sola vez.
  - Crear, mover, repetir y borrar tareas funciona sin conexión.
  - Los recordatorios se pueden completar o posponer desde la propia notificación.
arquitectura:
  - nodos:
      - { nombre: Web, detalle: Astro + React }
      - { nombre: Móvil, detalle: Expo + React Native }
    enlace: HTTPS + WebSocket
  - nodos:
      - { nombre: API, detalle: Go }
    enlace: SQL y servicios
  - nodos:
      - { nombre: PostgreSQL, detalle: Datos }
      - { nombre: Clerk, detalle: Cuentas }
      - { nombre: Avisos, detalle: Web Push y Expo }
---

## El problema

Apuntar una tarea debería costar lo mismo que escribir una línea. Muchas herramientas obligan antes a crear un proyecto, elegir una lista o rellenar un formulario. Pendify parte de otra idea: la semana es un documento. Cada tarea es una línea, Enter crea la siguiente y todo se guarda solo.

## Qué hace

- **Cuatro vistas:** semana, mes, próximos siete días y «Mi día», con las tareas atrasadas siempre a la vista.
- **Repeticiones** que resuelven los casos raros, como el día 31 o el 29 de febrero.
- **Hasta cinco recordatorios por tarea**, con botones para completarla o posponerla sin abrir la app.
- **Uso sin conexión** en la web y en el móvil, también para tareas que se repiten.
- **Interfaz en español e inglés.**

## Decisiones técnicas

- **Una cola de cambios por dispositivo.** La pantalla se actualiza al momento y el envío va por detrás, en orden. Cada cambio lleva un número y el servidor lo comprueba dentro de la misma transacción, así que reenviar tras un corte nunca duplica nada.
- **Identificadores creados en el cliente.** Las tareas nacen con un UUID en el dispositivo. Eso permite crearlas sin red y hace que repetir la petición sea inofensivo.
- **La lógica de negocio no sabe de HTTP.** Cada acción es una función en Go y los controladores solo traducen la petición. La misma regla vale para cualquier otra entrada que se añada después.
- **El próximo aviso se calcula al guardar.** Cada tarea conoce la fecha y hora exactas de su siguiente recordatorio en la zona horaria del usuario. El proceso que los envía lee solo los que ya tocan, en lugar de recorrer todas las tareas.
- **Un motor de repeticiones en Go y otro en JavaScript, con los mismos casos de prueba.** Así el servidor y las apps calculan siempre las mismas fechas, incluso sin conexión.
- **WebSocket con billete de un solo uso.** La conexión en tiempo real se abre con un código que caduca en segundos, y el token de sesión nunca aparece en una URL.
