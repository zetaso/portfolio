// english is the reference dictionary: every other language must have the same shape.
// values rendered with set:html may contain markup, the rest are plain text.
type ProjectSection = { title: string; text: string; items?: string[] };

const en = {
  langLabel: "en",
  nav: {
    menu: "menu",
    home: "home",
    about: "about",
    experience: "experience",
    skills: "skills",
    portfolio: "portfolio",
    contact: "contact",
  },
  toTop: "go to top",
  home: {
    title: "hi! <i>nicolas</i> here<br />a software engineer_",
    intro: `
      i design, develop and deploy <strong>web apps</strong><br />
      tailor <strong>data analytics</strong> dashboards for <i>anyone</i><br />
      create interactive <strong>map data</strong> visualizations<br />
      <br />
      and i <strong>love</strong> what i do! check my <a href="#portfolio">projects</a>`,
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
      i graduated in <strong>computer engineering</strong>
      (ingeniería civil informática) from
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
          "i do research on activity-based models and transport simulation",
          "i also design and implement the core engine that simulates the trips of the city of concepción",
          // draft: "i also developed both frontend and backend of interactive platforms using react, vue, django, and postgresql"
        ],
      },
      {
        company: "city lab biobío",
        start: "07/2025",
        end: "06/2026",
        role: "full-stack developer, data scientist",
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
          "i built the simulation logic and interfaces with nova ui, alongside the backend which used node.js and mongodb",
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
      fires: {
        name: "visor incendios forestales 2026",
        text: "a public map released during the january 2026 forest fires in biobío: active fires, the people and homes around them, shelters and jammed roads, in one place",
      },
      metropolitan: {
        name: "metropolitanscope",
        text: "a digital table to explore more than 1,500 indicators of greater concepción around the same map, by city lab biobío. i worked full-stack on its first version, and on the visuals and the map editor of the remake",
      },
      telescope: {
        name: "atacamascope",
        text: "a telescope simulator and game for schools, by ffstudios. i led the programming: the simulation of the sky, the interfaces and the backend",
      },
      site: {
        name: "cetaceo.dev",
        text: "it's this web portfolio. the doodles are redrawn eight times per second to look animated, and i wanted to keep a minimalist style. the site has english and spanish versions",
      },
    },
  },
  ciudadPortuaria: {
    back: "go back",
    title: "ciudad portuaria_",
    meta: "client: empresa portuaria talcahuano-san vicente, launched in 2025",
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
        "modeled data versions by user, project and scenario in postgresql/postgis. the city's geometry is stored once, and only its changes are saved",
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
  // pages made with ProjectPage.astro: drawings, photos and links are there, and
  // `sections` and `seenIn` are in the same order
  projectPages: {
    back: "go back",
    seenIn: "seen in",
    fires: {
      title: "visor incendios forestales 2026_",
      meta: "city lab biobío's own project, 2026",
      intro:
        "a public map to follow the forest fires of january 2026 in the biobío region, chile, and to see who and what was close to them.",
      link: "open the viewer",
      photo: "the viewer by city lab biobío, with greater concepción on the map",
      sections: [
        {
          title: "the emergency",
          text: "in january 2026, forest fires burned more than 31 thousand hectares in the biobío region alone. next to the official figures, people making decisions also needed to know who lived near each fire, which services were around and which roads were jammed.",
        },
        {
          title: "the viewer",
          text: "city lab biobío released it with deep-hub and imagine-it while the emergency was still going on, open to everyone. it puts official and open data together on one map:",
          items: [
            "active fires detected by nasa's satellites, updated every 2 hours, with the area 1 km around each one",
            "the people and homes in each block, from the 2024 census",
            "shelters, collection centers, food distribution, schools and health centers",
            "traffic jams in real time, from waze",
          ],
        },
        {
          title: "what i did",
          text: "i was a full-stack developer and data scientist at city lab, where i worked on platforms like this one and on the data behind them:",
          items: [
            "built scheduled services that read external apis, like waze and a satellite one, and pipelines that clean, deduplicate and store what they get",
            "made the apis fast with spatial filters, indexes by time and compression",
            "deployed the platforms on aws",
          ],
        },
      ] as ProjectSection[],
      seenInItems: [
        { source: "city lab biobío", text: "the release, in january 2026 (in spanish)" },
        { source: "diario concepción", text: "the news about the viewer (in spanish)" },
        { source: "mediabanco", text: "shown at universidad de concepción among city lab's seven tools, in june 2026 (in spanish)" },
      ],
    },
    metropolitan: {
      title: "metropolitanscope_",
      meta: "city lab biobío's own project, 2026",
      intro:
        "a digital table to explore more than 1,500 indicators of greater concepción, chile, with everyone around the same map.",
      link: "",
      photo: "the table at universidad de concepción, june 2026, photo by city lab biobío",
      sections: [
        {
          title: "the idea",
          text: "decisions about a city involve universities, authorities and neighbors, and each one arrives with different information. metropolitanscope sits them around the same data, so that a complex subject can become a conversation.",
        },
        {
          title: "from a neighborhood to a metropolis",
          text: "it's the second iteration of cityscope, the interactive table created by the city science group of the mit media lab.",
          items: [
            "cityscope simulates one neighborhood, and here it was used for the costanera of concepción",
            "metropolitanscope covers five municipalities, to see how a change in one affects the others",
          ],
        },
        {
          title: "what i did: the first version",
          text: "it had a 3d model of the territory on top of the screen, and around 45 indicators.",
          items: [
            "developed the backend with django and postgresql: the database keeps the metadata of each layer, which points to a parquet file with its data",
            "built the map with react and deck.gl, with a few animations",
            "built the controller in vue 3: a web app for smartphones to change the properties of the indicators",
            "connected them with websockets, so that a change on the phone shows on the table",
          ],
        },
        {
          title: "what i did: the remake",
          text: "that version was later discarded and the table was remade, without the model. there i worked mostly on the visuals of the map, all made with deck.gl:",
          items: [
            "created the visualizations of the indicators, some of them animated",
            "worked on an editor mode where geographers upload their own datasets and choose how to show them: hexagons, polygons, points, circles, lines, arcs and more",
            "each type of visualization has its own animations to choose from",
          ],
        },
      ] as ProjectSection[],
      seenInItems: [
        { source: "etmday, 2025", text: "presented at the entrepreneurship event in santiago" },
        { source: "innovation tour, 2025", text: "a live demo for companies and public agencies of the region" },
        { source: "faro udd", text: "a report on cityscope and metropolitanscope (in spanish)" },
        { source: "mediabanco", text: "shown at universidad de concepción, in june 2026 (in spanish)" },
        { source: "city lab biobío", text: "all of the lab's platforms (in spanish)" },
      ],
    },
    telescope: {
      title: "atacamascope_",
      meta: "client: atacamascope, launched in 2024",
      intro:
        "a telescope simulator and game for schools, made at ffstudios for atacamascope, a chilean startup that lets students control real telescopes in the atacama desert.",
      link: "see it on boly",
      photo: "the simulator pointing at the southern cross, image by ffstudios",
      sections: [
        {
          title: "the problem",
          text: "atacamascope's telescopes can be controlled from anywhere, but at night, when they work, students are asleep. schools also needed an easy way to start before paying for the real ones. the simulator does both: it works at any time of the day, and it teaches how to use a telescope step by step, like a tutorial.",
        },
        {
          title: "the simulator",
          text: "it shows the sky as it looks from any place and at any moment:",
          items: [
            "choose where on earth you are, the date, the time and the time zone, or let time run faster",
            "type the right ascension and declination of an object and the telescope moves there, unless it's below the horizon",
            "complete challenges, like finding every star of the southern cross, with the help of a character called atacamito",
          ],
        },
        {
          title: "what i did",
          text: "i was the lead programmer at ffstudios:",
          items: [
            "programmed the simulation in unity, with the coordinate systems and transformations that keep the sky in sync with the astronomical data",
            "built the interfaces with nova ui, which works more like html and css inside unity",
            "developed the backend with node.js, express, typescript and mongodb",
          ],
        },
      ] as ProjectSection[],
      seenInItems: [
        { source: "boly", text: "the game, for 3rd grade natural sciences (in spanish)" },
        { source: "diario financiero", text: "the story of the startup, its telescopes and its simulator (in spanish)" },
        { source: "global startups", text: "an interview with its founder" },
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
    optional: "optional",
    sending: "sending...",
    sent: "message sent, thanks! i'll reply to your email",
    invalid: "something is missing or wrong, check the fields",
    tooMany: "too many messages in a row, wait a minute and try again",
    failed: "it couldn't be sent, try again in a while",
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
