// Datos de la sección "Experiencia y estudios" (resumidos del CV).

export type Kind = "Trabajo" | "Proyecto" | "Freelance";

/** Experiencia: va en la línea de tiempo de arriba. */
export interface Entry {
  kind: Kind;
  /** Año que se muestra en el punto de la línea de tiempo. */
  year: string;
  title: string;
  org: string;
  date: string;
  points?: string[];
  stack?: string[];
  link?: { label: string; href: string };
}

/** Estudios y cursos: van en las mini tarjetas de abajo. */
export interface Study {
  kind: "Carrera" | "Curso";
  title: string;
  org: string;
  /** Estado o año, ej. "En curso", "2026". */
  status: string;
  /**
   * Certificado. Puede ser:
   * - un archivo local en /public (ej. "/Certificados/CertificadoBackendNode.png" o un ".pdf"):
   *   se abre en un visor dentro de la página;
   * - una URL externa: se abre en una pestaña nueva.
   */
  cert?: string;
}

export const EXPERIENCIA: Entry[] = [
  {
    kind: "Trabajo",
    year: "2026",
    title: "Desarrollador Full Stack (.NET / Blazor)",
    org: "IOMA · Instituto de Obra Médico Asistencial",
    date: "Ene 2026 — Actualidad",
    points: [
      "“Sistema Reintegros”: digitaliza y audita trámites de reintegros.",
      "Backend con Clean Architecture en ASP.NET Core Web API y EF Core 8 sobre SQL Server.",
      "SPA modular en Blazor WebAssembly con renderizado por roles e integración con AFIP y RENAPER.",
    ],
    stack: ["C#", ".NET 8", "Blazor", "SQL Server", "EF Core"],
  },
  {
    kind: "Trabajo",
    year: "2026",
    title: "Backend & AI Engineer",
    org: "Igrowker Training · Tambo360 (España – Argentina)",
    date: "2026 · 4 meses",
    points: [
      "Plataforma de gestión de tambos con un microservicio de IA para detectar anomalías.",
      "Microservicio en Python (FastAPI) con enfoque híbrido: cálculo determinista + LLM.",
      "Backend principal en Node + TypeScript (Express, Prisma, PostgreSQL) con JWT.",
    ],
    stack: ["Python", "FastAPI", "Node", "TypeScript", "PostgreSQL"],
    link: { label: "Repositorio", href: "https://github.com/IgrowkerTraining/i006-tambo360-ai" },
  },
  {
    kind: "Proyecto",
    year: "2026",
    title: "API de Gestión de Productos",
    org: "TalentoTech · Backend Node",
    date: "2026",
    points: [
      "API REST en capas con Node.js y Express, protegida con JWT.",
      "Persistencia en Firebase Firestore y documentación con Swagger / OpenAPI 3.0.",
      "Desplegada como serverless en Vercel.",
    ],
    stack: ["Node.js", "Express", "Firestore", "JWT", "Swagger"],
    link: { label: "Repositorio", href: "https://github.com/FerrerThomas/TalentoTech" },
  },
  {
    kind: "Freelance",
    year: "2025",
    title: "Desarrollador Web / App",
    org: "Proyectos independientes",
    date: "2025 — 2026",
    points: [
      "Plataformas web para emprendimientos locales.",
      "Diseño de interfaces y gestión de datos para aplicaciones.",
    ],
  },
  {
    kind: "Trabajo",
    year: "2022",
    title: "Encargado de Depósito",
    org: "Puro de Origen SA",
    date: "2022 — 2025",
    points: [
      "Control de inventario y optimización de la gestión de stock.",
      "Coordinación logística con proveedores y clientes.",
    ],
  },
];

export const ESTUDIOS: Study[] = [
  {
    kind: "Carrera",
    title: "Licenciatura en Sistemas",
    org: "UNLP",
    status: "4º año · En curso",
  },
  {
    kind: "Curso",
    title: "Backend Java",
    org: "TalentoTech",
    status: "Finalizado",
    cert: "/Certificados/CertificadoBackendJava.png",
  },
  {
    kind: "Curso",
    title: "Backend Node",
    org: "TalentoTech",
    status: "2026",
    cert: "/Certificados/CertificadoBackendNode.png",
  },
  {
    kind: "Curso",
    title: "SQL Server",
    org: "Udemy",
    status: "Curso online",
  },
  {
    kind: "Carrera",
    title: "Secundario completo",
    org: "Pasteur, Buenos Aires",
    status: "Finalizado",
  },
];
