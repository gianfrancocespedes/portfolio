<div align="center">

<h1><code>&lt;GC/&gt;</code></h1>

**Portafolio personal de Gianfranco Céspedes**
Desarrollador Full Stack orientado al backend · Node.js y Go

[![Ver sitio](https://img.shields.io/badge/Ver_sitio-gianfrancocespedes.dev-c92a1e?style=for-the-badge&logo=googlechrome&logoColor=white)](https://gianfrancocespedes.dev) [![LinkedIn](https://img.shields.io/badge/LinkedIn-gianfrancocespedes-0e76a8?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gianfrancocespedes)

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=flat-square&logo=astro&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)

</div>

---

## 📖 Sobre el proyecto

Sitio estático que reúne mi perfil profesional, las tecnologías que manejo y los
proyectos que desarrollo, con una página de detalle para cada uno. Está hecho con
Astro y no usa ningún framework de interfaz: lo que llega al navegador es HTML, CSS
y unos pocos scripts pequeños.

## ✨ Características

| | |
|---|---|
| 🎨 | **Papel, tinta y un cable de red** que sale del portátil en la portada y acaba enchufado al correo |
| 🖋️ | **Retrato que se dibuja solo** al cargar, trazo a trazo, con máscaras SVG y CSS |
| ✏️ | **Un dibujo o una captura por proyecto**; los dibujos son HTML y CSS y se completan al pasar el ratón |
| ⚙️ | **Demostración interactiva** de la cola sin conexión en la página de Pendify |
| 📱 | **Diseño responsive**, de 320 px a 1920 px |
| 🧱 | **Bento grid** de proyectos, cada uno con su página |
| 🎞️ | **View transitions nativas** entre la tarjeta y la página del proyecto |
| 🔒 | **Enlaces a GitHub según visibilidad**: el build solo enlaza los repos públicos |
| ♿ | Navegación por teclado, `aria-*` en el menú y respeto por `prefers-reduced-motion` |
| 🔗 | Metadatos Open Graph por página y sitemap |

## 🛠️ Stack

| Tecnología | Uso |
|---|---|
| [Astro](https://astro.build) 7 | Generación del sitio, colección de proyectos, imágenes y fuentes |
| [Tailwind CSS](https://tailwindcss.com) 4 | Estilos, con el tema definido en CSS |
| TypeScript 6 | Tipos del contenido y del script |
| Cloudflare Pages | Alojamiento |

## 📂 Estructura

```
.
├── public/assets/        CV, favicons y vista previa social
└── src/
    ├── assets/           Retrato, logos de tecnologías y capturas
    ├── components/       Secciones y piezas de la interfaz
    ├── content/proyectos Un archivo Markdown por proyecto
    ├── data/             Stack y datos de contacto
    ├── layouts/          Estructura común y metadatos
    ├── lib/              Visibilidad de los repos y registro de dibujos
    ├── pages/            Portada, proyectos y 404
    ├── scripts/          Menú, sección activa y demostración de Pendify
    └── styles/           Tema, estilos globales y transiciones
```

## 🚀 Uso local

Requiere Node.js 22.23.4 o superior; la versión recomendada está en `.nvmrc`.

```bash
git clone https://github.com/gianfrancocespedes/portfolio.git
cd portfolio
nvm use
npm ci
npm run dev
```

El sitio queda en <http://localhost:4321>.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run check` | Comprueba los tipos y el contenido |
| `npm run build` | Genera el sitio en `dist/` |
| `npm run preview` | Sirve lo generado en `dist/` |

## ➕ Añadir un proyecto

Crea un archivo en `src/content/proyectos/`. El nombre del archivo será su URL y el
esquema de `src/content.config.ts` indica los campos. `orden` y `columnas` (5, 7 o 12
de las 12 de la cuadrícula) deciden su lugar en el bento grid.

Cada nodo de `arquitectura` lleva un `tipo` (`cliente`, `servicio`, `datos` o `externo`)
que decide su color y su borde. La tarjeta muestra el dibujo del proyecto, un componente
de `src/components/dibujos/` registrado por id en `src/lib/dibujos.ts`; si no tiene, muestra
su primera captura.

## 🔒 Visibilidad de los repositorios

Durante el build se consulta cada repositorio en GitHub, sin credenciales. Si es
público, se muestra su enlace; si es privado, aparece «Código privado». Si GitHub no
da una respuesta clara, el despliegue en Cloudflare falla y sigue en línea la versión
anterior. Tras cambiar la visibilidad de un repo hay que volver a desplegar.

## 🧭 Secciones

| Sección | Contenido |
|---|---|
| **Inicio** | Nombre, retrato, descarga del CV y especialidades |
| **Proyectos** | Desarrollo propio, con una página de detalle por proyecto |
| **Perfil** | Trayectoria, formación e idiomas |
| **Stack** | Tecnologías por categoría: lenguajes, backend, frontend, cloud, bases de datos |
| **Contacto** | Correo, WhatsApp, LinkedIn y GitHub |

## 📬 Contacto

[![Email](https://img.shields.io/badge/Email-gianmcf2@gmail.com-d62d20?style=flat-square&logo=gmail&logoColor=white)](mailto:gianmcf2@gmail.com) [![WhatsApp](https://img.shields.io/badge/WhatsApp-@gianmcf1-25D366?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/gianmcf1) [![LinkedIn](https://img.shields.io/badge/LinkedIn-gianfrancocespedes-0e76a8?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gianfrancocespedes) [![GitHub](https://img.shields.io/badge/GitHub-gianfrancocespedes-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/gianfrancocespedes)

---

<div align="center">
<sub>Los logos de tecnologías pertenecen a sus respectivas marcas.</sub>
</div>
