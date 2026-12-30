// english is the reference dictionary: every other language must have the same shape.
// values rendered with set:html may contain markup, the rest are plain text.
const en = {
  langLabel: "en",
  nav: {
    home: "home",
    about: "about",
    experience: "experience",
    skills: "skills",
    portfolio: "portfolio",
    contact: "contact",
  },
  home: {
    title: "hi! <i>nicolas</i> here<br />a software engineer_",
    intro: `
      i design, develop and deploy <strong>web apps</strong><br />
      tailor <strong>data analytics</strong> dashboards for <i>anyone</i><br />
      create interactive <strong>map data</strong> visualizations<br />
      <br />
      and i <strong>love</strong> what i do!<br />
      check my <a href="#portfolio">projects</a>`,
    cta: "hire me",
    // files live in public/
    cv: { file: "/cv-nicolas-en.pdf", label: "view my resume" },
  },
  about: {
    title: "about me_",
    body: `
      i am a <i>young developer</i> who loves coding, learning and using multiple
      languages and technologies to bring ideas to life<br />
      <br />
      i am a <strong>software engineer</strong> primarily focused on building robust,
      efficient and scalable solutions from the ground up, whether i'm doing data
      visualizations, interfaces, backend logic or queries<br />
      <br />
      i graduated with a degree equivalent to a
      <strong>bachelor of science in computer science</strong> from
      <a href="https://www.udec.cl/"><i>universidad de concepción</i></a><br />
      <br />
      ultimately, i am located in
      <a href="https://maps.app.goo.gl/qKxCXS9BqTpve8KaA"><i>concepción, chile</i></a>`,
  },
  experience: {
    title: "experience_",
    current: "current",
    // draft line: "i extracted insights and developed several kpi"
    entries: [
      {
        company: "universidad de concepción",
        start: "10/2026",
        end: null as string | null, // null = current job
        role: "research assistant",
        paragraphs: [
          "i helped to the research of activity-based models and transport simulation",
          "i also implemented the core simulation engine for the simulation of the trips of the city of concepción",
          // draft: "i also developed both frontend and backend of interactive platforms using react, vue, django, and postgresql"
        ],
      },
      {
        company: "city lab biobío",
        start: "07/2025",
        end: "06/2026",
        role: "data scientist",
        paragraphs: [
          "i performed analysis and processing of georeferenced data for specific urban/territorial studies using python and geopandas",
          "i also developed both frontend and backend of interactive platforms using react, vue, django, and postgresql",
        ],
      },
      {
        company: "city lab biobío (via genesys global)",
        start: "08/2024",
        end: "05/2025",
        role: "backend developer",
        paragraphs: [
          "i developed the backend of a geographic data visualization platform for the talcahuano san vicente port authority to model projects and their impacts",
          "i designed the architecture, database, and apis, and created data science indicators using docker, python, django and postgresql",
        ],
      },
      {
        company: "ffstudios",
        start: "10/2023",
        end: "08/2024",
        role: "lead programmer",
        paragraphs: [
          "i developed a telescope simulator in unity that uses advanced coordinate systems and transformations to synchronize the night sky with the data",
          "i built the simulation logic and interfaces with unity's ui system, alongside the backend which used node.js and mongodb",
        ],
      },
    ],
  },
  skills: {
    title: "skills_",
    languages: "languages",
    frameworks: "frameworks",
    libraries: "libraries",
    tools: "tools",
  },
  portfolio: {
    title: "portfolio_",
    more: "see more_",
    // images, tech and links are in Portfolio.astro
    projects: {
      port: {
        name: "ciudad portuaria",
        text: "a platform that simulates how urban projects would affect talcahuano and its ports. i designed the backend architecture, database and apis, and created its data science indicators. it runs on-site, so there's no public demo.",
      },
      mobility: {
        name: "real-time city data",
        text: "services that collect live transport, traffic and satellite data, plus interactive platforms to explore data in real time, presented in live demos",
      },
      telescope: {
        name: "telescope simulator",
        text: "a simulator that synchronizes the night sky with astronomical data. i led the programming: simulation logic, interfaces and the backend",
      },
      site: {
        name: "cetaceo.dev",
        text: "this very site! its doodles are redrawn eight times per second to look alive, in english and spanish",
      },
    },
  },
  ciudadPortuaria: {
    back: "go back",
    title: "ciudad portuaria_",
    intro:
      "a platform that simulates how urban projects would affect the city of talcahuano, chile, and its two ports, before they are built.",
    problem: {
      title: "the problem",
      text: "in talcahuano, what happens in the ports directly affects the city, and the other way around. planning how they live together, from connectivity to the urban surroundings, means coordinating the port, public agencies and neighbors, and that's hard when nobody can see the impact of each project yet. the port needed a tool to show it with data and open a space for dialogue with the community.",
    },
    proposal: {
      title: "the proposal",
      text: "ciudad portuaria: a platform to see the projects on a map and test their impact before building them.",
      items: [
        "projects that can be georeferenced appear on the map, and each one can be turned on or off individually",
        "the indicators are designed so that projects affect them: one that adds bus stops, for example, changes the distance to bus stops",
        "results are shown mainly as a hexagonal grid, with the % of improvement in each cell",
        "charts sum up the selected study area: a new bus stop barely shows across the whole city, but in its neighborhood it can be a big change",
      ],
    },
    work: {
      title: "what i did",
      items: [
        "designed the architecture, the data model and the rest apis so that each endpoint returns data already filtered by user, project and scenario, ready for the react frontend to show",
        "built the services with docker: a gateway creates one compute container per indicator, each works on its own and reports its result to the backend",
        "modeled data versions by user, project and scenario in postgresql/postgis. the city's geometry is stored without duplicates, and only its changes are saved",
        "implemented user accounts, jwt authentication, roles, password hashing and data validation",
      ],
    },
    sketch: {
      title: "how it works",
      text: "the frontend asks for an indicator, the gateway starts a container just for it, and the result goes back to the backend when it's ready.",
      frontend: "map\n(react + deck.gl)",
      backend: "backend\n(django)",
      gateway: "gateway\n(docker client)",
      database: "postgresql\n(postgis)",
      containers: "one container per indicator",
      results: "resulting\nindicator",
    },
    indicators: {
      title: "what it measures",
      items: [
        "distance to bus stops, land use diversity, public space quality, travel times, route speed, traffic jam delays and traffic jam length",
      ],
    },
    launch: {
      title: "the launch",
      text: "the port and city lab presented it in may 2025, together with regional and local authorities and neighborhood leaders.",
    },
    photos: {
      interface: "the platform, image by city lab biobío",
      team: "photo: corporación ciudades",
    },
    // links are in CiudadPortuaria.astro, in the same order
    seenIn: {
      title: "seen in",
      items: [
        { source: "puertos de talcahuano, 2025 annual report", text: "listed among the milestones of the year (page 12, in spanish)" },
        { source: "city lab biobío", text: "the project's page (in spanish)" },
        { source: "cities in transition summit, 2025", text: "presented to more than 250 people at the yearly meeting of mit's city labs (in spanish)" },
        { source: "portalportuario", text: "the launch, in may 2025 (in spanish)" },
        { source: "mit media lab", text: "the workshop with the community that started it" },
      ],
    },
  },
  contact: {
    title: "contact_",
    firstName: "first name",
    lastName: "last name",
    email: "email",
    phone: "phone",
    message: "type your message here",
    submit: "submit",
  },
  construction: "under construction",
  lost: {
    before: "i better go",
    link: "home",
    fish: "fish doodle",
    shark: "shark doodle",
  },
  notFound: { before: "page not found,", link: "go home" },
};

export type Dictionary = typeof en;
export default en;
