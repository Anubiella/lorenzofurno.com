// All the copy of the site lives here: edit this file to change the content.

export const site = {
  name: 'Lorenzo Furno',
  role: 'Web Developer',
  url: 'https://lorenzofurno.com',
  description:
    'Lorenzo Furno, web developer. Front-end by origin, curious by nature, with people at the centre of every project.',
  email: 'rathvelcar@libero.it',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Anubiella', handle: '@Anubiella' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lorenzo-furno', handle: 'in/lorenzo-furno' },
  ],
};

export const hero = {
  eyebrow: 'Lorenzo Furno · Web Developer',
  lines: ['I started at the', 'surface.', 'Then curiosity', 'took me deeper.'],
  intro:
    'Front-end developer by origin, problem-solver by habit. I\u00a0build for the web from the interface down to the database, and wherever a project needs me in between.',
};

export const about = {
  title: 'People before clients.',
  paragraphs: [
    'I put curiosity and care at the centre of what I do, and I offer them to the person first, the client second. Every project begins with someone’s wish, often before it has a shape. That’s where my work starts: listening until the wish becomes clear, then turning it into something real.',
    'And it doesn’t end at launch. I stay alongside the people I work with long after the site goes live, because a product is only finished when it keeps working for them.',
  ],
  principles: [
    {
      title: 'Welcome',
      text: 'Every conversation starts open. You can say what you have in mind in your own words, without having to learn mine first.',
    },
    {
      title: 'Listen',
      text: 'Wishes before specifications. Understanding what someone really needs is the most important technical step there is.',
    },
    {
      title: 'Accompany',
      text: 'From the first sketch to launch day, and well beyond it. Nobody gets left alone with their product.',
    },
  ],
  offscreen: {
    title: 'Off-screen',
    text: 'I’m drawn to people in every form they take, from art to psychology. It’s the same curiosity that shapes my work: good software begins with understanding who it’s for.',
  },
};

export const stack = {
  title: 'The descent.',
  intro:
    'Every layer below was reached the same way: a project needed it, so I went and learned it. This is how deep it goes, for now.',
  strata: [
    {
      depth: '+1',
      name: 'Before the code',
      kind: 'Design',
      text: 'Where ideas get their shape. Interfaces get sketched and prototyped long before a single line is written.',
      items: ['Figma', 'Adobe Creative Cloud'],
    },
    {
      depth: '0',
      name: 'The surface',
      kind: 'Foundations',
      text: 'Where it all began. Semantic markup, layouts that hold up on every screen, and JavaScript without a safety net.',
      items: ['HTML', 'CSS', 'Vanilla JavaScript'],
    },
    {
      depth: '−1',
      name: 'Frameworks',
      kind: 'Structure',
      text: 'From fast content sites to full applications, built with components and clear conventions.',
      items: ['Vue', 'Nuxt', 'Astro'],
    },
    {
      depth: '−2',
      name: 'Back end & data',
      kind: 'Persistence',
      text: 'Where the data lives. I design the schemas and write the queries that feed the interface above.',
      items: ['SQL', 'PostgreSQL', 'APIs'],
    },
    {
      depth: '−∞',
      name: 'Wherever it’s needed',
      kind: 'Uncharted',
      text: 'I don’t claim to master every layer, but I know how to reach them. Curiosity gets me asking the right questions, and AI as a working partner helps me find the answers.',
      items: ['AI-assisted development'],
    },
  ],
};

export const contact = {
  title: 'Let’s talk.',
  text: 'Have something in mind, even just a wish without a shape yet? Write to me. I’ll listen first.',
};
