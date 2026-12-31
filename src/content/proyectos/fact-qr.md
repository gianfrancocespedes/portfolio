---
titulo: Factorización QR
subtitulo: Dos APIs para álgebra matricial
resumen: Dos APIs, en Go y Node.js, que calculan la factorización QR de una matriz y sus estadísticas, con una interfaz web que usa ambas.
resumenCorto: "Dos APIs, en Go y Node.js, que factorizan matrices y las analizan."
orden: 6
columnas: 7
tecnologias: [Go, Fiber, Node.js, Express, React, TypeScript, JWT, Docker]
repos:
  - { nombre: fact-qr, etiqueta: Repositorio }
arquitectura:
  - nodos:
      - { nombre: Web, detalle: React + Nginx, tipo: cliente }
    enlace: matriz
  - nodos:
      - { nombre: qr-api, detalle: Go + Fiber, tipo: servicio }
    enlace: Q y R
  - nodos:
      - { nombre: stats-api, detalle: Node.js + Express, tipo: servicio }
---

## El problema

Nació como un reto técnico: factorizar una matriz rectangular y obtener estadísticas del resultado con dos servicios en lenguajes distintos. Lo interesante era que el cálculo fuera fiable y que los dos servicios se comportaran como un solo sistema.

## Qué hace

- **Calcula Q y R** para matrices rectangulares, con rotación previa opcional.
- **Obtiene estadísticas:** máximo, mínimo, promedio, suma y si la matriz es diagonal.
- **Protege las dos APIs** con JWT.
- **Arranca completo** con un solo comando de Docker Compose.

## Decisiones técnicas

### Householder en lugar de Gram-Schmidt

Cada reflexión es ortogonal por construcción, así que el redondeo no degrada la ortogonalidad de Q. Es el método que usan LAPACK y NumPy.

### Pruebas sobre propiedades, no sobre valores

La factorización QR no es única. Por eso los tests comprueban que Q·R reconstruye la matriz, que Q es ortogonal y que R es triangular superior, con 14 formas escritas a mano y 200 matrices aleatorias.

### Contraste con NumPy

Los resultados coinciden hasta la precisión de máquina, también en matrices mal condicionadas.

### Errores como códigos

La API responde qué falló y en qué celda, y el frontend redacta el mensaje en español.

### Sin secreto por defecto

Ninguna de las APIs arranca si falta la clave de firma, para que un valor de ejemplo no llegue nunca a producción.
