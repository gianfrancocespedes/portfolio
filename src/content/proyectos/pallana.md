---
titulo: Pallana
subtitulo: Guardar enlaces y encontrarlos
resumen: App para guardar enlaces de cualquier sitio desde el menú Compartir y encontrarlos después. En Android, iOS y web, con la misma cuenta.
resumenCorto: "Guarda enlaces desde el menú Compartir y los encuentra después."
orden: 2
columnas: 5
estado: en-desarrollo
tecnologias: [Go, PostgreSQL, Astro, React, React Native, Expo, SQLite, Swift, Kotlin, Clerk]
repos:
  - { nombre: pallana, etiqueta: Repositorio }
capturas:
  - imagen: ../../assets/proyectos/pallana-web-lista.webp
    alt: "Lista de enlaces de Pallana en la web, agrupada por fecha, con las etiquetas a la izquierda"
  - imagen: ../../assets/proyectos/pallana-android-lista.webp
    alt: "Lista de enlaces de Pallana en Android, con el tema oscuro"
  - imagen: ../../assets/proyectos/pallana-web-detalle.webp
    alt: "Detalle de un enlace abierto a la derecha de la lista"
    pie: "El detalle se abre junto a la lista, sin perderla de vista."
  - imagen: ../../assets/proyectos/pallana-web-iconos.webp
    alt: "Selector de iconos para la etiqueta «Recetas», con sugerencias y categorías"
    pie: "Iconos sugeridos a partir del nombre de la etiqueta."
  - imagen: ../../assets/proyectos/pallana-web-copias.webp
    alt: "Ventana con las dos copias de un mismo video y la opción de borrar cada una"
    pie: "Las copias de un enlace, juntas para borrar las que sobren."
  - imagen: ../../assets/proyectos/pallana-web-lista-oscuro.webp
    alt: "Lista de enlaces en la web, con el tema oscuro"
    pie: "La misma lista con el tema oscuro."
  - imagen: ../../assets/proyectos/pallana-ios-compartir.webp
    alt: "Pantalla de Compartir en iOS, con la etiqueta Viajes elegida"
    pie: "Compartir en iOS."
  - imagen: ../../assets/proyectos/pallana-android-compartir.webp
    alt: "Pantalla de Compartir en Android, con el tema oscuro"
    pie: "Compartir en Android."
  - imagen: ../../assets/proyectos/pallana-ios-detalle.webp
    alt: "Detalle de un enlace en iOS, con su título, descripción y etiquetas"
    pie: "El detalle de un enlace."
  - imagen: ../../assets/proyectos/pallana-ios-busqueda.webp
    alt: "Búsqueda de «machu» en iOS, con la coincidencia resaltada"
    pie: "Resultados mientras se escribe."
arquitectura:
  - nodos:
      - { nombre: Compartir, detalle: Swift y Kotlin, tipo: cliente }
    enlace: guarda en el teléfono
    soloPrimero: true
  - nodos:
      - { nombre: App móvil, detalle: React Native + SQLite, tipo: cliente }
      - { nombre: Web, detalle: Astro + React, tipo: cliente }
    enlace: REST con tipos de OpenAPI
  - nodos:
      - { nombre: API, detalle: Go + Huma, tipo: servicio }
    enlace: SQL y servicios
  - nodos:
      - { nombre: PostgreSQL, detalle: Búsqueda sin tildes, tipo: datos }
      - { nombre: Clerk, detalle: Cuentas, tipo: externo }
      - { nombre: Sitios enlazados, detalle: "Título, autor y logo", tipo: externo }
---

## El problema

Guardamos enlaces en muchos sitios: favoritos, chats con uno mismo, capturas de pantalla. Luego no aparecen. Pallana los reúne en una lista ligera donde cada enlace ocupa una línea: logo, autor o sitio, y título.

El nombre viene del quechua *pallay*, «recoger» o «cosechar».

## Qué hace

- **Guarda desde el menú Compartir** del teléfono, con descripción y etiquetas opcionales. En la web basta con pegar la dirección, o un texto que la contenga.
- **Completa el título, el autor y el logo** en segundo plano, visitando la página enlazada. Guardar no espera a esa visita.
- **Busca mientras escribes** en el título, el autor, la dirección y la descripción, sin importar las tildes ni el orden de las palabras. Se combina con una o varias etiquetas.
- **Etiquetas con icono y color**, a elegir entre 589 iconos que se buscan en español y en inglés a la vez.
- **Señala los duplicados** sin bloquearlos. Reconoce el mismo enlace aunque cambien los parámetros de seguimiento o llegue acortado, como `youtu.be` y `youtube.com`.
- **Funciona sin conexión en el móvil:** consultar, buscar, guardar y editar. Los cambios se envían al volver la red.
- **Conserva lo borrado 30 días** en la papelera, con su descripción y sus etiquetas.
- **En español e inglés**, con tema claro y oscuro.

## Estado

La web, la API y las apps están programadas y probadas en desarrollo. Falta probarlas en teléfonos físicos y publicarlas.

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
