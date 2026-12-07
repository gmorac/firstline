export interface EvolutionItem {
  id: string;
  studentName: string;
  role: string;
  quote: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  beforeFallbackKey: 'hand-before' | 'building-before' | 'stilllife-before';
  afterFallbackKey: 'portrait-after' | 'street-after' | 'botanical-after';
  tags: string[];
  mentorNote: string;
  hoursLogged: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  actionLabel: string;
  accentColor: 'orange' | 'blue' | 'lime';
  detailTitle: string;
  detailSummary: string;
  checklist: string[];
  durationLabel: string;
}

export interface ValuePillar {
  id: string;
  tag: string;
  title: string;
  description: string;
  accent: 'orange' | 'blue' | 'lime';
  footerLabel: string;
  footerHighlight: string;
  modalDetails: {
    subtitle: string;
    items: { title: string; meta: string; description: string }[];
  };
}

export interface TestimonialItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  quote: string;
  avatarBg: string;
  avatarText: string;
}

export interface PricingTier {
  id: 'monthly-tier' | 'mastery-tier';
  name: string;
  badge: string;
  isRecommended?: boolean;
  description: string;
  monthlyPrice: number;
  annualPriceLabel: string;
  annualSubLabel: string;
  annualMonthlyEquivalent: number;
  features: { text: string; boldPrefix?: string; included: boolean }[];
  guaranteeText?: string;
}

export type FlowScreen = 'landing' | 'checkout' | 'welcome' | 'session';
export type BillingCycle = 'monthly' | 'annual';

export interface RegisteredUser {
  name: string;
  email: string;
  level: string;
}

export interface SubscriptionOrder {
  folio: string;
  tier: PricingTier;
  billingCycle: BillingCycle;
  amountLabel: string;
  createdAt: string;
  cardLast4: string;
}

export interface TrainingModule {
  id: string;
  number: string;
  title: string;
  duration: string;
  material: string;
  objective: string;
  exercisePrompt: string;
}

export interface PracticeEntry {
  id: string;
  moduleNumber: string;
  title: string;
  dateLabel: string;
  durationMinutes: number;
  medium: string;
  mentorNote: string;
}

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'mod-01',
    number: '01',
    title: 'Control de pulso y agarre ergonómico',
    duration: '15 min',
    material: 'Lápiz HB + papel A5',
    objective: 'Sustituir el trazo rígido de muñeca por líneas continuas desde el hombro.',
    exercisePrompt: 'Llena 2 páginas trazando rectas paralelas y elipses sin despegar el brazo.',
  },
  {
    id: 'mod-02',
    number: '02',
    title: 'Volúmenes primitivos y ejes 3D',
    duration: '18 min',
    material: 'Lápiz 2B + goma moldeable',
    objective: 'Descomponer objetos reales en esferas, cilindros y cajas con ejes de simetría.',
    exercisePrompt: 'Construye 4 tazas y cilindros rotados manteniendo la elipse de la base.',
  },
  {
    id: 'mod-03',
    number: '03',
    title: 'Escala tonal de 5 valores en grafito',
    duration: '20 min',
    material: 'Lápices 2B y 4B',
    objective: 'Controlar la presión gradual para separar luces, medios tonos y sombras núcleo.',
    exercisePrompt: 'Completa una barra tonal de 5 casillas limpias sin rayar la fibra del papel.',
  },
  {
    id: 'mod-04',
    number: '04',
    title: 'Luz directa y sombra proyectada',
    duration: '22 min',
    material: 'Grafito 2B–6B',
    objective: 'Unificar las masas de sombra para dar peso real y volumen al bodegón.',
    exercisePrompt: 'Dibuja una esfera iluminada a 45° indicando terminador, reflejo y sombra.',
  },
];

export const MOCK_PRACTICE_ENTRIES: PracticeEntry[] = [
  {
    id: 'prac-1',
    moduleNumber: '01',
    title: 'Hoja de elipses y trazos largos en agarre sobremano',
    dateLabel: 'Hace 3 días',
    durationMinutes: 15,
    medium: 'Grafito HB',
    mentorNote: 'Buena fluidez en el tramo final; intenta ralentizar el inicio de cada línea.',
  },
  {
    id: 'prac-2',
    moduleNumber: '02',
    title: 'Estudio de cilindro y taza cerámica con eje central',
    dateLabel: 'Hace 2 días',
    durationMinutes: 20,
    medium: 'Grafito 2B',
    mentorNote: 'Elipse inferior bien abierta; respeta la perspectiva al acercarte al borde.',
  },
  {
    id: 'prac-3',
    moduleNumber: '03',
    title: 'Degradado continuo y escala de 5 valores sin difumino',
    dateLabel: 'Ayer',
    durationMinutes: 18,
    medium: 'Grafito 2B–4B',
    mentorNote: 'Excelente separación entre tono 3 y tono 4; limpia los bordes con goma biselada.',
  },
  {
    id: 'prac-4',
    moduleNumber: '04',
    title: 'Esfera con luz lateral y sombra proyectada en mesa',
    dateLabel: 'Hoy',
    durationMinutes: 22,
    medium: 'Grafito 4B–6B',
    mentorNote: 'El contraste del terminador aporta peso inmediato al volumen.',
  },
];

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBQUSkObEFw0q8wEV31xQ1FR68DBFmKyfhh1jGu6RTUfMvqHlkCitANFDrwDqW2GgLJUOKrga2eo2Z7i1kKsAFU-njt0GsXtCyWc6n9Guaiz38bcGEGpTX7wh5ixccv9QsZgX1KvtSa76Qw-BhGcIES0bGK73J9WE_actVCRnGzRxOV2RdSOxw3yy0xw1uYAKuDgUmSCBPkYpY2XcwFzWxUmBXkaBB90I9My32DUhE';

export const HERO_ARTWORK_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB77Lcj359Z0WIOcyEMO9WHaWZfO3rZA-NNa0Gs6eK8KzCcm6V_YhsbWbZgFqNN1MVgwqwSj-RnfswaM_pR_W5z98KkBw6zRQfUJ48hOhLIq7nv9cmMz7B5c8fthXW-gnHX2LrSaT1rGwHWp1FsENAWGiKX4ZMe4PW2o3hoDMdm35CrKhzCG1ow3lnnzrGHt4I6lrXnMjhfukPSZACtW9Jlu2crU-UYDRLAUSX0FRU';

export const EVOLUTION_ITEMS: EvolutionItem[] = [
  {
    id: 'valeria',
    studentName: 'Valeria M.',
    role: 'Diseñadora UX',
    quote:
      '"Siempre usé software vectorial y me aterraba el grafito. Hoy lleno un sketchbook al mes."',
    beforeLabel: 'Día 1',
    afterLabel: 'Semana 8',
    beforeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC5dcANsnkryggtta0XWFZDIdlOmRlwO-sgBmyuwrZNNr0sPiDDRxEgPnVbuCBCoXjd69ikVzP_kNUbx3fW2zFU8wcBZa2i0d1zu477nlwCw89zQO0SW2wJURjMt22wn8vsGlXl1YTPK0928DGfLVgz6PhJNi7Iz5KEx_exz4bRjHIuvih8GRIOttX8lmCaVsdbF1dvNsfUWt63VQHGW_0PODeHt9j89JSTH8t0WWI',
    afterImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDZgDaAWBT55BdMnm18bGKGi_8-fYQbvCqwCu7nvm0_AXmFxE5HNghYeYygGbtCi6Mx-psdoLqCPlsu4CKt8WeqFIicEtTOm23HyAdxrn80q98_TQQbOIhOHPthizMFuGjS5A5oAg4RJKB3X5_ZzjDTM1QhCq7zdtWqYuhpci2AUqU-RghCIrHB86U_5mb910lZoepviWu5DoZEQ82oG1k6gBFcRjvgUpEQlW__ePI',
    beforeAlt:
      'Boceto inicial de principiante con lápiz grafito de una mano y cubo geométrico con líneas suaves y dubitativas sobre papel blanco.',
    afterAlt:
      'Retrato detallado a lápiz sobre papel crema grueso con sombreado de carbón oscuro, entramado cruzado y claroscuro dramático.',
    beforeFallbackKey: 'hand-before',
    afterFallbackKey: 'portrait-after',
    tags: ['Grafito 2B-6B', 'Claroscuro'],
    mentorNote:
      'En la semana 3 corregimos la presión de la muñeca para soltar el contorno y empezamos a bloquear planos de sombra con lápiz 4B.',
    hoursLogged: '18 horas acumuladas (15 min/día)',
  },
  {
    id: 'mateo',
    studentName: 'Mateo R.',
    role: 'Estudiante de Ingeniería',
    quote:
      '"Entender los puntos de fuga sin matemáticas aburridas me abrió un mundo nuevo."',
    beforeLabel: 'Día 3',
    afterLabel: 'Semana 10',
    beforeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcv_qgkX9A-lHZ7N0DYbnGmpRn8V7e_ggEvMeUaqpTcNLPLRD1srjV4XH5D83UVvpkQHCm1g4MFTUtJ6Goyf4Ud3Il_kmJaI0vXnWinqed0whBXcXDszMOYUNh4vnk99ATSsfH0T0bWma6U7vXZ-oSL-p26bolgVjbKrO3Y0C7utfDYG2g1KGD7sCMC1E2dkwp_VYCRhXFjxuYa7_C0Epp61yFiGObsQloFKDg8tg',
    afterImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD0vhEH8JRFsNwpk9pJUqHKAXb_U5JMSNSSje2KhlxI715WNxrSQ9Xs-dDHVLghlj-n5HgapG53V87inMf8ZmrY571fr_awBLSg1WCrUUCwaQGL0Md7T78NojionD2oqClDUkGAep97w-6SKFdWGhwvERBQmHQeVfAHOfkJikAck6kbuE5PiYDD9zvl2Rn7RWG-RzsfIbibtJqOknIj4ryBfcEtGNItv9GA31nRv38',
    beforeAlt:
      'Boceto inicial de perspectiva de un edificio urbano con líneas temblorosas y proporciones distorsionadas en papel cuadriculado.',
    afterAlt:
      'Dibujo urbano sofisticado de una calle europea con achurado a tinta y lavado sutil de grafito sobre papel algodón.',
    beforeFallbackKey: 'building-before',
    afterFallbackKey: 'street-after',
    tags: ['Perspectiva', 'Tinta & Grafito'],
    mentorNote:
      'Sustituimos las reglas rígidas por ejes visuales de horizonte y líneas de fuga rápidas a mano alzada en el módulo 03.',
    hoursLogged: '24 horas acumuladas (20 min/día)',
  },
  {
    id: 'lucia',
    studentName: 'Lucía S.',
    role: 'Docente de Primaria',
    quote:
      '"El difuminado y las texturas me parecían magia negra; aquí lo aprendí en una tarde."',
    beforeLabel: 'Día 5',
    afterLabel: 'Semana 6',
    beforeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuALqCI3UvoiYlqk267pKEAA6hDDKA1gmlMK0qYiyoKakhBpjYIdouisRfXUcLUfuRvBZ3yB3335MwBYRX7dCeIu7Ez24T3R5oHlJ1A8tTvZDQOSslQNGMvuZ5LffyXXgfhv_3FnsXIFzSAeua4JT8maEFPUIip4JSFaAejh-56xmykGCkxDotH_-z0cK3uCPfYx7x1cT9DELF4VdOsuBzNf5oyQwhMqnq3kOvZ15lI',
    afterImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBulbSQlWAQg2_5Z5mBNLi_tnCbEYDMThqHPtiTj2u5ud0wQvGvMatbhfN-WjcPCXniNlcPN9gH-N885QXxeBZerUY4HSt5QreGZei7dq_rM9xEQWyyHP1FvzlJPuRyDCk4L9Pw-pqjHMgIBZchzQPOBvAbmfJWNTIwgOvU6HhR8XFUf5d2YVHbGNZEf4NquhKEautHbW87J_TFWw484Wf-DvJnEwmZs1qthfhDxfA',
    beforeAlt:
      'Dibujo plano de contorno simple de una taza de café y una manzana sin sombras con lápiz 2B sobre papel texturizado.',
    afterAlt:
      'Bodegón volumétrico rico de plantas botánicas y jarrones de cerámica en carbón y difumino con luces rescatadas con goma moldeable.',
    beforeFallbackKey: 'stilllife-before',
    afterFallbackKey: 'botanical-after',
    tags: ['Bodegón', 'Carboncillo'],
    mentorNote:
      'Lucía pasó de líneas de contorno aisladas a pensar en masas de luz y reserva de blanco con goma maleable.',
    hoursLogged: '14 horas acumuladas (15 min/día)',
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: 'guided-learning',
    tag: 'MÓDULO 01-04',
    title: 'Aprendizaje Guiado & Progresivo',
    description:
      'Desde el control muscular de la muñeca y el brazo, hasta el valor tonal del grafito y el claroscuro. No te lanzamos a hacer caras hiperrealistas; construimos cimientos sólidos.',
    accent: 'orange',
    footerLabel: 'Ritmo del alumno',
    footerHighlight: '15 min / día',
    modalDetails: {
      subtitle: 'Ruta estructurada de los primeros 4 módulos base',
      items: [
        {
          title: '01. Control de Trazo y Respiración',
          meta: 'Semana 1-2 · Lápiz HB y 2B',
          description:
            'Calentamiento de hombro y codo, trazos seguros sin repasar y pérdida del miedo a la primera marca en el papel.',
        },
        {
          title: '02. Formas Primitivas y Volumen',
          meta: 'Semana 3-4 · Construcción 3D',
          description:
            'Cómo descomponer cualquier objeto cotidiano en esferas, cilindros y cajas con ejes de simetría.',
        },
        {
          title: '03. Escala Tonal y Luz Directa',
          meta: 'Semana 5-6 · Grafito 4B-8B',
          description:
            'Dominio de 5 valores de sombra, bordes suaves vs. duros y extracción de brillos con goma moldeable.',
        },
        {
          title: '04. Perspectiva Intuitiva y Composición',
          meta: 'Semana 7-8 · Cuaderno Urbano',
          description:
            'Encuadre en libreta A5, línea de horizonte sin fórmulas complejas y profundidad atmosférica.',
        },
      ],
    },
  },
  {
    id: 'warm-community',
    tag: 'COMUNIDAD 24/7',
    title: 'Comunidad de Apoyo Cálido',
    description:
      'Un espacio libre de ego donde mostrar tus primeros bocetos torcidos con orgullo. Canales organizados por nivel, salones de dibujo silencioso en vivo y feedback constructivo diario.',
    accent: 'blue',
    footerLabel: '142 dibujando en sala hoy',
    footerHighlight: 'En vivo',
    modalDetails: {
      subtitle: 'Canales y salas activas dentro de nuestra comunidad privada',
      items: [
        {
          title: 'Sala Silenciosa "Café y Grafito"',
          meta: 'Diaria · 19:00 UTC-5',
          description:
            'Sesión de 45 minutos con música ambiental lo-fi para dibujar juntos sin presiones ni cámaras obligatorias.',
        },
        {
          title: 'Muro #primeros-trazos',
          meta: 'Feedback amable en < 2h',
          description:
            'Comparte tus hojas de práctica tal cual salieron; celebramos la constancia antes que el resultado final.',
        },
        {
          title: 'Club de Sketchbook A5',
          meta: 'Todos los domingos',
          description:
            'Recorrido guiado por las libretas de compañeros y mentores para inspirarte con errores reales y aprendizajes.',
        },
      ],
    },
  },
  {
    id: 'weekly-challenges',
    tag: 'HÁBITO CREATIVO',
    title: 'Retos Semanales Sin Juicios',
    description:
      'Desafíos temáticos diseñados para divertirse: "Boceta tu taza de café favorita", "30 sombras en 10 minutos" o "El bodegón imperfecto". La meta no es la perfección, sino manchar la hoja.',
    accent: 'lime',
    footerLabel: 'Reto de la semana #48',
    footerHighlight: '¡En curso!',
    modalDetails: {
      subtitle: 'Reto Activo #48: "Luz de mañana sobre cerámica"',
      items: [
        {
          title: 'Consigna del Reto #48',
          meta: 'Duración sugerida: 15 minutos',
          description:
            'Coloca tu taza favorita junto a una ventana. Dibuja únicamente la sombra proyectada y dos valores tonales en grafito 2B.',
        },
        {
          title: 'Hoja de referencia incluida',
          meta: 'PDF imprimible + guía paso a paso',
          description:
            'Si no tienes iluminación natural a mano, incluimos 3 fotografías en alto contraste listas para practicar.',
        },
        {
          title: 'Insignia de constancia',
          meta: '4 retos seguidos = Sello Grafito Firme',
          description:
            'Acumula semanas manchando papel sin importar el nivel de detalle; premiamos tu disciplina creativa.',
        },
      ],
    },
  },
];

export const METHODOLOGY_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Únete a Firstline',
    description:
      'Elige tu suscripción y obtén acceso instantáneo a la biblioteca de lecciones grabadas y al canal comunitario privado en Discord.',
    actionLabel: 'Configura tu libreta',
    accentColor: 'orange',
    detailTitle: 'Paso 01 · Kit mínimo para empezar hoy',
    detailSummary:
      'No compres maletines caros. Para las primeras 8 semanas solo necesitas 4 herramientas básicas:',
    checklist: [
      '1 libreta de papel liso o grano fino (120g/m², tamaño A5)',
      '2 lápices de grafito: HB para líneas guía y 4B para sombras',
      '1 goma moldeable o goma blanca escolar cortada en bisel',
      'Sacapuntas metálico simple de un solo orificio',
    ],
    durationLabel: 'Configuración en 5 min',
  },
  {
    number: '02',
    title: 'Aprende las Bases',
    description:
      'Avanza a tu propio ritmo con micro-lecciones audiovisuales sobre el agarre ergonómico, líneas guías, contrastes y sombras directas.',
    actionLabel: '15 min por sesión',
    accentColor: 'blue',
    detailTitle: 'Paso 02 · Micro-lecciones diseñadas para días ocupados',
    detailSummary:
      'Cada video dura entre 6 y 9 minutos con cámara cenital directa sobre el papel para que veas el ángulo exacto del lápiz:',
    checklist: [
      'Agarre trípode vs. agarre sobremano para trazos amplios',
      'Cómo medir proporciones con el lápiz sin usar regla',
      'Control de presión para degradados limpios sin rayar el papel',
      'Práctica guiada en tiempo real mientras ves al mentor',
    ],
    durationLabel: '15 minutos al día',
  },
  {
    number: '03',
    title: 'Practica con Retos',
    description:
      'Realiza ejercicios prácticos semanales con referencias fotográficas seleccionadas y plantillas de apoyo descargables.',
    actionLabel: 'Grafito, tinta y carbón',
    accentColor: 'lime',
    detailTitle: 'Paso 03 · Retos temáticos y plantillas descargables',
    detailSummary:
      'Nunca te quedarás mirando una hoja en blanco sin saber qué dibujar. Cada lunes recibes:',
    checklist: [
      'Banco de referencias curadas con iluminación clara (luz/sombra)',
      'Hojas de calentamiento imprimibles para soltar el pulso',
      'Rutas opcionales para probar estilógrafo, tinta aguada o carboncillo',
      'Versiones de 10 minutos para días con poco tiempo',
    ],
    durationLabel: '1 reto nuevo cada lunes',
  },
  {
    number: '04',
    title: 'Comparte y Crece',
    description:
      'Sube tus fotos de libreta al muro de alumnos, recibe feedback visual de los mentores y desbloquea insignias de progreso.',
    actionLabel: 'Feedback personalizado',
    accentColor: 'orange',
    detailTitle: 'Paso 04 · Correcciones visuales dibujadas sobre tu boceto',
    detailSummary:
      'Sube una fotografía con buena luz de tu cuaderno y nuestros mentores te responden con:',
    checklist: [
      'Video corto de 2 minutos trazando líneas naranja de corrección sobre tu foto',
      'Explicación clara de 1 o 2 ajustes clave (sin abrumarte con diez fallos)',
      'Siguiente micro-ejercicio recomendado según tu trazo actual',
      'Celebración comunitaria de cada módulo completado',
    ],
    durationLabel: 'Respuesta en 24-48h',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sofia',
    initials: 'SC',
    name: 'Sofía Castellanos',
    role: 'Abogada & Alumna hace 4 meses',
    quote:
      '"Llevaba años diciendo \'a mí no se me da el dibujo\'. Entré a Firstline por curiosidad y el soporte del grupo me hizo perder la vergüenza en la primera semana. Ahora dibujo antes de irme a dormir cada día."',
    avatarBg: 'bg-pencil-orange',
    avatarText: 'text-pure-white',
  },
  {
    id: 'diego',
    initials: 'DM',
    name: 'Diego Morales',
    role: 'Ingeniero de Software aficionado al arte',
    quote:
      '"Lo que más valoro son las sesiones de trazo libre en vivo. Dibujas con música, en silencio, junto a 40 personas en diferentes países. Sentir esa energía colectiva hace imposible procrastinar."',
    avatarBg: 'bg-cerulean-blue',
    avatarText: 'text-pure-white',
  },
  {
    id: 'patricia',
    initials: 'PV',
    name: 'Patricia Valdés',
    role: 'Fotógrafa & Dibujante urbana',
    quote:
      '"Las correcciones de los mentores son impecables: trazan digitalmente sobre tu foto de dibujo y te explican exactamente cómo girar el plano para que tenga volumen. No hay nada igual en internet."',
    avatarBg: 'bg-electric-lime',
    avatarText: 'text-carbon-black',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'monthly-tier',
    name: 'Trazo Mensual',
    badge: 'Iniciación',
    description:
      'Ideal si quieres explorar el método a tu propio ritmo con la comunidad completa.',
    monthlyPrice: 19,
    annualPriceLabel: '$15',
    annualSubLabel: '/ mes (facturado $180/año)',
    annualMonthlyEquivalent: 15,
    features: [
      { text: 'Acceso total a los 8 módulos base de dibujo', included: true },
      { text: 'Acceso al servidor privado de la comunidad 24/7', included: true },
      { text: 'Retos semanales temáticos con hojas de apoyo', included: true },
      { text: 'Biblioteca de referencias fotográficas en HD', included: true },
      { text: 'Revisiones grabadas en video por mentores', included: false },
    ],
  },
  {
    id: 'mastery-tier',
    name: 'Maestría Paso a Trazo',
    badge: 'Acompañamiento VIP',
    isRecommended: true,
    description:
      'La experiencia integral para acelerar tus habilidades con revisión profesional directa.',
    monthlyPrice: 29,
    annualPriceLabel: '$160',
    annualSubLabel: '/ año (equivale a $13.3/mes)',
    annualMonthlyEquivalent: 13.3,
    features: [
      { text: 'Todo lo del plan Trazo Mensual', boldPrefix: 'Todo lo del plan Trazo Mensual', included: true },
      {
        text: '2 Revisiones mensuales de tu libreta por mentores',
        boldPrefix: '2 Revisiones mensuales de tu libreta',
        included: true,
      },
      { text: 'Sesiones quincenales en vivo de dibujo y Q&A', included: true },
      { text: 'Kit digital de bienvenida (guía de compras de grafito y pinceles)', included: true },
      { text: 'Certificado de finalización de rutas técnicas', included: true },
    ],
    guaranteeText: 'Garantía incondicional de reembolso por 14 días',
  },
];
