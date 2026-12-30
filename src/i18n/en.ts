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
  portfolio: { title: "portfolio_" },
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
