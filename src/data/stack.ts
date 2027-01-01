export interface Tecnologia {
  nombre: string;
  /** Archivo en src/assets/tech/. */
  logo: string;
}

export interface Categoria {
  nombre: string;
  tecnologias: Tecnologia[];
  /** Lo que no tiene logo, como frase. */
  tambien?: string;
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
      { nombre: "Spring Boot", logo: "springboot.svg" },
      { nombre: "Apache Kafka", logo: "kafka.svg" },
    ],
    tambien:
      "Express, Fastify, APIs REST, GraphQL, SOAP/XML, OpenAPI, JWT/OAuth, OWASP Top\u00a010, microservicios y arquitecturas orientadas a eventos",
  },
  {
    nombre: "Frontend y móvil",
    tecnologias: [
      { nombre: "React", logo: "react.svg" },
      { nombre: "React Native", logo: "react.svg" },
      { nombre: "Vue", logo: "vue.svg" },
      { nombre: "Astro", logo: "astro.svg" },
      { nombre: "HTML", logo: "html5.svg" },
      { nombre: "CSS", logo: "css3.svg" },
    ],
  },
  {
    nombre: "Cloud y DevOps",
    tecnologias: [
      { nombre: "AWS", logo: "aws.svg" },
      { nombre: "Cloudflare", logo: "cloudflare.svg" },
      { nombre: "Railway", logo: "railway.svg" },
      { nombre: "Docker", logo: "docker.svg" },
      { nombre: "Kubernetes", logo: "kubernetes.svg" },
      { nombre: "Git", logo: "git.svg" },
      { nombre: "GitHub", logo: "github.svg" },
    ],
    tambien:
      "EC2, S3, RDS, Lambda, API Gateway y CloudWatch en AWS, R2 en Cloudflare y pruebas con JUnit, Vitest y Postman",
  },
  {
    nombre: "Bases de datos",
    tecnologias: [
      { nombre: "PostgreSQL", logo: "postgresql.svg" },
      { nombre: "Oracle", logo: "oracle.svg" },
      { nombre: "MongoDB", logo: "mongodb.svg" },
      { nombre: "MySQL", logo: "mysql.svg" },
      { nombre: "Informix", logo: "informix.svg" },
    ],
    tambien: "PL/SQL",
  },
  {
    nombre: "Herramientas",
    tecnologias: [
      { nombre: "VS Code", logo: "vsc.png" },
      { nombre: "Figma", logo: "figma.png" },
      { nombre: "Notion", logo: "notion.png" },
    ],
  },
];
