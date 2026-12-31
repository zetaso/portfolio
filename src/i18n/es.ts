import type { Dictionary } from "./en";

const es: Dictionary = {
  langLabel: "es",
  nav: {
    menu: "menú",
    home: "inicio",
    about: "sobre mí",
    experience: "experiencia",
    skills: "habilidades",
    portfolio: "portafolio",
    contact: "contacto",
  },
  toTop: "volver arriba",
  home: {
    title: "¡hola! soy <i>nicolas</i><br />ingeniero de software_",
    intro: `
      diseño, desarrollo y despliego <strong>aplicaciones web</strong><br />
      creo dashboards de <strong>análisis de datos</strong> para <i>cualquiera</i><br />
      y visualizaciones interactivas de <strong>mapas</strong><br />
      <br />
      ¡y <strong>amo</strong> lo que hago! mira mis <a href="#portfolio">proyectos</a>`,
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
      me titulé de <strong>ingeniería civil informática</strong> en la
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
        role: "ayudante de investigación",
        paragraphs: [
          "investigo modelos basados en actividades y simulación de transporte",
          "también diseño e implemento el motor principal que simula los viajes de la ciudad de concepción",
        ],
      },
      {
        company: "city lab biobío",
        start: "07/2025",
        end: "06/2026",
        role: "desarrollo fullstack, ciencia de datos",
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
          "construí la lógica de simulación y las interfaces con nova ui, junto con el backend, que usaba node.js y mongodb",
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
      fires: {
        name: "visor incendios forestales 2026",
        text: "un mapa público lanzado durante los incendios forestales de enero de 2026 en el biobío: focos activos, las personas y viviendas a su alrededor, albergues y atascos, en un solo lugar",
      },
      metropolitan: {
        name: "metropolitanscope",
        text: "una mesa digital para explorar más de 1.500 indicadores del gran concepción en torno a un mismo mapa, de city lab biobío. trabajé fullstack en su primera versión, y en los visuales y el editor de mapas de la nueva",
      },
      telescope: {
        name: "atacamascope",
        text: "un simulador de telescopio y videojuego para colegios, de ffstudios. lideré la programación: la simulación del cielo, las interfaces y el backend",
      },
      site: {
        name: "cetaceo.dev",
        text: "es este portafolio web. los dibujos se redibujan ocho veces por segundo para verse animados, y me interesaba mantener un estilo minimalista. el sitio tiene versiones en inglés y español",
      },
    },
  },
  ciudadPortuaria: {
    back: "volver",
    title: "ciudad portuaria_",
    meta: "mandante: empresa portuaria talcahuano-san vicente, lanzada en 2025",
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
        "modelé versiones de los datos por usuario, proyecto y escenario en postgresql/postgis. la geometría de la ciudad se almacena una vez y solo se guardan los cambios",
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
      text: "puertos de talcahuano y city lab biobío la presentaron en mayo de 2025, junto a autoridades regionales y locales y dirigentes vecinales.",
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
  projectPages: {
    back: "volver",
    seenIn: "visto en",
    fires: {
      title: "visor incendios forestales 2026_",
      meta: "proyecto propio de city lab biobío, 2026",
      intro:
        "un mapa público para seguir los incendios forestales de enero de 2026 en la región del biobío, y ver a quiénes y qué tenían cerca.",
      link: "abrir el visor",
      photo: "el visor de city lab biobío, con el gran concepción en el mapa",
      sections: [
        {
          title: "la emergencia",
          text: "en enero de 2026, los incendios forestales quemaron más de 31 mil hectáreas solo en la región del biobío. junto a las cifras oficiales, quienes tomaban decisiones también necesitaban saber quiénes vivían cerca de cada foco, qué servicios había alrededor y qué calles estaban congestionadas.",
        },
        {
          title: "el visor",
          text: "city lab biobío lo lanzó junto a deep-hub e imagine-it en plena emergencia, abierto a todo el mundo. reúne datos oficiales y abiertos en un solo mapa:",
          items: [
            "focos activos detectados por los satélites de la nasa, actualizados cada 2 horas, con el área de 1 km alrededor de cada uno",
            "las personas y viviendas de cada manzana, según el censo 2024",
            "albergues, centros de acopio, entrega de alimentación, colegios y centros de salud",
            "atascos en tiempo real, desde waze",
          ],
        },
        {
          title: "qué hice",
          text: "trabajé en city lab en desarrollo fullstack y ciencia de datos, en plataformas como esta y en los datos que hay detrás:",
          items: [
            "construí servicios que leen apis externas periódicamente, como waze y una satelital, y pipelines que limpian, deduplican y guardan lo que llega",
            "optimicé las apis con filtros espaciales, índices por tiempo y compresión",
            "desplegué las plataformas en aws",
          ],
        },
      ],
      seenInItems: [
        { source: "city lab biobío", text: "el lanzamiento, en enero de 2026" },
        { source: "diario concepción", text: "la noticia sobre el visor" },
        { source: "mediabanco", text: "exhibido en la universidad de concepción entre las siete herramientas de city lab, en junio de 2026" },
      ],
    },
    metropolitan: {
      title: "metropolitanscope_",
      meta: "proyecto propio de city lab biobío, 2026",
      intro:
        "una mesa digital para explorar más de 1.500 indicadores del gran concepción, con todos en torno al mismo mapa.",
      link: "",
      photo: "la mesa en la universidad de concepción, junio de 2026, foto de city lab biobío",
      sections: [
        {
          title: "la idea",
          text: "en las decisiones sobre una ciudad participan universidades, autoridades y vecinos, y cada quien llega con información distinta. metropolitanscope los sienta en torno a los mismos datos, para que un tema complejo se pueda conversar.",
        },
        {
          title: "de un barrio a una metrópolis",
          text: "es la segunda iteración de cityscope, la mesa interactiva creada por el grupo city science del mit media lab.",
          items: [
            "cityscope simula un barrio, y aquí se usó para la costanera de concepción",
            "metropolitanscope abarca cinco comunas, para ver cómo un cambio en una afecta a las demás",
          ],
        },
        {
          title: "qué hice: la primera versión",
          text: "tenía una maqueta 3d del territorio sobre la pantalla, y alrededor de 45 indicadores.",
          items: [
            "desarrollé el backend con django y postgresql: la base de datos guarda los metadatos de cada capa, que apuntan a un archivo parquet con sus datos",
            "construí el mapa con react y deck.gl, con algunas animaciones",
            "construí el control en vue 3: una aplicación web para smartphones que cambia las propiedades de los indicadores",
            "los conecté con websockets, para que un cambio en el teléfono se vea en la mesa",
          ],
        },
        {
          title: "qué hice: la nueva versión",
          text: "esa versión se descartó y la mesa se rehízo, sin la maqueta. ahí trabajé sobre todo en los visuales del mapa, todos hechos con deck.gl:",
          items: [
            "creé las visualizaciones de los indicadores, algunas de ellas animadas",
            "trabajé en un modo editor donde los geógrafos suben sus propios datasets y eligen cómo mostrarlos: hexágonos, polígonos, puntos, círculos, líneas, arcos y más",
            "cada tipo de visualización tiene sus propias animaciones para elegir",
          ],
        },
      ],
      seenInItems: [
        { source: "etmday, 2025", text: "presentada en el evento de emprendimiento, en santiago" },
        { source: "tour de la innovación, 2025", text: "una demo en vivo para empresas y organismos públicos de la región" },
        { source: "faro udd", text: "un informe sobre cityscope y metropolitanscope" },
        { source: "mediabanco", text: "exhibida en la universidad de concepción, en junio de 2026" },
        { source: "city lab biobío", text: "todas las plataformas del laboratorio" },
      ],
    },
    telescope: {
      title: "atacamascope_",
      meta: "mandante: atacamascope, lanzado en 2024",
      intro:
        "un simulador de telescopio y videojuego para colegios, hecho en ffstudios para atacamascope, una startup chilena que permite a estudiantes controlar telescopios reales en el desierto de atacama.",
      link: "ver en boly",
      photo: "el simulador apuntando a la cruz del sur, imagen de ffstudios",
      sections: [
        {
          title: "el problema",
          text: "los telescopios de atacamascope se pueden controlar desde cualquier parte, pero de noche, cuando funcionan, los estudiantes duermen. los colegios también necesitaban una forma fácil de empezar antes de pagar por los reales. el simulador resuelve ambas cosas: funciona a cualquier hora del día y enseña a usar un telescopio paso a paso, como un tutorial.",
        },
        {
          title: "el simulador",
          text: "muestra el cielo tal como se ve desde cualquier lugar y en cualquier momento:",
          items: [
            "elige en qué parte de la tierra estás, la fecha, la hora y la zona horaria, o haz que el tiempo avance más rápido",
            "escribe la ascensión recta y la declinación de un objeto y el telescopio se mueve hasta él, salvo que esté bajo el horizonte",
            "completa desafíos, como encontrar todas las estrellas de la cruz del sur, con la ayuda de un personaje llamado atacamito",
          ],
        },
        {
          title: "qué hice",
          text: "fui lead programmer en ffstudios:",
          items: [
            "programé la simulación en unity, con los sistemas de coordenadas y transformaciones que mantienen el cielo sincronizado con los datos astronómicos",
            "construí las interfaces con nova ui, que se parece más a usar html y css dentro de unity",
            "desarrollé el backend con node.js, express, typescript y mongodb",
          ],
        },
      ],
      seenInItems: [
        { source: "boly", text: "el juego, para ciencias naturales de 3° básico" },
        { source: "diario financiero", text: "la historia de la startup, sus telescopios y su simulador" },
        { source: "global startups", text: "una entrevista a su fundadora (en inglés)" },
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
    optional: "opcional",
    sending: "enviando...",
    sent: "¡mensaje enviado, gracias! te responderé a tu correo",
    invalid: "falta algo o hay un error, revisa los campos",
    tooMany: "demasiados mensajes seguidos, espera un minuto e inténtalo de nuevo",
    failed: "no se pudo enviar, inténtalo de nuevo en un rato",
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
