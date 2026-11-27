// All the copy of the site lives here: edit this file to change the content.

export const site = {
  name: 'Lorenzo Furno',
  role: 'Web Developer',
  url: 'https://lorenzofurno.com',
  description:
    'Lorenzo Furno — web developer. Front-end by origin, curious by nature: from interfaces down to servers and databases, with people at the centre.',
  email: 'rathvelcar@libero.it',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Anubiella', handle: '@Anubiella' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lorenzo-furno', handle: 'in/lorenzo-furno' },
  ],
};

export const hero = {
  eyebrow: 'Lorenzo Furno — Web Developer',
  lines: ['I started at the', 'surface.', 'Then curiosity', 'took me deeper.'],
  intro:
    'Front-end developer by origin, problem-solver by habit. I build for the web from the interface down — through frameworks, servers and databases — wherever a project needs me to go.',
};

export const about = {
  title: 'People before clients.',
  paragraphs: [
    'I put curiosity and care at the centre of what I do — and I offer them to the person first, the client second. Every project begins with someone’s wish, often before it has a shape. That’s where my work starts: making room for it, listening closely, and turning it into something real.',
    'And it doesn’t end at launch. I stay alongside the people I work with long after the site goes live, because a product is only finished when it keeps working for them.',
  ],
  principles: [
    {
      title: 'Welcome',
      text: 'Every conversation starts open. No walls of jargon, no judgement — just the space to say what you have in mind.',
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
    text: 'I’m drawn to people in every form they take — art, psychology, the stories behind how we think and feel. It’s the same curiosity that shapes my work: good software begins with understanding who it’s for.',
  },
};

export const stack = {
  title: 'The descent.',
  intro:
    'Every layer below was reached the same way: a project needed it, so I went and learned it. This is how deep it goes — so far.',
  strata: [
    {
      depth: '+1',
      name: 'Before the code',
      kind: 'Design',
      text: 'Where ideas get their shape. Interfaces sketched, prototyped and discussed before a single line is written.',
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
      text: 'Components, conventions and rendering strategies — from fast content sites to full applications.',
      items: ['Vue', 'Nuxt', 'Astro'],
    },
    {
      depth: '−2',
      name: 'Back end & data',
      kind: 'Persistence',
      text: 'Where the data lives. Designing schemas, writing queries and wiring them up to the interface above.',
      items: ['SQL', 'PostgreSQL', 'APIs'],
    },
    {
      depth: '−∞',
      name: 'Wherever it’s needed',
      kind: 'Uncharted',
      text: 'I don’t claim to master every layer. I do know how to reach them: with curiosity, the right questions and AI as a working partner, very little stays out of reach.',
      items: ['AI-assisted development'],
    },
  ],
};

export const contact = {
  title: 'Let’s talk.',
  text: 'Have something in mind — even just a wish without a shape yet? Write to me. I’ll listen first.',
};
