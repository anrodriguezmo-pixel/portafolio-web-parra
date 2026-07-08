export type Accent = "azul" | "borgona" | "verde";

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface CaseStudy {
  slug: string;
  name: string;
  location: string;
  year: string;
  status: string;
  modality: string;
  program: string;
  discipline: string;
  /** Short category used for the filter on /transformar. */
  category: string;
  /** First sentences of the ficha técnica description — the human/contextual grounding (Sentir). */
  context: string;
  /** Remainder of the ficha técnica description — how the project was approached (Transformar). */
  process: string;
  team: string[];
  role: string;
  tools: string[];
  competencies: string[];
  /** The "Aporte" line from the ficha técnica — closing statement (Proyectar). */
  contribution: string;
  accent: Accent;
  cover: GalleryImage;
  gallery: GalleryImage[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "atlas",
    category: "Movilidad",
    name: "Atlas",
    location: "Bogotá",
    year: "2024-2",
    status: "Proyecto desarrollado",
    modality: "Modalidad grupal",
    program: "Observatorio de Movilidad Sostenible",
    discipline: "Movilidad sostenible · Diseño de producto",
    context:
      "Atlas es una propuesta de movilidad asistida desarrollada para mejorar las condiciones de trabajo de los recicladores de oficio en Bogotá. El proyecto parte del reconocimiento de las exigencias físicas, sociales y operativas de esta labor.",
    process:
      "Para diseñar un vehículo que optimiza el transporte de material aprovechable, reduce el esfuerzo durante los recorridos y favorece una interacción más segura y eficiente. La propuesta integra investigación contextual, factores humanos y criterios de sostenibilidad, entendiendo la movilidad como una oportunidad para dignificar el trabajo del reciclador mediante soluciones funcionales y centradas en las personas.",
    team: ["David Parra", "Santiago Díaz", "Javier Cuervo", "Cristhian Garzón"],
    role: "Investigación contextual, diseño y conceptualización del sistema de movilidad y vehículo, construcción de la comunicación gráfica del proyecto.",
    tools: ["Blender", "Illustrator", "Photoshop", "Autodesk Fusion"],
    competencies: ["Factores humanos", "Pensamiento sistémico", "Diseño para la sostenibilidad"],
    contribution:
      "Diseño centrado en las personas para transformar realidades mediante movilidad, ergonomía y sostenibilidad.",
    accent: "azul",
    cover: { src: "/images/atlas/photo-01.jpg", alt: "Reciclador de oficio empujando el vehículo Atlas por una calle del centro de Bogotá" },
    gallery: [
      { src: "/images/atlas/sketches.jpg", alt: "Bocetos de exploración formal del vehículo Atlas" },
      { src: "/images/atlas/render-01.jpg", alt: "Render 3D de Atlas mostrando el sistema de compuertas y ruedas" },
      { src: "/images/atlas/render-02.jpg", alt: "Render 3D de Atlas en vista frontal" },
      { src: "/images/atlas/photo-02.jpg", alt: "Reciclador usando Atlas para separar material aprovechable en la calle" },
    ],
  },
  {
    slug: "casa-sendero",
    category: "Hábitat",
    name: "Casa Sendero",
    location: "Bogotá",
    year: "2023-2",
    status: "Proyecto desarrollado",
    modality: "Modalidad grupal",
    program: "Práctica Proyectual VIII",
    discipline: "Diseño de hábitat · Diseño de interiores",
    context:
      "Casa Sendero es una propuesta de diseño de hábitat desarrollada a partir del análisis de las dinámicas familiares, las actividades cotidianas y la identidad de sus habitantes. El proyecto concibe la vivienda como un sistema de relaciones donde el espacio, el mobiliario y la atmósfera contribuyen al bienestar y la convivencia.",
    process:
      "Bajo el concepto “Dicotomía Bohemia”, la propuesta traduce las particularidades de quienes habitan el hogar en decisiones de diseño que equilibran funcionalidad, expresión e identidad, construyendo un ambiente coherente con sus formas de vivir y relacionarse.",
    team: ["David Parra", "Daniel Escandón"],
    role: "Análisis de los habitantes y la construcción conceptual del proyecto, traduciendo las dinámicas familiares en criterios de diseño para el desarrollo espacial y la representación de la propuesta.",
    tools: ["AutoCAD", "SketchUp", "Autodesk Fusion"],
    competencies: ["Diseño de hábitat", "Diseño de interiores", "Diseño emocional"],
    contribution: "Diseño de hábitats que conecta identidad, emociones y formas de habitar.",
    accent: "borgona",
    cover: { src: "/images/casa-sendero/photo-01.jpg", alt: "Fachada de Casa Sendero al atardecer, sobre una colina" },
    gallery: [
      { src: "/images/casa-sendero/photo-02.jpg", alt: "Sala de estar de Casa Sendero con muebles de madera y vinilos" },
      { src: "/images/casa-sendero/photo-03.jpg", alt: "Estudio musical dentro de Casa Sendero con guitarras e instrumentos" },
      { src: "/images/casa-sendero/furniture-diagram.jpg", alt: "Diagrama de tipología de mueble en primera y segunda planta de Casa Sendero" },
    ],
  },
  {
    slug: "abonita",
    category: "Sostenibilidad",
    name: "Abonita",
    location: "Bogotá",
    year: "2023-2",
    status: "Proyecto desarrollado",
    modality: "Modalidad grupal",
    program: "Práctica Proyectual V",
    discipline: "Diseño sostenible · Diseño de producto",
    context:
      "Abonita es una propuesta de diseño sostenible que busca facilitar el compostaje doméstico en contextos urbanos mediante una experiencia de uso accesible, limpia y funcional. El proyecto responde a la necesidad de promover el aprovechamiento de residuos orgánicos en hogares con espacios reducidos.",
    process:
      "Integrando criterios de ergonomía, almacenamiento y mantenimiento en un producto pensado para el uso cotidiano. Más que una compostera, la propuesta busca incentivar nuevos hábitos ambientales, demostrando que el diseño puede acercar prácticas sostenibles a la vida diaria mediante soluciones simples, intuitivas y significativas.",
    team: ["David Parra", "Daniel Escandón", "Joan Caraballo"],
    role: "Definición del concepto de diseño, el desarrollo formal estético del producto, la modelación digital y la representación gráfica de la propuesta.",
    tools: ["SolidWorks", "Autodesk Fusion", "Illustrator", "Photoshop"],
    competencies: ["Diseño de producto", "Diseño sostenible", "Economía circular"],
    contribution: "Diseño sostenible orientado a transformar hábitos cotidianos mediante experiencias accesibles.",
    accent: "verde",
    cover: { src: "/images/abonita/photo-01.jpg", alt: "Compostera Abonita en una terraza con vista a la ciudad" },
    gallery: [
      { src: "/images/abonita/photo-02.jpg", alt: "Compostera Abonita instalada en una cocina" },
      { src: "/images/abonita/photo-03.jpg", alt: "Vista posterior de Abonita en una terraza con plantas" },
      { src: "/images/abonita/planimetria.jpg", alt: "Planimetría técnica de Abonita con despiece de piezas" },
    ],
  },
  {
    slug: "pueblo-bienestar",
    category: "Salud",
    name: "Pueblo Bienestar",
    location: "Bogotá",
    year: "2023-1",
    status: "Proyecto desarrollado",
    modality: "Modalidad grupal",
    program: "Práctica Proyectual IV",
    discipline: "Diseño de producto · Diseño para la salud",
    context:
      "Pueblo Bienestar es una propuesta de diseño orientada a transformar la experiencia de espera en instituciones de salud mediante una interacción colaborativa entre los usuarios. A través de un sistema modular de piezas y un tablero participativo, el proyecto convierte un momento habitualmente pasivo en una actividad que promueve la reflexión, el bienestar y la construcción colectiva.",
    process:
      "La propuesta integra principios de diseño emocional, factores humanos y participación, demostrando cómo un producto puede favorecer el encuentro entre las personas y generar experiencias más humanas dentro de un contexto asistencial.",
    team: ["David Parra", "Daniel Escandón", "Juan Casas"],
    role: "Investigación del contexto hospitalario, la conceptualización de la experiencia de interacción, el desarrollo del sistema modular, la definición formal del producto, modelación digital y la representación gráfica de la propuesta.",
    tools: ["Autodesk Fusion", "Photoshop", "Sondas y toolkits"],
    competencies: ["Factores humanos", "Diseño participativo", "Diseño para la salud"],
    contribution:
      "Diseño de experiencias que promueve el bienestar mediante la interacción, la participación y la conexión entre las personas.",
    accent: "borgona",
    cover: { src: "/images/pueblo-bienestar/photo-01.jpg", alt: "Dos personas interactuando con el tablero participativo de Pueblo Bienestar" },
    gallery: [
      { src: "/images/pueblo-bienestar/photo-02.jpg", alt: "Mujer junto al tablero de Pueblo Bienestar en una sala de espera" },
      { src: "/images/pueblo-bienestar/pieces.jpg", alt: "Piezas modulares del sistema Pueblo Bienestar en tres colores" },
    ],
  },
  {
    slug: "jaboque-vivo",
    category: "Territorio",
    name: "Jaboque Vivo",
    location: "Bogotá",
    year: "2024-1",
    status: "Proyecto desarrollado",
    modality: "Modalidad grupal",
    program: "Observatorio de Agua y Energía",
    discipline: "Diseño para la sostenibilidad · Diseño de producto",
    context:
      "Jaboque Vivo es un sistema de interpretación ambiental diseñado para fortalecer el vínculo entre la comunidad y el Humedal Jaboque mediante experiencias de aprendizaje e interacción. A través de una serie de paneles distribuidos estratégicamente en el recorrido, la propuesta facilita el reconocimiento de la biodiversidad, los servicios ecosistémicos y el valor del territorio como patrimonio natural.",
    process:
      "El proyecto integra criterios de sostenibilidad, comunicación y participación comunitaria, entendiendo el diseño como una herramienta para promover la apropiación del entorno y fomentar una cultura de cuidado ambiental.",
    team: ["David Parra", "Laura Castañeda", "Jhon Bustos", "Yeison Díaz"],
    role: "Investigación del contexto, análisis del territorio y de los usuarios, conceptualización del sistema de interpretación ambiental, desarrollo de la propuesta y representación gráfica del proyecto.",
    tools: ["Autodesk Inventor", "Autodesk Fusion", "Photoshop", "Figma", "Miro"],
    competencies: ["Pensamiento sistémico", "Investigación contextual", "Diseño participativo"],
    contribution:
      "Diseño participativo que conecta comunidad, educación y sostenibilidad para fortalecer el vínculo con el territorio.",
    accent: "verde",
    cover: { src: "/images/jaboque-vivo/photo-01.jpg", alt: "Panel de interpretación ambiental de Jaboque Vivo frente al humedal" },
    gallery: [
      { src: "/images/jaboque-vivo/photo-02.jpg", alt: "Detalle de las fichas ilustradas del panel de Jaboque Vivo" },
      { src: "/images/jaboque-vivo/photo-03.jpg", alt: "Panel de Jaboque Vivo visto desde otro ángulo junto al humedal" },
      { src: "/images/jaboque-vivo/photo-04.jpg", alt: "Panel de Jaboque Vivo integrado al paisaje del humedal" },
      { src: "/images/jaboque-vivo/ergonomic.jpg", alt: "Estudio ergonómico de alturas de percentil 5 y 95 para el panel" },
      { src: "/images/jaboque-vivo/exploded.jpg", alt: "Vista de despiece técnico del sistema de paneles de Jaboque Vivo" },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function getAdjacentCaseStudy(slug: string): CaseStudy {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
