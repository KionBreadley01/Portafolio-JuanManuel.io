export const projectCategories = [
  "Todos",
  "Desarrollo web",
  "Desarrollo móvil",
  "Sistemas de gestión",
  "Videojuegos",
];

/**
 * Nota para incorporar capturas reales, repositorios o descargas adicionales:
 * - Coloca tus capturas reales en `public/projects/<archivo>.png` (o .webp)
 *   y asigna `image: "/projects/<archivo>.png"`.
 * - Si publicas un repositorio específico en GitHub, agrega su URL en `repoUrl`.
 * - Si publicas un compilado descargable (ej. GitHub Releases o itch.io), agrega
 *   su URL en `downloadUrl` y la etiqueta en `downloadLabel`.
 */
export const projects = [
  {
    id: "speedy-go",
    slug: "speedy-go",
    title: "Speedy Go – Comida a tu Alcance",
    primaryCategory: "Desarrollo móvil",
    categories: ["Desarrollo móvil", "Sistemas de gestión"],
    context: "Estadía profesional · SOF-TI",
    period: "Enero 2026 – Abril 2026",
    shortDescription:
      "Plataforma móvil de entrega de alimentos para gestionar usuarios, restaurantes, repartidores, pedidos y seguimiento de entregas.",
    fullDescription:
      "Proyecto desarrollado durante mi estadía profesional en SOF-TI. Consiste en una plataforma de entrega de alimentos orientada a coordinar usuarios, restaurantes, repartidores, pedidos y el seguimiento de entregas en tiempo real mediante servicios de geolocalización.",
    highlights: [
      "Participación en el diseño de arquitectura de la solución.",
      "Desarrollo de interfaces y módulos principales para la operación de pedidos.",
      "Implementación de bases de datos y servicios de geolocalización.",
      "Optimización de procesos operativos y mejora de la experiencia del usuario.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "Firebase",
      "Geolocalización",
      "Desarrollo móvil multiplataforma",
    ],
    demoUrl: "https://speedy-go-git-main-juans-projects-fbecb418.vercel.app/",
    downloadUrl: null,
    repoUrl: null,
    image: null,
    accent: "cyan",
    platformLabel: "Móvil Multiplataforma",
  },
  {
    id: "scurepass-qr",
    slug: "scurepass-qr",
    title: "ScurePassQR",
    primaryCategory: "Sistemas de gestión",
    categories: ["Desarrollo web", "Desarrollo móvil", "Sistemas de gestión"],
    context: "Proyecto universitario",
    period: null,
    shortDescription:
      "Sistema multiplataforma de asistencia escolar mediante códigos QR que registra y actualiza asistencias en tiempo real.",
    fullDescription:
      "Sistema multiplataforma de asistencia escolar basado en códigos QR únicos, desarrollado durante mi formación universitaria. Permite registrar y actualizar la asistencia de alumnos en tiempo real sincronizando clientes web y móviles.",
    highlights: [
      "Registro y actualización de asistencia de alumnos en tiempo real.",
      "Generación y validación mediante códigos QR únicos.",
      "Integración multiplataforma con arquitectura web y móvil.",
      "Autenticación y persistencia en tiempo real con Firebase.",
    ],
    technologies: [
      "React",
      "Angular",
      "Redux",
      "Flutter",
      "Firebase",
      "Firestore",
      "Realtime Database",
      "Firebase Authentication",
    ],
    demoUrl: null,
    downloadUrl: null,
    repoUrl: null,
    image: null,
    accent: "indigo",
    platformLabel: "Web + Móvil en Tiempo Real",
  },
  {
    id: "sonitus",
    slug: "sonitus",
    title: "Sonitus",
    primaryCategory: "Desarrollo móvil",
    categories: ["Desarrollo móvil"],
    context: "Proyecto de desarrollo móvil",
    period: "Mayo 2025 – Agosto 2025",
    shortDescription:
      "Aplicación multiplataforma para la reproducción y el control de música local, diseñada para smartphones y smartwatches.",
    fullDescription:
      "Aplicación multiplataforma enfocada en la reproducción y el control de música almacenada localmente, diseñada para ofrecer una experiencia adaptable tanto en smartphones como en smartwatches.",
    highlights: [
      "Reproducción y control de audio local.",
      "Interfaz adaptada para smartphones y smartwatches.",
      "Integración de servicios con Firebase.",
    ],
    technologies: ["Flutter", "Firebase"],
    demoUrl: "https://sonitus-tan.vercel.app",
    downloadUrl: null,
    repoUrl: null,
    image: null,
    accent: "emerald",
    platformLabel: "Smartphone & Smartwatch",
  },
  {
    id: "gyms-gg",
    slug: "gyms-gg",
    title: "GYM'S GG",
    primaryCategory: "Sistemas de gestión",
    categories: ["Desarrollo web", "Sistemas de gestión"],
    context: "Proyecto Full Stack & DevOps",
    period: "Mayo 2025 – Diciembre 2025",
    shortDescription:
      "Sistema web de gestión de gimnasios desarrollado para administrar distintas funcionalidades operativas de estos establecimientos.",
    fullDescription:
      "Sistema de gestión orientado a gimnasios para administrar sus diferentes áreas y funcionalidades operativas, integrando frontend moderno, backend robusto y flujos automatizados de integración y despliegue continuo.",
    highlights: [
      "Arquitectura desacoplada con frontend en Next.js y backend en Django.",
      "Contenerización de servicios con Docker.",
      "Automatización de flujos CI/CD mediante Jenkins.",
    ],
    technologies: ["Next.js", "Django", "Docker", "Jenkins", "CI/CD"],
    demoUrl: null,
    downloadUrl: null,
    repoUrl: null,
    image: null,
    accent: "amber",
    platformLabel: "Web Full Stack + CI/CD",
  },
  {
    id: "adventure",
    slug: "adventure",
    title: "Adventure",
    primaryCategory: "Videojuegos",
    categories: ["Videojuegos"],
    context: "Desarrollo de videojuegos 3D",
    period: "Agosto 2025 – Diciembre 2025",
    shortDescription:
      "Videojuego de tipo endless runner desarrollado en Unity 3D, con modelado de personajes y niveles en Blender.",
    fullDescription:
      "Videojuego 3D de género endless runner creado con Unity 3D y C#. El proyecto abarcó desde la lógica de juego hasta el modelado 3D de personajes y escenarios utilizando Blender.",
    highlights: [
      "Mecánicas de tipo endless runner implementadas en C# sobre Unity 3D.",
      "Modelado de personajes y niveles desarrollado en Blender.",
    ],
    technologies: ["Unity 3D", "C#", "Blender"],
    demoUrl: null,
    downloadUrl: "/Adventure-Windows.zip",
    downloadLabel: "Descargar para Windows (.zip)",
    repoUrl: null,
    image: null,
    accent: "violet",
    platformLabel: "Videojuego 3D",
  },
  {
    id: "guitar-hero-react",
    slug: "guitar-hero-react",
    title: "GuitarLA",
    primaryCategory: "Desarrollo web",
    categories: ["Desarrollo web"],
    context: "Tienda en línea",
    period: null,
    shortDescription:
      "Tienda en línea de guitarras e instrumentos musicales con carrito de compras.",
    fullDescription:
      "Tienda en línea para la venta de guitarras e instrumentos musicales, con catálogo de productos, carrito de compras y sección de cursos, desplegada en Netlify.",
    highlights: [
      "Catálogo de guitarras e instrumentos musicales.",
      "Carrito de compras para gestionar los productos.",
      "Sección de cursos de guitarra.",
    ],
    technologies: ["React"],
    demoUrl: "https://guitarheroreact.netlify.app/",
    repoUrl: null,
    image: null,
    accent: "rose",
    platformLabel: "Tienda Web en Línea",
  },
  {
    id: "bebidas-react",
    slug: "bebidas-react",
    title: "Bebidas React",
    primaryCategory: "Desarrollo web",
    categories: ["Desarrollo web"],
    context: "Demostración web",
    period: null,
    shortDescription:
      "Aplicación web enfocada en la consulta y presentación de bebidas.",
    fullDescription:
      "Aplicación web desarrollada para consultar y presentar bebidas con una interfaz interactiva desplegada en Netlify.",
    highlights: [
      "Consulta y presentación visual de bebidas.",
      "Despliegue web accesible en línea.",
    ],
    technologies: ["React"],
    demoUrl: "https://bebidas-react-juan.netlify.app/",
    repoUrl: null,
    image: null,
    accent: "sky",
    platformLabel: "Demo Web en Línea",
  },
];
