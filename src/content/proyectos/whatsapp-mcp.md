---
titulo: WhatsApp MCP
subtitulo: Servidor MCP para agentes de IA
resumen: Servidor que permite a un agente de IA enviarte mensajes de WhatsApp. Funciona con cualquier cliente MCP compatible con Streamable HTTP y OAuth.
resumenCorto: "Permite que un agente de IA te avise por WhatsApp, solo a ti."
orden: 3
columnas: 5
tecnologias: [Go, MCP, OAuth 2.1, PostgreSQL, Docker]
repos:
  - { nombre: whatsapp-mcp, etiqueta: Repositorio }
arquitectura:
  - nodos:
      - { nombre: Agente de IA, detalle: Cualquier cliente MCP, tipo: externo }
    enlace: Streamable HTTP + OAuth
  - nodos:
      - { nombre: whatsapp-mcp, detalle: Go, tipo: servicio }
    enlace: sesión y tokens
  - nodos:
      - { nombre: PostgreSQL, tipo: datos }
      - { nombre: WhatsApp, detalle: whatsmeow, tipo: externo }
---

## El problema

Un agente de IA puede revisar tu correo cada mañana, pero si encuentra algo urgente necesita una forma de avisarte. Este servidor le da esa salida: un mensaje de WhatsApp a tu número.

## Qué hace

- **Expone cuatro herramientas MCP:** enviar un mensaje, consultar el estado, vincular el teléfono y cerrar la sesión.
- **Se vincula sin QR.** El agente entrega un código de ocho caracteres que se escribe en el teléfono del bot.
- **Incluye su propio servidor OAuth**, con registro de clientes, página de autorización y renovación de tokens.
- **Se despliega con Docker** en cualquier plataforma que tenga PostgreSQL.

Es un proyecto no oficial, sin relación con WhatsApp ni con Meta.

## Decisiones técnicas

### El destinatario no es un parámetro

El número que envía y el que recibe se fijan en la configuración, y el agente solo decide el texto. Aunque se equivoque o lo manipulen, no puede escribir a nadie más.

### Protección contra fuerza bruta

La contraseña de autorización es la única barrera del flujo, así que tiene un mínimo de 32 caracteres y la página se bloquea 15 minutos tras cinco fallos.

### Tokens guardados como hash

Los códigos y tokens de OAuth se almacenan solo como SHA-256.

### Una sola instancia, garantizada por la base de datos

Dos procesos con la misma sesión de WhatsApp se expulsan entre sí. Un *advisory lock* de PostgreSQL lo impide, también durante un redespliegue.

### Dos comprobaciones de salud

Una mira solo la base de datos y sirve para desplegar; la otra indica si WhatsApp está conectado y sirve para vigilar el servicio.
