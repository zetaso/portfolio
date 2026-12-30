import type { Dictionary } from "./en";

const es: Dictionary = {
  langLabel: "esp",
  nav: {
    home: "inicio",
    about: "sobre mí",
    experience: "experiencia",
    skills: "habilidades",
    portfolio: "portafolio",
    contact: "contacto",
  },
  home: {
    title: "¡hola! soy <i>nicolas</i><br />ingeniero de software_",
    intro: `
      diseño, desarrollo y despliego <strong>aplicaciones web</strong><br />
      creo dashboards de <strong>análisis de datos</strong> para <i>cualquiera</i><br />
      y visualizaciones interactivas de <strong>mapas</strong><br />
      <br />
      ¡y <strong>amo</strong> lo que hago!<br />
      mira mis <a href="#portfolio">proyectos</a>`,
    cta: "contrátame",
    cv: { file: "/cv-nicolas-es.pdf", label: "ver mi cv" },
  },
  about: {
    title: "sobre mí_",
    body: `
      soy <i>joven</i>, desarrollo software y me encanta programar, aprender y usar
      múltiples lenguajes y tecnologías para dar vida a las ideas<br />
      <br />
      me dedico a la <strong>ingeniería de software</strong>, con foco en construir
      soluciones robustas, eficientes y escalables desde cero, ya sea en visualización
      de datos, interfaces, lógica de backend o consultas<br />
      <br />
      obtuve un título equivalente a una
      <strong>licenciatura en ciencias de la computación</strong> en la
      <a href="https://www.udec.cl/"><i>universidad de concepción</i></a><br />
      <br />
      por último, vivo en
      <a href="https://maps.app.goo.gl/qKxCXS9BqTpve8KaA"><i>concepción, chile</i></a>`,
  },
  experience: {
    title: "experiencia_",
    current: "actualidad",
    entries: [
      {
        company: "universidad de concepción",
        start: "10/2026",
        end: null,
        role: "asistente de investigación",
        paragraphs: [
          "colaboré en la investigación de modelos basados en actividades y simulación de transporte",
          "también implementé el motor principal para simular los viajes de la ciudad de concepción",
        ],
      },
      {
        company: "city lab biobío",
        start: "07/2025",
        end: "06/2026",
        role: "ciencia de datos",
        paragraphs: [
          "realicé análisis y procesamiento de datos georreferenciados para estudios urbanos y territoriales específicos usando python y geopandas",
          "también desarrollé el frontend y el backend de plataformas interactivas usando react, vue, django y postgresql",
        ],
      },
      {
        company: "city lab biobío (vía genesys global)",
        start: "08/2024",
        end: "05/2025",
        role: "desarrollo backend",
        paragraphs: [
          "desarrollé el backend de una plataforma de visualización de datos geográficos para la autoridad portuaria de talcahuano san vicente, para modelar proyectos y sus impactos",
          "diseñé la arquitectura, la base de datos y las apis, y creé indicadores de ciencia de datos usando docker, python, django y postgresql",
        ],
      },
      {
        company: "ffstudios",
        start: "10/2023",
        end: "08/2024",
        role: "lead programmer",
        paragraphs: [
          "desarrollé un simulador de telescopio en unity que usa sistemas de coordenadas y transformaciones avanzadas para sincronizar el cielo nocturno con los datos",
          "construí la lógica de simulación y las interfaces con el sistema de ui de unity, junto con el backend, que usaba node.js y mongodb",
        ],
      },
    ],
  },
  skills: {
    title: "habilidades_",
    languages: "lenguajes",
    frameworks: "frameworks",
    libraries: "bibliotecas",
    tools: "herramientas",
  },
  portfolio: {
    title: "portafolio_",
    more: "ver más_",
    projects: {
      port: {
        name: "ciudad portuaria",
        text: "una plataforma que simula cómo afectarían los proyectos urbanos a talcahuano y sus puertos. diseñé la arquitectura del backend, la base de datos y las apis, y creé sus indicadores de ciencia de datos. funciona de forma local, así que no hay demo pública.",
      },
      mobility: {
        name: "datos de ciudad en tiempo real",
        text: "servicios que recolectan datos en vivo de transporte, tráfico y satélite, y plataformas interactivas para explorar datos en tiempo real, presentadas en demos en vivo",
      },
      telescope: {
        name: "simulador de telescopio",
        text: "un simulador que sincroniza el cielo nocturno con datos astronómicos. lideré la programación: lógica de simulación, interfaces y backend",
      },
      site: {
        name: "cetaceo.dev",
        text: "¡este mismo sitio! sus dibujos se redibujan ocho veces por segundo para verse vivos, en inglés y español",
      },
    },
  },
  ciudadPortuaria: {
    back: "volver",
    title: "ciudad portuaria_",
    intro:
      "una plataforma que simula cómo afectarían los proyectos urbanos a la ciudad de talcahuano y a sus dos puertos, antes de ser construidos.",
    problem: {
      title: "el problema",
      text: "en talcahuano, lo que pasa en los puertos afecta directamente a la ciudad, y al revés. planificar esa convivencia, desde la conectividad hasta el entorno urbano, exige coordinar al puerto, a los organismos públicos y a los vecinos, y es difícil hacerlo cuando nadie puede ver todavía el impacto de cada proyecto. el puerto necesitaba una herramienta que lo mostrara con datos y abriera un espacio de diálogo con la comunidad.",
    },
    proposal: {
      title: "la propuesta",
      text: "ciudad portuaria: una plataforma para ver los proyectos en el mapa y probar su impacto antes de construirlos.",
      items: [
        "los proyectos que se pueden georreferenciar aparecen en el mapa, y cada uno se prende o apaga por separado",
        "los indicadores están pensados para que los proyectos los afecten: uno que agrega paraderos, por ejemplo, cambia la proximidad a paraderos",
        "los resultados se muestran principalmente en una grilla de hexágonos, con el % de mejora en cada celda",
        "los gráficos resumen el área de estudio seleccionada: un paradero nuevo casi no se nota en la ciudad completa, pero en su barrio puede ser un gran cambio",
      ],
    },
    work: {
      title: "qué hice",
      items: [
        "diseñé la arquitectura, el modelo de datos y las apis rest de modo que cada endpoint entrega los datos ya filtrados por usuario, proyecto y escenario, listos para que el frontend en react los muestre",
        "construí los servicios con docker: un gateway crea un contenedor de cálculo por indicador, cada uno trabaja por su cuenta e informa su resultado al backend",
        "modelé versiones de los datos por usuario, proyecto y escenario en postgresql/postgis. la geometría de la ciudad se almacena sin duplicado, y sólo se guardan sus cambios",
        "implementé cuentas de usuario, autenticación jwt, roles, hash de contraseñas y validación de datos",
      ],
    },
    sketch: {
      title: "cómo funciona",
      text: "el frontend pide un indicador, el gateway levanta un contenedor solo para él, y el resultado vuelve al backend cuando está listo.",
      frontend: "mapa\n(react + deck.gl)",
      backend: "backend\n(django)",
      gateway: "gateway\n(docker client)",
      database: "postgresql\n(postgis)",
      containers: "un contenedor por indicador",
      results: "indicador\nresultante",
    },
    indicators: {
      title: "qué mide",
      items: [
        "proximidad a paraderos, diversidad de uso de suelo, calidad del espacio público, tiempos de viaje, velocidad en la ruta, retardo por atascos y longitud de atascos",
      ],
    },
    launch: {
      title: "el lanzamiento",
      text: "el puerto y city lab la presentaron en mayo de 2025, junto a autoridades regionales y locales y dirigentes vecinales.",
    },
    photos: {
      interface: "la plataforma, imagen de city lab biobío",
      team: "foto: corporación ciudades",
    },
    seenIn: {
      title: "visto en",
      items: [
        { source: "puertos de talcahuano, memoria 2025", text: "quinto hito del año (página 12)" },
        { source: "city lab biobío", text: "la página del proyecto" },
        { source: "summit cities in transition, 2025", text: "presentada ante más de 250 personas en el encuentro anual de los laboratorios de ciudad del mit" },
        { source: "portalportuario", text: "el lanzamiento, en mayo de 2025" },
        { source: "mit media lab", text: "el taller con la comunidad que le dio inicio (en inglés)" },
      ],
    },
  },
  contact: {
    title: "contacto_",
    firstName: "nombre",
    lastName: "apellidos",
    email: "correo electrónico",
    phone: "teléfono",
    message: "escribe tu mensaje aquí",
    submit: "enviar",
  },
  construction: "en construcción",
  lost: {
    before: "mejor vuelvo al",
    link: "inicio",
    fish: "dibujo de un pez",
    shark: "dibujo de un tiburón",
  },
  notFound: { before: "página no encontrada,", link: "volver al inicio" },
};

export default es;
