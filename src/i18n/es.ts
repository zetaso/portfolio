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
    title: "¡hola! soy <i>nicolas</i><br />desarrollor de software_",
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
  portfolio: { title: "portafolio_" },
  contact: {
    title: "contacto_",
    firstName: "nombre",
    lastName: "apellido",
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
