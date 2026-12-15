/** Cursos que se ofrecen. Para añadir uno, copia un bloque: las horas de los módulos deben sumar `horas`. */
export const INTERESES = [
  { id: "teoria", texto: "Entender la teoría" },
  { id: "datos", texto: "Trabajar con datos" },
  { id: "tesis", texto: "Avanzar mi tesis" },
] as const;

export type Interes = (typeof INTERESES)[number]["id"];

export interface Curso {
  slug: string;
  nombre: string;
  /** Frase corta de la tarjeta. */
  gancho: string;
  horas: number;
  intereses: Interes[];
  /** Trazo del ícono (SVG de 24 × 24). */
  icono: string;
  objetivo: string;
  /** Lo que el alumno podrá hacer al terminar. */
  logros: string[];
  paraQuien: string;
  requisitos: string;
  modulos: { titulo: string; resumen: string; horas: number }[];
  /** Pregunta corta: cada opción revela su propia respuesta. */
  reto: { pregunta: string; opciones: { texto: string; respuesta: string }[] };
  /** Programas universitarios públicos consultados para armar el temario. */
  referencias: { texto: string; url: string }[];
  mensaje: string;
}

const quiero = (nombre: string) => `Hola Renzo, me interesa el curso de ${nombre}. ¿Me das más información?`;

export const CURSOS: Curso[] = [
  {
    slug: "microeconomia",
    nombre: "Microeconomía",
    gancho: "Por qué compras lo que compras y cobran lo que cobran.",
    horas: 20,
    intereses: ["teoria"],
    icono: "M4 3v17h17M7 7l11 10M7 17 18 7",
    objetivo: "Entender cómo deciden las personas y las empresas, y usar esa lógica para analizar precios, mercados y políticas.",
    logros: [
      "Anticipar qué pasa con el precio y la cantidad cuando algo cambia en el mercado.",
      "Resolver problemas de consumidor y de empresa con gráficos y con cálculo.",
      "Explicar cuándo el mercado falla y qué puede hacer la política.",
    ],
    paraQuien: "Estudiantes de economía, administración y finanzas que quieren entender, no memorizar.",
    requisitos: "Álgebra y derivadas básicas. Si las tienes oxidadas, las repasamos en el camino.",
    modulos: [
      { titulo: "Oferta, demanda y elasticidades", horas: 3, resumen: "Cómo se forma un precio y qué tan fuerte reacciona la gente cuando cambia." },
      { titulo: "Cómo decide el consumidor", horas: 4, resumen: "Preferencias, presupuesto y por qué un cambio de precio tiene dos efectos: ingreso y sustitución." },
      { titulo: "Producción y costos", horas: 3, resumen: "De los insumos al producto: costo fijo, variable, medio y marginal, sin enredos." },
      { titulo: "Competencia perfecta y bienestar", horas: 3, resumen: "Quién gana y quién pierde con un impuesto, un subsidio o un precio tope." },
      { titulo: "Monopolio y discriminación de precios", horas: 3, resumen: "Por qué el cine te cobra distinto según el día, y qué cuesta el poder de mercado." },
      { titulo: "Oligopolio", horas: 2, resumen: "Pocas empresas mirándose entre sí: Cournot, Bertrand y la tentación de coludir." },
      { titulo: "Fallas de mercado", horas: 2, resumen: "Externalidades y bienes públicos: contaminación, vacunas y alumbrado." },
    ],
    reto: {
      pregunta: "La gasolina sube 10 % y la gente compra solo 3 % menos. ¿Qué pasa con lo que gasta en gasolina?",
      opciones: [
        { texto: "Gasta más", respuesta: "¡Así es! 1,10 × 0,97 = 1,067: gasta cerca de 6,7 % más. Eso es una demanda inelástica." },
        { texto: "Gasta menos", respuesta: "Casi. Compra menos, pero cada litro cuesta bastante más: 1,10 × 0,97 = 1,067. El gasto sube 6,7 %." },
        { texto: "Gasta lo mismo", respuesta: "Para eso la cantidad tendría que caer cerca de 9 %. Cae solo 3 %, así que el gasto sube 6,7 %." },
      ],
    },
    referencias: [{ texto: "MIT, Principles of Microeconomics (14.01)", url: "https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/" }],
    mensaje: quiero("Microeconomía"),
  },
  {
    slug: "teoria-de-juegos",
    nombre: "Teoría de Juegos",
    gancho: "Decide mejor cuando el otro también está pensando.",
    horas: 18,
    intereses: ["teoria"],
    icono: "M3 3h18v18H3zM12 3v18M3 12h18M6 7.5l1.5 1.5L10 6",
    objetivo: "Aprender a analizar situaciones donde tu resultado depende de lo que hagan los demás: precios, negociaciones, subastas.",
    logros: [
      "Convertir una situación real en un juego: jugadores, estrategias y pagos.",
      "Encontrar equilibrios de Nash y perfectos en subjuegos.",
      "Distinguir una amenaza creíble de una que es puro ruido.",
    ],
    paraQuien: "Estudiantes de economía, ciencia política, derecho y negocios, y quienes negocian o compiten por trabajo.",
    requisitos: "Microeconomía básica y nociones de probabilidad.",
    modulos: [
      { titulo: "Pensar en estrategia", horas: 3, resumen: "Jugadores, pagos y estrategias dominantes. El dilema del prisionero, más allá de la anécdota." },
      { titulo: "Equilibrio de Nash", horas: 4, resumen: "Cuando a nadie le conviene moverse solo. Aplicado a precios, cantidades y ubicación de negocios." },
      { titulo: "Estrategias mixtas", horas: 2, resumen: "Por qué a veces conviene ser impredecible: penales, fiscalización y auditorías." },
      { titulo: "Juegos en secuencia", horas: 3, resumen: "Pensar de atrás hacia adelante: amenazas creíbles, compromiso y ventaja de mover primero." },
      { titulo: "Juegos repetidos", horas: 3, resumen: "Cómo nace la cooperación cuando nos volvemos a ver, y qué la rompe." },
      { titulo: "Información incompleta", horas: 3, resumen: "Señales, subastas y la maldición del ganador: jugar sin conocer las cartas del otro." },
    ],
    reto: {
      pregunta: "Tú y tu competidor ganan 10 cada uno con precio alto. Si solo uno lo baja, ese gana 15 y el otro 2. Si ambos bajan, ganan 5. Se juega una sola vez. ¿Qué haces?",
      opciones: [
        { texto: "Mantengo el precio alto", respuesta: "Suena sensato, pero a tu rival le conviene bajar, hagas lo que hagas. Te quedarías con 2. Es un dilema del prisionero." },
        { texto: "Bajo el precio", respuesta: "Es tu estrategia dominante: 15 es mejor que 10, y 5 es mejor que 2. Lo curioso: ambos terminan con 5 pudiendo tener 10. ¿Y si se repite? Ahí cambia la historia." },
        { texto: "Depende de lo que haga él", respuesta: "Revísalo: si él mantiene, te conviene bajar (15 contra 10); si él baja, también (5 contra 2). No depende: bajar domina." },
      ],
    },
    referencias: [{ texto: "Yale, Game Theory (ECON 159)", url: "https://oyc.yale.edu/economics/econ-159" }],
    mensaje: quiero("Teoría de Juegos"),
  },
  {
    slug: "economia-de-la-incertidumbre",
    nombre: "Economía de la incertidumbre",
    gancho: "Cómo se decide cuando nadie sabe qué va a pasar.",
    horas: 18,
    intereses: ["teoria"],
    icono: "M4 3v17h17M6 18C8 10 13 6 20 5M6 18 20 5",
    objetivo: "Modelar decisiones con riesgo y entender qué ocurre cuando una parte sabe más que la otra.",
    logros: [
      "Medir la aversión al riesgo y calcular cuánto vale un seguro.",
      "Explicar por qué diversificar reduce el riesgo.",
      "Analizar contratos con riesgo moral y selección adversa.",
    ],
    paraQuien: "Estudiantes de microeconomía intermedia, postulantes a maestría y personas que trabajan en seguros, banca o regulación.",
    requisitos: "Microeconomía intermedia, derivadas y probabilidad básica.",
    modulos: [
      { titulo: "Utilidad esperada", horas: 3, resumen: "Por qué el promedio no basta para decidir, y qué ponemos en su lugar." },
      { titulo: "Aversión al riesgo", horas: 3, resumen: "Equivalente cierto, prima de riesgo y las medidas de Arrow-Pratt." },
      { titulo: "Seguros y portafolio", horas: 3, resumen: "Cuánto asegurar, cuánto invertir y por qué no poner todos los huevos en una canasta." },
      { titulo: "Comparar riesgos", horas: 2, resumen: "Dominancia estocástica: ordenar dos apuestas sin conocer los gustos exactos de nadie." },
      { titulo: "Riesgo moral", horas: 3, resumen: "Qué pasa cuando nadie ve tu esfuerzo: incentivos, deducibles y contratos." },
      { titulo: "Selección adversa y señales", horas: 3, resumen: "Autos usados, seguros y títulos universitarios: cuando una parte sabe más." },
      { titulo: "Más allá del modelo clásico", horas: 1, resumen: "Cuando la gente real no sigue la teoría: la paradoja de Allais y la teoría prospectiva." },
    ],
    reto: {
      pregunta: "Elige: S/ 500 seguros, o lanzar una moneda y ganar S/ 1 100 si sale cara y nada si sale sello.",
      opciones: [
        { texto: "Los S/ 500 seguros", respuesta: "La moneda vale S/ 550 en promedio. Renunciaste a S/ 50 esperados para evitar el riesgo: eso es aversión al riesgo, y ayuda a explicar por qué existen los seguros." },
        { texto: "La moneda", respuesta: "Te bastaron S/ 50 más en promedio para aceptar el riesgo. Ojo: no significa que te guste el riesgo, solo que tu prima de riesgo aquí es menor de S/ 50." },
        { texto: "Me da igual", respuesta: "Acabas de calcular tu equivalente cierto: S/ 500. Tu prima de riesgo es S/ 50, la diferencia con el valor esperado de S/ 550." },
      ],
    },
    referencias: [
      { texto: "Princeton, Economics of Uncertainty (ECO 317)", url: "https://www.princeton.edu/~dixitak/Teaching/EconomicsOfUncertainty/ECO317Syllabus.pdf" },
      { texto: "CEMFI, Uncertainty and Information", url: "https://www.cemfi.es/ftp/pdf/courses/Uncertainty%20and%20Information_syllabus.pdf" },
    ],
    mensaje: quiero("Economía de la incertidumbre"),
  },
  {
    slug: "econometria-aplicada",
    nombre: "Econometría aplicada con Stata, R y Python",
    gancho: "De la base de datos a un resultado que puedes defender.",
    horas: 24,
    intereses: ["datos", "tesis"],
    icono: "M4 3v17h17M7 16 19 6M8 11h.01M11 15h.01M13 7.5h.01M16 12h.01M18 15h.01",
    objetivo: "Estimar, diagnosticar e interpretar modelos con datos reales, en el programa que tú elijas.",
    logros: [
      "Limpiar una base y dejar un script que cualquiera pueda repetir.",
      "Elegir el modelo según tu pregunta y explicar por qué.",
      "Saber cuándo puedes hablar de causa y cuándo solo de asociación.",
    ],
    paraQuien: "Tesistas, analistas y docentes que trabajan con encuestas o datos administrativos.",
    requisitos: "Estadística básica. No necesitas saber programar.",
    modulos: [
      { titulo: "Datos y flujo de trabajo", horas: 3, resumen: "Importar, limpiar y cruzar bases en Stata, R o Python, con un script ordenado." },
      { titulo: "Regresión lineal", horas: 4, resumen: "Qué estima, cómo se lee cada coeficiente y qué hacer con logaritmos e interacciones." },
      { titulo: "Inferencia y diagnóstico", horas: 4, resumen: "Errores robustos y por conglomerado, pruebas de supuestos y factor de expansión." },
      { titulo: "Cuando la respuesta es sí o no", horas: 3, resumen: "Logit, probit y efectos marginales que se entienden." },
      { titulo: "Datos de panel", horas: 3, resumen: "Efectos fijos y aleatorios: seguir a las mismas unidades en el tiempo." },
      { titulo: "Variables instrumentales", horas: 3, resumen: "Qué hacer cuando tu variable es endógena, y cómo reconocer un mal instrumento." },
      { titulo: "Diferencias en diferencias", horas: 3, resumen: "Evaluar una política comparando antes y después, con un buen grupo de control." },
      { titulo: "Presentar resultados", horas: 1, resumen: "Tablas y gráficos listos para tu documento." },
    ],
    reto: {
      pregunta: "En tu base, los alumnos que van a tutoría sacan peores notas que los que no van. ¿La tutoría perjudica?",
      opciones: [
        { texto: "Sí, los datos lo dicen", respuesta: "Cuidado: suelen ir a tutoría quienes ya tenían dificultades. Comparas grupos distintos desde el inicio. Se llama sesgo de selección." },
        { texto: "No necesariamente", respuesta: "¡Eso! Es probable que quienes van ya tuvieran dificultades. Para medir el efecto necesitas un grupo comparable. De eso trata buena parte del curso." },
        { texto: "Con más datos lo sabríamos", respuesta: "Más alumnos del mismo tipo dan más precisión, no menos sesgo. Lo que falta es una mejor comparación." },
      ],
    },
    referencias: [{ texto: "Universidad de Míchigan, Applied Econometrics (PUBPOL 571)", url: "https://fordschool.umich.edu/sites/default/files/2023-09/PubPol%20571%20syllabus_F23.pdf" }],
    mensaje: quiero("Econometría aplicada con Stata, R y Python"),
  },
  {
    slug: "asesoria-de-tesis",
    nombre: "Asesoría de tesis",
    gancho: "Tú haces la tesis. Yo te acompaño con el método.",
    horas: 15,
    intereses: ["tesis"],
    icono: "M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h5",
    objetivo: "Llevar tu tesis de una idea suelta a un trabajo que entiendes y puedes sustentar.",
    logros: [
      "Tener una pregunta clara, respondible y con datos disponibles.",
      "Justificar tu modelo y tus variables frente al jurado.",
      "Interpretar tus resultados con tus propias palabras.",
    ],
    paraQuien: "Tesistas de pregrado y posgrado en economía, finanzas y ciencias sociales, en cualquier etapa.",
    requisitos: "Un tema, aunque sea vago. Si ya tienes avance, partimos de ahí.",
    modulos: [
      { titulo: "Pregunta y problema", horas: 2, resumen: "Convertir tu tema en una pregunta concreta, con objetivos e hipótesis que encajan." },
      { titulo: "Literatura y marco teórico", horas: 2, resumen: "Encontrar los estudios clave y usarlos para sustentar tu modelo, no para rellenar." },
      { titulo: "Estrategia empírica", horas: 3, resumen: "Elegir método y variables, y anticipar las críticas antes que el jurado." },
      { titulo: "Datos", horas: 3, resumen: "Ubicar, limpiar y describir tu base. Aprendes a hacerlo tú, en tu programa." },
      { titulo: "Estimación y robustez", horas: 3, resumen: "Estimar, diagnosticar y comprobar que tu resultado no depende de un solo modelo." },
      { titulo: "Redacción y sustentación", horas: 2, resumen: "Contar tus hallazgos con claridad y practicar las preguntas difíciles." },
    ],
    reto: {
      pregunta: "¿Cuál de estas ya es una pregunta de tesis que puedes responder con datos?",
      opciones: [
        { texto: "La educación en el Perú", respuesta: "Es un tema, y uno bueno. Falta decir qué quieres saber, de quiénes y en qué periodo." },
        { texto: "¿Cuánto más ganan en Lima quienes tienen un año más de estudios?", respuesta: "¡Esa! Dice qué medir, en quiénes y dónde. Fija el periodo y ya puedes buscar la base." },
        { texto: "¿Es importante la inversión pública?", respuesta: "\"Importante\" no se mide. Prueba así: ¿cuánto cambió el empleo en los distritos que recibieron más inversión?" },
      ],
    },
    referencias: [{ texto: "Universidad de Wisconsin-Madison, Research Colloquium (AAE 780)", url: "https://users.ssc.wisc.edu/~lschechter/aae780_syllabus.pdf" }],
    mensaje: "Hola Renzo, me interesa la Asesoría de tesis. ¿Me das más información?",
  },
  {
    slug: "finanzas",
    nombre: "Finanzas",
    gancho: "Cuánto vale hoy lo que vas a recibir mañana.",
    horas: 20,
    intereses: ["teoria", "datos"],
    icono: "M4 3v17h17M7 15l4-5 3 3 6-8M16 5h4v4",
    objetivo: "Valorar activos y proyectos, y tomar decisiones de inversión sabiendo cuánto riesgo asumes.",
    logros: [
      "Calcular el valor de un bono, una acción y un proyecto.",
      "Armar un portafolio y medir su riesgo.",
      "Estimar el costo de capital (WACC) y usarlo con criterio.",
    ],
    paraQuien: "Estudiantes de economía, finanzas y negocios, y profesionales que evalúan proyectos.",
    requisitos: "Matemática básica y manejo de Excel.",
    modulos: [
      { titulo: "El valor del dinero en el tiempo", horas: 3, resumen: "Valor presente, anualidades y tasas: la base de todo lo demás." },
      { titulo: "Bonos y tasas de interés", horas: 3, resumen: "Cómo se valora una deuda y por qué su precio baja cuando la tasa sube." },
      { titulo: "Acciones", horas: 3, resumen: "Valorar una empresa por los flujos que se espera que genere." },
      { titulo: "Riesgo, rentabilidad y portafolio", horas: 4, resumen: "Media, varianza y diversificación, con datos de mercado." },
      { titulo: "CAPM y costo de capital", horas: 3, resumen: "Qué es el beta y cómo se llega al WACC paso a paso." },
      { titulo: "Evaluación de proyectos", horas: 2, resumen: "VAN, TIR y los casos en que la TIR te engaña." },
      { titulo: "Introducción a derivados", horas: 2, resumen: "Futuros y opciones: cómo se usan para cubrir riesgos." },
    ],
    reto: {
      pregunta: "Un proyecto cuesta S/ 1 000 hoy y te devuelve S/ 1 080 en un año. En otra inversión de riesgo similar ganarías 10 %. ¿Lo haces?",
      opciones: [
        { texto: "Sí, gano S/ 80", respuesta: "Ganas 8 %, pero dejas pasar una alternativa de 10 %. El VAN es 1 080 / 1,10 − 1 000 = −S/ 18. Te conviene la otra." },
        { texto: "No", respuesta: "¡Bien visto! 1 080 / 1,10 − 1 000 = −S/ 18. Con VAN negativo, tu dinero rinde más en la otra inversión." },
        { texto: "Depende de la inflación", respuesta: "Buena intuición, pero ambas opciones están en soles corrientes: la inflación les afecta igual. Compara con el 10 %: el VAN es −S/ 18." },
      ],
    },
    referencias: [{ texto: "MIT Sloan, Finance Theory I (15.401)", url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/syllabus/" }],
    mensaje: quiero("Finanzas"),
  },
  {
    slug: "econometria-con-ia",
    nombre: "Econometría usando IA generativa",
    gancho: "Que la IA te ahorre horas sin costarte el rigor.",
    horas: 15,
    intereses: ["datos", "tesis"],
    icono: "M11 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16v5M16.5 18.5h5",
    objetivo: "Usar IA generativa para programar, revisar y analizar datos, manteniendo tú el control de cada decisión.",
    logros: [
      "Pedir código de Stata, R o Python con el contexto correcto.",
      "Detectar errores que corren sin avisar.",
      "Documentar y declarar tu uso de IA como corresponde.",
    ],
    paraQuien: "Tesistas, investigadores y docentes que ya usan IA o quieren empezar bien.",
    requisitos: "Regresión lineal básica. No necesitas ser programador.",
    modulos: [
      { titulo: "Qué hace y qué no hace la IA", horas: 2, resumen: "Cómo genera texto un modelo de lenguaje y por qué a veces inventa." },
      { titulo: "Pedir con contexto econométrico", horas: 2, resumen: "Describir tus datos, tu modelo y tu duda para recibir algo útil." },
      { titulo: "Código asistido", horas: 3, resumen: "Limpiar, estimar y traducir código entre Stata, R y Python." },
      { titulo: "Verificar antes de creer", horas: 3, resumen: "Datos simulados, réplicas y pruebas para cazar errores silenciosos." },
      { titulo: "Texto convertido en datos", horas: 3, resumen: "Clasificar noticias, encuestas abiertas o documentos, y medir qué tan bien quedó." },
      { titulo: "Ética, privacidad y reproducibilidad", horas: 2, resumen: "Qué datos no se comparten, cómo declarar el uso y cómo dejar todo repetible." },
    ],
    reto: {
      pregunta: "Le pides a la IA el código de una regresión. Corre a la primera, sin errores. ¿Ya está?",
      opciones: [
        { texto: "Sí, si corre está bien", respuesta: "Que corra solo dice que el programa lo entendió. Pudo borrar observaciones, olvidar el factor de expansión o usar otra variable, sin avisarte." },
        { texto: "No, falta revisarlo", respuesta: "¡Exacto! Un truco del curso: simula datos con un efecto que tú conoces y mira si el código lo recupera." },
        { texto: "Le pregunto a la misma IA", respuesta: "Ayuda, pero puede repetir su propio error con total seguridad. Mejor una prueba independiente: datos simulados o un resultado ya publicado." },
      ],
    },
    referencias: [{ texto: "Aalto / NHH, Transforming Economic and Financial Research with AI", url: "https://gsf.projectsites.aalto.fi/wp-content/uploads/sites/10/2026/04/Haaland_syllabus.pdf" }],
    mensaje: quiero("Econometría usando IA generativa"),
  },
];
