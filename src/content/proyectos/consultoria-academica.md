---
titulo: Sistema de gestión de consultoría académica
tituloCorto: Consultoría académica
subtitulo: Plataforma de gestión interna
resumen: Plataforma para gestionar estudiantes, asesores, pagos y procesos de tesis, con permisos por rol, recordatorios automáticos por WhatsApp y reportes con gráficos.
resumenCorto: "Estudiantes, asesores, pagos y tesis en un solo sistema, donde cada rol ve solo lo suyo."
orden: 4
columnas: 12
tecnologias: [Go, PostgreSQL, JWT, Cloudflare R2, WebSocket, Astro, React, D3.js]
repos:
  - { nombre: consultora143-back, etiqueta: Backend }
  - { nombre: consultora143-front, etiqueta: Frontend }
arquitectura:
  - nodos:
      - { nombre: Web, detalle: Astro + React, tipo: cliente }
    enlace: REST + WebSocket
  - nodos:
      - { nombre: API, detalle: Go + gorilla/mux, tipo: servicio }
    enlace: datos, archivos y mensajes
  - nodos:
      - { nombre: PostgreSQL, tipo: datos }
      - { nombre: Cloudflare R2, detalle: Archivos, tipo: datos }
      - { nombre: WhatsApp, detalle: whatsmeow, tipo: externo }
---

## El problema

Una consultoría académica coordina a la vez estudiantes, asesores, entregas y cobros. El sistema reúne ese trabajo en un solo lugar y da a cada área la información que necesita, sin mostrarle el resto.

## Qué hace

- **Sigue cada servicio** desde la venta hasta la conformidad del estudiante, con sus avances y asesorías.
- **Controla ventas, pagos y vencimientos.**
- **Envía recordatorios por WhatsApp** cada mañana a los estudiantes con entregas pendientes.
- **Guarda documentos y comprobantes** en Cloudflare R2, tras validar el tipo de archivo.
- **Muestra paneles por rol y reportes** de ingresos, cumplimiento y conformidad, con gráficos en D3.js.

## Decisiones técnicas

### Cinco roles con permisos independientes

Operaciones, cobranzas, ventas y asesores ven solo lo suyo; gerencia hereda los permisos de las demás áreas. Un middleware lo comprueba antes de llegar a cada ruta.

### Una API de más de cien rutas con un único formato de respuesta

Todas devuelven la misma estructura, con un identificador de petición que permite seguir un error desde la pantalla hasta el servidor.

### Límites distintos según la ruta

El inicio de sesión admite muchas menos peticiones por minuto que el resto de la API.

### Tareas programadas dentro del propio servicio

Los recordatorios, la limpieza de archivos y el resumen de actividad se ejecutan con cron en la zona horaria de Lima.

### Estado de WhatsApp en tiempo real

El panel recibe por WebSocket si la conexión sigue activa.
