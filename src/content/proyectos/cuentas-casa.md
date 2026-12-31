---
titulo: Cuentas Casa
subtitulo: PWA de gastos compartidos
resumen: Aplicación que reparte luz, agua, gas, internet y vigilancia entre los departamentos de un edificio y genera los recibos en PDF. Funciona sin conexión.
resumenCorto: "Reparte los gastos de un edificio y genera los recibos. Funciona sin conexión."
orden: 8
columnas: 7
tecnologias: [JavaScript, PWA, Service Workers, jsPDF, Tailwind CSS]
repos:
  - { nombre: cuentas-casa, etiqueta: Repositorio }
demo: { url: "https://cuentas-casa.gianfrancocespedes.dev", etiqueta: Ver sitio }
capturas:
  - imagen: ../../assets/proyectos/cuentas-casa-inicio.webp
    alt: Formulario de Cuentas Casa con el mes, las personas por departamento y las lecturas de luz
  - imagen: ../../assets/proyectos/cuentas-casa-recibos.webp
    alt: Resultado del cálculo, con botones para ver y descargar el recibo de cada departamento
arquitectura:
  - nodos:
      - { nombre: Formulario, detalle: Lecturas y totales, tipo: cliente }
    enlace: validación
  - nodos:
      - { nombre: Cálculo, detalle: JavaScript, tipo: servicio }
    enlace: resultados
  - nodos:
      - { nombre: Recibos, detalle: jsPDF, tipo: cliente }
      - { nombre: Historial, detalle: localStorage, tipo: datos }
---

## El problema

Repartir los recibos de un edificio cada mes significa restar lecturas de medidor, aplicar tarifas e impuestos y explicar el resultado a cada vecino. Esta aplicación hace las cuentas y entrega un recibo detallado por departamento.

## Qué hace

- **Luz:** calcula el consumo de cada medidor, con IGV y alumbrado público. El primer piso paga la diferencia con el total de la factura.
- **Agua:** reparte el total según cuántas personas viven en cada departamento.
- **Gas, internet y vigilancia:** toma el importe de cada uno.
- **Recibos en PDF** con vista previa antes de descargar.
- **Historial** de hasta 50 cálculos, con exportación e importación.

## Decisiones técnicas

### Sin backend

Los datos se quedan en el navegador de quien hace las cuentas. No hay usuarios, servidor ni base de datos que mantener.

### Funciona sin conexión

Un service worker guarda la aplicación y sus librerías, y se puede instalar en el teléfono como una app más.

### JavaScript sin framework, separado por responsabilidad

Cálculo, validación, interfaz y utilidades están en módulos distintos.
