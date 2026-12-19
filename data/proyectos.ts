// Proyectos de la sección "Proyectos" (resumidos del CV).
// Los proyectos freelance (imágenes y enlaces) vienen del portfolio anterior.
// Las imágenes .svg son provisorias: reemplazalas por capturas reales.

export interface Proyecto {
  title: string;
  /** Línea corta bajo el título (tipo / contexto). */
  subtitle: string;
  year: string;
  image: string;
  /** Texto alternativo de la imagen. */
  alt: string;
  description: string;
  highlights: string[];
  stack: string[];
  /** Enlace para ver el proyecto funcionando. */
  demo?: string;
  /** Enlace al código. */
  repo?: string;
  /** Aclaración cuando no hay enlaces (ej. proyecto privado). */
  note?: string;
}

export const PROYECTOS: Proyecto[] = [
  {
    title: "Sistema Reintegros",
    subtitle: "IOMA · Full Stack .NET",
    year: "2026",
    image: "/proyectos/reintegros.svg",
    alt: "Vista del Sistema Reintegros de IOMA",
    description:
      "Sistema para digitalizar y auditar los trámites de reintegros del Instituto de Obra Médico Asistencial.",
    highlights: [
      "Backend con Clean Architecture en ASP.NET Core Web API y EF Core 8 sobre SQL Server.",
      "SPA modular en Blazor WebAssembly con gestión de estado y renderizado según roles.",
      "Integración con APIs de AFIP y RENAPER mediante clientes HTTP resilientes.",
      "Result Pattern para un manejo robusto de errores transaccionales.",
    ],
    stack: ["C#", ".NET 8", "ASP.NET Core", "Blazor WASM", "EF Core", "SQL Server"],
    note: "Proyecto interno: el código y la demo no son públicos.",
  },
  {
    title: "Tambo360",
    subtitle: "Igrowker · Backend & IA",
    year: "2026",
    image: "/proyectos/tambo360.svg",
    alt: "Vista de la plataforma Tambo360",
    description:
      "Plataforma para la gestión de tambos con un microservicio de IA que analiza el rendimiento y detecta anomalías.",
    highlights: [
      "Microservicio de IA desacoplado en Python con FastAPI, Pydantic y SQLAlchemy.",
      "Arquitectura híbrida: cálculos matemáticos deterministas + LLM.",
      "Backend principal en Node + TypeScript (Express, Prisma, PostgreSQL) con JWT y arquitectura por capas.",
    ],
    stack: ["Python", "FastAPI", "Node.js", "TypeScript", "Prisma", "PostgreSQL"],
    repo: "https://github.com/IgrowkerTraining/i006-tambo360-ai",
  },
  {
    title: "API de Gestión de Productos",
    subtitle: "TalentoTech · Backend Node",
    year: "2026",
    image: "/proyectos/api-productos.svg",
    alt: "Documentación Swagger de la API de productos",
    description: "API RESTful modular para administrar productos, con autenticación y documentación interactiva.",
    highlights: [
      "Arquitectura en capas: Routes, Controllers, Services y Models.",
      "Autenticación stateless con JSON Web Tokens y middlewares de protección.",
      "Persistencia en Firebase Firestore y documentación con OpenAPI 3.0 / Swagger UI.",
      "Desplegada como serverless en Vercel.",
    ],
    stack: ["Node.js", "Express", "Firestore", "JWT", "Swagger", "Vercel"],
    repo: "https://github.com/FerrerThomas/TalentoTech",
  },
  {
    title: "Gestión de Depósito",
    subtitle: "Freelance · Sistema de gestión",
    year: "2025",
    image: "/proyectos/gestionDepo.png",
    alt: "Plano interactivo del sistema de gestión de depósito",
    description:
      "Sistema web para gestionar un depósito con un plano interactivo y notificaciones de tareas.",
    highlights: ["Plano interactivo del depósito.","Notificaciones para tareas pendientes."],
    stack: ["TypeScript","Next.js","MongoDB"],
    demo: "https://gestion-deposito.vercel.app/",
    repo: "https://github.com/FerrerThomas/gestionDeposito",
  },
  {
    title: "ERP para tiendas y negocios",
    subtitle: "Freelance · Sistema de gestión",
    year: "2025",
    image: "/proyectos/erp-dashboard.png",
    alt: "Panel del ERP para tiendas",
    description:
      "Web para gestionar productos, categorías, clientes, proveedores y ventas de mini tiendas o mercados.",
    highlights: ["Gestión de productos, categorías, clientes y proveedores.","Registro de ventas."],
    stack: ["Next.js","Node.js","MongoDB"],
    demo: "https://erp-dashboard-ft.vercel.app/",
    repo: "https://github.com/FerrerThomas/ERP-Dashboard",
  },
  {
    title: "Barber Web",
    subtitle: "Freelance · Turnos online",
    year: "2025",
    image: "/proyectos/Barberia.png",
    alt: "Web de turnos para una barbería",
    description:
      "Web para gestionar los turnos de una barbería o peluquería.",
    highlights: ["Reserva y gestión de turnos."],
    stack: ["Next.js","TypeScript","MongoDB"],
    demo: "https://turnos-barberia-neon.vercel.app/",
    repo: "https://github.com/FerrerThomas/turnosBarberia",
  },
  {
    title: "Revista La Vidriera",
    subtitle: "Freelance · Revista online",
    year: "2025",
    image: "/proyectos/lavidriera.png",
    alt: "Web de la revista La Vidriera",
    description:
      "Web para mostrar una revista online, los turnos de farmacias y el contacto.",
    highlights: ["Revista online.","Turnos de farmacias.","Contacto."],
    stack: ["Next.js","Node.js","MongoDB"],
    demo: "https://la-vidriera-revista.vercel.app/",
    repo: "https://github.com/FerrerThomas/LaVidrieraRevista",
  },
  {
    title: "Habito Panadería & Cafetería",
    subtitle: "Freelance · Menú web",
    year: "2025",
    image: "/proyectos/habito.png",
    alt: "Menú web de Habito Panadería & Cafetería",
    description:
      "Menú web para una panadería y cafetería de La Plata, con pedido por WhatsApp y contacto.",
    highlights: ["Menú de productos.","Pedido por WhatsApp.","Contacto."],
    stack: ["Next.js","Node.js","Tailwind CSS","TypeScript"],
    demo: "https://habito-pyc.vercel.app/",
    repo: "https://github.com/FerrerThomas/habito.pyc",
  },
  {
    title: "PastCars Concesionaria",
    subtitle: "Freelance · Catálogo de vehículos",
    year: "2025",
    image: "/proyectos/pastcars.png",
    alt: "Catálogo de vehículos de PastCars",
    description:
      "Web para mostrar los vehículos de una concesionaria, con detalle de cada uno, consultas y contacto.",
    highlights: ["Catálogo con detalle de vehículos.","Consultas y contacto."],
    stack: ["Next.js","Node.js","Tailwind CSS","TypeScript"],
    demo: "https://pastcars.vercel.app/",
    repo: "https://github.com/FerrerThomas/pastcars",
  },
  {
    title: "Personal Trainer",
    subtitle: "Freelance · Landing page",
    year: "2025",
    image: "/proyectos/cieloweb.png",
    alt: "Landing de una entrenadora personal",
    description:
      "Web para mostrar planes y rutinas para consultar, contacto y comentarios de clientes.",
    highlights: ["Planes y rutinas para consultar.","Comentarios de clientes.","Contacto."],
    stack: ["Next.js","Node.js","Tailwind CSS","TypeScript"],
    demo: "https://cielo-fiorotto.vercel.app/",
    repo: "https://github.com/FerrerThomas/landing-entrenadora",
  },
  {
    title: "Agranel · Generar pedido",
    subtitle: "Freelance · Tienda online",
    year: "2025",
    image: "/proyectos/Agranel.png",
    alt: "Lista de productos de la dietética Agranel",
    description:
      "Web de una dietética para armar un pedido y enviarlo por WhatsApp, agregando productos al carrito por cantidad.",
    highlights: ["Carrito de compras por cantidad.","Envío del pedido por WhatsApp."],
    stack: ["TypeScript","React","WhatsApp API"],
    demo: "https://agranel-alimentos.vercel.app",
    repo: "https://github.com/FerrerThomas/agranelAlimentos",
  },
  {
    title: "The Basement Shop",
    subtitle: "Freelance · Tienda de ropa",
    year: "2025",
    image: "/proyectos/TheBasement.png",
    alt: "Catálogo de la tienda The Basement",
    description:
      "Web para facilitar la consulta de stock de una tienda de ropa.",
    highlights: ["Catálogo por categorías y talles.","Consultas por WhatsApp."],
    stack: ["React","WhatsApp API"],
    demo: "https://the-basement-shop.vercel.app/",
    repo: "https://github.com/FerrerThomas/TheBasement",
  },
  {
    title: "Ferretería",
    subtitle: "Freelance · Landing page",
    year: "2025",
    image: "/proyectos/Ferreteria.png",
    alt: "Landing page de una ferretería",
    description:
      "Web con información de una ferretería, productos para consultar, contacto y comentarios de clientes.",
    highlights: ["Productos para consultar.","Valoraciones de clientes.","Contacto por WhatsApp."],
    stack: ["React","WhatsApp API"],
    demo: "https://ferreteria-landing.vercel.app/",
    repo: "https://github.com/FerrerThomas/FerrereteriaLanding",
  },
  {
    title: "Sillones Vexo Design",
    subtitle: "Freelance · Landing page",
    year: "2025",
    image: "/proyectos/Sillones.png",
    alt: "Landing de Sillones Vexo Design",
    description:
      "Web para mostrar los trabajos de una empresa de sillones.",
    highlights: ["Catálogo por categorías.","Consultas por WhatsApp."],
    stack: ["React","WhatsApp API"],
    demo: "https://landing-sillones.vercel.app/",
    repo: "https://github.com/Vexo-group/LandingSillones",
  },
  {
    title: "Tea Collection",
    subtitle: "Freelance · Landing page",
    year: "2025",
    image: "/proyectos/TiendaTea.png",
    alt: "Web del emprendimiento Tea Collection",
    description:
      "Web para mostrar la historia de un emprendimiento de té, su contacto, dirección y productos para consultar por WhatsApp.",
    highlights: ["Historia y ubicación del emprendimiento.","Productos para consultar por WhatsApp."],
    stack: ["React","WhatsApp API"],
    demo: "https://tea-collection-la-plata.vercel.app/",
    repo: "https://github.com/FerrerThomas/teaCollection",
  },
];
