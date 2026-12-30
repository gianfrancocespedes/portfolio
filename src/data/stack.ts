export interface Tecnologia {
  nombre: string;
  /** Archivo en src/assets/tech/. */
  logo: string;
  alt?: string;
}

export interface Categoria {
  nombre: string;
  tecnologias: Tecnologia[];
  chips?: string[];
}

export const stack: Categoria[] = [
  {
    nombre: "Lenguajes",
    tecnologias: [
      { nombre: "Go", logo: "go.svg" },
      { nombre: "JavaScript", logo: "javascript.svg" },
      { nombre: "TypeScript", logo: "typescript.svg" },
      { nombre: "Java", logo: "java.svg" },
      { nombre: "Python", logo: "python.svg" },
      { nombre: "SQL", logo: "sql.svg" },
      { nombre: "C++", logo: "cplusplus.svg" },
    ],
  },
  {
    nombre: "Backend",
    tecnologias: [
      { nombre: "Node.js", logo: "nodejs.svg" },
      { nombre: "NestJS", logo: "nestjs.svg" },
      { nombre: "Apache Kafka", logo: "kafka.svg" },
    ],
    chips: ["Express", "Fastify", "APIs RESTful", "Microservicios", "Arquitecturas orientadas a eventos"],
  },
  {
    nombre: "Frontend",
    tecnologias: [
      { nombre: "React", logo: "react.svg" },
      { nombre: "Vue", logo: "vue.svg" },
      { nombre: "Astro", logo: "astro.svg" },
      { nombre: "HTML", logo: "html5.svg", alt: "HTML5" },
      { nombre: "CSS", logo: "css3.svg", alt: "CSS3" },
    ],
  },
  {
    nombre: "Cloud y DevOps",
    tecnologias: [
      { nombre: "AWS", logo: "aws.svg" },
      { nombre: "Cloudflare", logo: "cloudflare.svg" },
      { nombre: "Railway", logo: "railway.svg" },
      { nombre: "Docker", logo: "docker.svg" },
      { nombre: "Git", logo: "git.svg" },
      { nombre: "GitHub", logo: "github.svg" },
    ],
    chips: ["Lambda", "API Gateway", "S3", "R2", "Testing automatizado"],
  },
  {
    nombre: "Bases de datos",
    tecnologias: [
      { nombre: "PostgreSQL", logo: "postgresql.svg" },
      { nombre: "MongoDB", logo: "mongodb.svg" },
      { nombre: "MySQL", logo: "mysql.svg" },
      { nombre: "Informix", logo: "informix.svg" },
    ],
  },
  {
    nombre: "Herramientas",
    tecnologias: [
      { nombre: "VS Code", logo: "vsc.png", alt: "Visual Studio Code" },
      { nombre: "Figma", logo: "figma.png" },
      { nombre: "Notion", logo: "notion.png" },
    ],
  },
];
