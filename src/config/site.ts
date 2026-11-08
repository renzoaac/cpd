/** Valor que marca un dato aún no entregado. `npm run build:prod` falla mientras exista alguno. */
export const PENDIENTE = "PENDIENTE";

export interface SiteConfig {
  nombre: string;
  docente: string;
  whatsappNumber: string;
  whatsappMensaje: string;
  heroTitulo: string;
  heroBajada: string;
  fotoSrc: string;
  bio: string;
  anioInicio: number | null;
  youtube: string;
  linkedin: string;
  siteUrl: string;
  basePath: string;
}

const env = typeof process !== "undefined" ? process.env : ({} as Record<string, string | undefined>);

export const SITE: SiteConfig = {
  nombre: "Comunidad para el Desarrollo",
  docente: "Renzo Alvarez",
  whatsappNumber: "+51946109523",
  whatsappMensaje: "Hola, vengo de la página de CDP y quiero una asesoría",
  heroTitulo: "Comunidad para el Desarrollo",
  heroBajada: "Asesoría de tesis y análisis de datos en econometría aplicada, y cursos de R, Stata y Python.",
  fotoSrc: "/foto-renzo.png",
  bio: [
    "Renzo Antonio Álvarez Carcheri es economista, magíster y consultor especializado en regulación económica, finanzas públicas y evaluación de políticas. Con una sólida trayectoria en el sector de servicios de agua y saneamiento bajo los marcos de SUNASS y OTASS, ha liderado la formulación y evaluación técnica de Planes de Reflotamiento, modelos de madurez institucional y diseño de instrumentos tarifarios y metodologías WACC para prestadores de servicios a nivel nacional.",
    "En el ámbito académico, se desempeña como docente universitario en las áreas de Econometría y Microeconometría Aplicada. Su trabajo pedagógico e investigación aplicada —con publicaciones indexadas en revistas académicas y participación en conferencias internacionales— integran el uso riguroso de microdatos con herramientas computacionales avanzadas en R, Stata y Python, enfocándose en la resolución práctica de problemas empíricos e impacto regulatorio.",
    "A través de esta plataforma y de iniciativas de divulgación como el canal cpdperu, impulsa la formación continua de estudiantes, analistas y profesionales del sector público y privado. El espacio ofrece materiales especializados, cursos aplicados y recursos interactivos diseñados para reducir la brecha entre la teoría econométrica, el análisis cuantitativo y la toma de decisiones basada en evidencia.",
    "Como consultor independiente y asesor metodológico, brinda acompañamiento técnico integral en estructuración de tesis, análisis microeconométrico aplicado, consultoría económica y financiera, e incorporación de inteligencia artificial generativa en flujos de investigación. Su propuesta de valor combina el rigor metodológico con soluciones prácticas orientadas a maximizar la eficiencia y sostenibilidad institucional.",
  ].join("\n\n"),
  anioInicio: 2018,
  youtube: "https://www.youtube.com/@cpdperu",
  linkedin: "https://www.linkedin.com/in/renzoaac/",
  siteUrl: env.SITE_URL || "http://localhost:4321",
  basePath: env.BASE_PATH || "/",
};
