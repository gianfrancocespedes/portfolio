import { GITHUB, contactos } from "../data/contacto";

/* Datos de schema.org para buscadores. Los @id unen todas las páginas con la
   misma persona y el mismo sitio. */

const SITIO = "https://gianfrancocespedes.dev";
export const NOMBRE = "Gianfranco Céspedes";

const PERSONA = { "@id": `${SITIO}/#persona` };
const WEB = { "@id": `${SITIO}/#sitio` };
const linkedin = contactos.find(({ icono }) => icono === "linkedin")!.href;

export function datosInicio(descripcion: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        ...WEB,
        url: `${SITIO}/`,
        name: NOMBRE,
        alternateName: ["Gianfranco Cespedes", "gianfrancocespedes.dev"],
        inLanguage: "es",
        publisher: PERSONA,
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITIO}/#pagina`,
        url: `${SITIO}/`,
        name: `${NOMBRE} | Desarrollador Full Stack`,
        description: descripcion,
        inLanguage: "es",
        isPartOf: WEB,
        mainEntity: PERSONA,
      },
      {
        "@type": "Person",
        ...PERSONA,
        name: NOMBRE,
        givenName: "Gianfranco",
        familyName: "Céspedes",
        alternateName: ["Gianfranco Cespedes", "Gianfranco Moisés Céspedes Francia", "gianfrancocespedes"],
        url: `${SITIO}/`,
        image: `${SITIO}/assets/gianfranco-cespedes.jpg`,
        jobTitle: "Desarrollador Full Stack",
        description: descripcion,
        address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Nacional Mayor de San Marcos" },
        knowsLanguage: ["es", "en"],
        knowsAbout: ["Node.js", "Go", "TypeScript", "APIs REST", "Apache Kafka", "PostgreSQL", "AWS"],
        sameAs: [linkedin, GITHUB],
      },
    ],
  };
}

interface Proyecto {
  id: string;
  titulo: string;
  resumen: string;
  tecnologias: string[];
}

/** No incluye los repositorios: los privados no pueden aparecer en el HTML. */
export function datosProyecto({ id, titulo, resumen, tecnologias }: Proyecto) {
  const url = `${SITIO}/proyectos/${id}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#proyecto`,
        url,
        name: titulo,
        description: resumen,
        keywords: tecnologias.join(", "),
        inLanguage: "es",
        isPartOf: WEB,
        author: { "@type": "Person", ...PERSONA, name: NOMBRE, url: `${SITIO}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: NOMBRE, item: `${SITIO}/` },
          { "@type": "ListItem", position: 2, name: titulo, item: url },
        ],
      },
    ],
  };
}
