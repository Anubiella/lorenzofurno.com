// All the copy of the site lives here: edit this file to change the content.

export const site = {
  name: 'Lorenzo Furno',
  role: 'Web Developer',
  url: 'https://lorenzofurno.com',
  description:
    'Lorenzo Furno, web developer: from the interface down to the database with Vue, Nuxt, Astro and PostgreSQL, and people at the centre of every project.',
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
  ],
  offscreen: {
    title: 'Off-screen',
    text: 'I’m drawn to people in every form they take, from art to psychology. It’s the same curiosity that shapes my work: good software begins with understanding who it’s for.',
  },
};

export const process = {
  title: 'From a wish to launch day.',
  intro: 'The same four steps, from the first conversation to long after the site goes live.',
  steps: [
    {
      title: 'Welcome',
      text: 'It starts with a conversation. You describe what you have in mind in your own words, without having to learn mine first.',
    },
    {
      title: 'Listen',
      text: 'I ask questions until the wish is clear, then sketch it in Figma so you can see it before any code exists.',
    },
    {
      title: 'Build',
      text: 'I build it from the surface down: the interface you touch first, then what holds it up underneath.',
    },
    {
      title: 'Accompany',
      text: 'Launch is a date, not the end. Changes, fixes and the next idea come back to me.',
    },
  ],
};

// Icons are simple-icons keys (CC0 brand marks), inlined at build time.
// No icon: the brand is not in Simple Icons (Adobe) or the item is not a brand.
type Item = { label: string; icon?: string };

export const stack: {
  title: string;
  intro: string;
  strata: { depth: string; name: string; kind: string; text: string; items: Item[] }[];
} = {
  title: 'The descent.',
  intro:
    'Every layer below was reached the same way: a project needed it, so I went and learned it. This is how deep it goes, for now.',
  strata: [
    {
      depth: '+1',
      name: 'Before the code',
      kind: 'Design',
      text: 'Where ideas get their shape. Interfaces get sketched and prototyped long before a single line is written.',
      items: [{ label: 'Figma', icon: 'siFigma' }, { label: 'Adobe Creative Cloud' }],
    },
    {
      depth: '0',
      name: 'The surface',
      kind: 'Foundations',
      text: 'Where it all began. Semantic markup, layouts that hold up on every screen, and JavaScript without a safety net.',
      items: [
        { label: 'HTML', icon: 'siHtml5' },
        { label: 'CSS', icon: 'siCss' },
        { label: 'Vanilla JavaScript', icon: 'siJavascript' },
      ],
    },
    {
      depth: '−1',
      name: 'Frameworks',
      kind: 'Structure',
      text: 'From fast content sites to full applications, built with components and clear conventions.',
      items: [
        { label: 'Vue', icon: 'siVuedotjs' },
        { label: 'Nuxt', icon: 'siNuxt' },
        { label: 'Astro', icon: 'siAstro' },
      ],
    },
    {
      depth: '−2',
      name: 'Back end & data',
      kind: 'Persistence',
      text: 'Where the data lives. I design the schemas and write the queries that feed the interface above.',
      items: [{ label: 'SQL' }, { label: 'PostgreSQL', icon: 'siPostgresql' }, { label: 'APIs' }],
    },
    {
      depth: '−∞',
      name: 'Wherever it’s needed',
      kind: 'Uncharted',
      text: 'I don’t claim to master every layer, but I know how to reach them. Curiosity gets me asking the right questions, and AI as a working partner helps me find the answers.',
      items: [{ label: 'AI-assisted development' }],
    },
  ],
};

export const faq = {
  title: 'Questions, answered.',
  items: [
    {
      q: 'Do you only build the front end?',
      a: 'No. I started there, and today I also design the database, write the SQL and build the APIs behind the interface.',
    },
    {
      q: 'Do you design in Figma too?',
      a: 'Yes. Pages get sketched and shared in Figma first, so you can see the site and change your mind before any code is written.',
    },
    {
      q: 'Where does AI fit in your work?',
      a: 'It’s a working partner, mostly in the layers I don’t master yet. With it, very little stays out of reach.',
    },
    {
      q: 'What happens after the site goes live?',
      a: 'I stay. Changes, fixes and the next idea come back to me, for as long as the site keeps working for you.',
    },
    {
      q: 'I only have a vague idea. Is that enough?',
      a: 'Yes. A wish without a shape is a fine place to start: finding its shape is part of the work.',
    },
  ],
};

export const contact = {
  title: 'Let’s talk.',
  text: 'Have something in mind, even just a wish without a shape yet? Write to me. I’ll listen first.',
};
