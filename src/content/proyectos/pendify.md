---
titulo: Pendify
subtitulo: Agenda semanal de tareas
resumen: Agenda de tareas organizada por semanas que se escribe como un documento. Web y app móvil comparten la misma API, funcionan sin conexión y se sincronizan en tiempo real.
resumenCorto: "Una agenda en la que la semana se escribe como un documento. Funciona sin conexión y se sincroniza al momento."
orden: 1
columnas: 7
estado: en-desarrollo
tecnologias: [Go, PostgreSQL, WebSocket, Astro, React, React Native, Expo, Tailwind CSS, Zustand, Clerk]
repos:
  - { nombre: pendify, etiqueta: Repositorio }
capturas:
  - imagen: ../../assets/proyectos/pendify-web-semana.webp
    alt: "Vista semanal de Pendify en la web: siete columnas, de lunes a domingo, con sus tareas"
  - imagen: ../../assets/proyectos/pendify-movil-semana-oscuro.webp
    alt: "Vista semanal de Pendify en el iPhone, con el tema oscuro"
  - imagen: ../../assets/proyectos/pendify-web-mes.webp
    alt: "Vista mensual en la web, con las primeras tareas de cada día"
    pie: "El mes completo. Las tareas se arrastran de un día a otro."
  - imagen: ../../assets/proyectos/pendify-web-buscador.webp
    alt: "El buscador encuentra «Reunión de equipo» aunque se escriba «reunoin»"
    pie: "El buscador entiende las erratas: «reunoin» encuentra «Reunión»."
  - imagen: ../../assets/proyectos/pendify-web-repetir.webp
    alt: "Ficha de una tarea con las opciones de repetición abiertas"
    pie: "Repeticiones sugeridas a partir de la fecha de la tarea."
  - imagen: ../../assets/proyectos/pendify-web-progreso.webp
    alt: "Tu progreso: racha de 23 días y calendario anual de actividad"
    pie: "La racha y la actividad de todo el año."
  - imagen: ../../assets/proyectos/pendify-movil-mi-dia.webp
    alt: "Mi día en el iPhone, con una tarea atrasada y las cuatro de hoy"
    pie: "Mi día, con lo atrasado encima."
  - imagen: ../../assets/proyectos/pendify-movil-ficha.webp
    alt: "Ficha de una tarea en el iPhone, con fecha, hora, repetición y recordatorios"
    pie: "La ficha de una tarea."
  - imagen: ../../assets/proyectos/pendify-movil-mes.webp
    alt: "Vista mensual en el iPhone, con las tareas del día elegido debajo"
    pie: "El mes y el día elegido."
  - imagen: ../../assets/proyectos/pendify-movil-progreso.webp
    alt: "Tu progreso en el iPhone, con la racha y el calendario del mes"
    pie: "La racha, mes a mes."
arquitectura:
  - nodos:
      - { nombre: Web, detalle: Astro + React, tipo: cliente }
      - { nombre: Móvil, detalle: Expo + React Native, tipo: cliente }
    enlace: HTTPS + WebSocket
  - nodos:
      - { nombre: API, detalle: Go, tipo: servicio }
    enlace: SQL y servicios
  - nodos:
      - { nombre: PostgreSQL, detalle: Datos, tipo: datos }
      - { nombre: Clerk, detalle: Cuentas, tipo: externo }
      - { nombre: Avisos, detalle: Web Push y Expo, tipo: externo }
---

## El problema

Apuntar una tarea debería costar lo mismo que escribir una línea. Muchas herramientas obligan antes a crear un proyecto, elegir una lista o rellenar un formulario. Pendify parte de otra idea: la semana es un documento. Cada tarea es una línea, Enter crea la siguiente y todo se guarda solo.

## Qué hace

- **Cuatro vistas:** semana, mes, próximos siete días y «Mi día», con las tareas atrasadas siempre a la vista.
- **Repeticiones** con cualquier regla, como «el último viernes», que resuelven también los casos raros: el día 31 o el 29 de febrero. Un cambio puede valer para una fecha, para las siguientes o para toda la serie.
- **Hasta cinco recordatorios por tarea**, con botones para completarla o posponerla sin abrir la app, y un resumen del día al empezar la jornada.
- **Uso sin conexión** en la web y en el móvil, también para tareas que se repiten. Al volver la red, los cambios aparecen en los demás dispositivos sin recargar.
- **Búsqueda en tareas, notas y listas**, que ignora las tildes y perdona las erratas.
- **Listas** para lo que no tiene fecha: la compra, un viaje, los libros por leer.
- **Progreso:** repaso semanal, racha de días y calendario del año. Se puede ocultar por completo.
- **Papelera de 30 días**, desde la que cada tarea vuelve a su sitio tal como estaba.
- **En español e inglés**, con tema claro y oscuro. La web se puede manejar solo con el teclado.

## Estado

Todo lo anterior funciona en la web y en la app móvil. Falta publicarlo en su dominio, en la App Store y en Google Play.

## Decisiones técnicas

### Una cola de cambios por dispositivo

La pantalla se actualiza al momento y el envío va por detrás, en orden. Cada cambio lleva un número y el servidor lo comprueba dentro de la misma transacción, así que reenviar tras un corte nunca duplica nada.

### Identificadores creados en el cliente

Las tareas nacen con un UUID en el dispositivo. Eso permite crearlas sin red y hace que repetir la petición sea inofensivo.

### La lógica de negocio no sabe de HTTP

Cada acción es una función en Go y los controladores solo traducen la petición. La misma regla vale para cualquier otra entrada que se añada después.

### El próximo aviso se calcula al guardar

Cada tarea conoce la fecha y hora exactas de su siguiente recordatorio en la zona horaria del usuario. El proceso que los envía lee solo los que ya tocan, en lugar de recorrer todas las tareas.

### Un motor de repeticiones en Go y otro en JavaScript, con los mismos casos de prueba

Así el servidor y las apps calculan siempre las mismas fechas, incluso sin conexión.

### Un solo origen para los colores

Los estilos de la web y del móvil se generan desde un mismo archivo. Si un contraste no alcanza el mínimo de accesibilidad, la generación se detiene.

### WebSocket con billete de un solo uso

La conexión en tiempo real se abre con un código que caduca en segundos, y el token de sesión nunca aparece en una URL.
