<div align="center">

<h1><code>&lt;GC/&gt;</code></h1>

**Portafolio personal de Gianfranco Céspedes**
Desarrollador Full Stack orientado al backend · Node.js y Go

[![Ver sitio](https://img.shields.io/badge/Ver_sitio-gianfrancocespedes.dev-22d3ee?style=for-the-badge&logo=googlechrome&logoColor=white)](https://gianfrancocespedes.dev) [![LinkedIn](https://img.shields.io/badge/LinkedIn-gianfrancocespedes-0e76a8?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gianfrancocespedes)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Sin build](https://img.shields.io/badge/build-ninguno-22d3ee?style=flat-square)

</div>

---

## 📖 Sobre el proyecto

Sitio de una sola página que reúne mi perfil profesional, el stack de tecnologías
que manejo y los proyectos que desarrollo. Está construido **sin paso de compilación,
sin gestor de paquetes y sin dependencias locales**: son dos archivos y una carpeta
de recursos que cualquier servidor estático puede publicar tal cual.

Esa restricción es deliberada. Un portafolio debe poder abrirse, entenderse y
desplegarse años después sin pelearse con un `node_modules` roto.

## ✨ Características

| | |
|---|---|
| 🎨 | **Tema oscuro** con acento cian y tipografías Inter + JetBrains Mono |
| 📱 | **Diseño responsive** verificado en 5 anchos, de 390 px a 1280 px |
| ⚡ | **Sin build ni dependencias** — se sirve como HTML estático |
| 🧩 | **29 iconos SVG propios**, sin fuentes de iconos externas |
| ♿ | Navegación por teclado, `aria-*` en el menú y respeto por `prefers-reduced-motion` |
| 🔗 | Metadatos Open Graph con vista previa de 1200×630 |
| 🛡️ | Degradación elegante si el CDN de Tailwind no carga |

## 🛠️ Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript_vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

Tailwind se carga desde su **CDN**, que compila las clases en el navegador. Es la
pieza que permite prescindir del paso de compilación; a cambio añade JavaScript en
tiempo de ejecución, así que la página incluye un CSS mínimo de respaldo por si el
CDN no responde.

Las tipografías —Inter para el texto y JetBrains Mono para los detalles de
código— se sirven desde Google Fonts. No hay más dependencias externas: los
iconos son SVG propios, sin fuentes de iconos de terceros.

## 📂 Estructura

```
.
├── index.html          Contenido y estilos (clases Tailwind + componentes)
├── index.js            Menú, scroll-spy, animaciones de entrada
└── assets/
    ├── tech/           29 logos de tecnologías en SVG
    ├── favicon.svg     Logotipo <GC/> · variante compacta para 16 px
    ├── profile.*       Foto del hero en JPG y WebP
    ├── thumbnail.jpg   Vista previa social (1200×630)
    └── CV_Gianfranco_Cespedes.pdf
```

## 🚀 Uso local

Al no haber compilación, basta con servir la carpeta por HTTP:

```bash
git clone https://github.com/gianfrancocespedes/portfolio.git
cd portfolio
python -m http.server 8000
```

Y abrir <http://localhost:8000>.

> [!NOTE]
> Conviene servirlo por HTTP en lugar de abrir el archivo directamente: el
> elemento `<picture>` y la descarga del CV no se comportan igual bajo `file://`.

## 🧭 Secciones

| Sección | Contenido |
|---|---|
| **Inicio** | Presentación, foto y descarga del CV |
| **Perfil** | Trayectoria, formación e idiomas |
| **Stack** | Tecnologías por categoría: lenguajes, backend, frontend, cloud, bases de datos |
| **Proyectos** | Desarrollo propio, con enlaces al repositorio y a la demo |
| **Contacto** | Correo, WhatsApp, LinkedIn y GitHub |

## 📬 Contacto

[![Email](https://img.shields.io/badge/Email-gianmcf2@gmail.com-d62d20?style=flat-square&logo=gmail&logoColor=white)](mailto:gianmcf2@gmail.com) [![WhatsApp](https://img.shields.io/badge/WhatsApp-@gianmcf2-25D366?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/gianmcf2) [![LinkedIn](https://img.shields.io/badge/LinkedIn-gianfrancocespedes-0e76a8?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gianfrancocespedes) [![GitHub](https://img.shields.io/badge/GitHub-gianfrancocespedes-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/gianfrancocespedes)

---

<div align="center">
<sub>Los logos de tecnologías pertenecen a sus respectivas marcas.</sub>
</div>
