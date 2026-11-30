// All copy lives here. Anything in [square brackets] is a placeholder for you to fill in.
// A link that still contains "[" renders as plain text instead of a dead link.

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  points: string[];
}

export interface Project {
  id: string;
  name: string;
  blurb: string;
  stack: string[];
  live: string;
  repo: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const profile = {
  name: 'Gautam',
  title: 'Software Engineer',
  location: 'Hyderabad IN',
  timeZone: 'Asia/Kolkata',
  coordinates: '17.385° N, 78.487° E',
  lead: 'Full-stack engineer who likes the whole stack — from React interfaces to Rust services and the distributed systems in between.',
  facts: [
    { label: 'Focus', value: 'Full-stack, systems' },
    { label: 'Languages', value: 'Rust, TypeScript, C++' },
    { label: 'Experience', value: '~3 years' },
  ],
  // TODO: replace with your real address and links.
  email: 'your@email.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/gjha133' },
    { label: 'LinkedIn', href: '[https://www.linkedin.com/in/your-handle]' },
    { label: 'Résumé', href: '/resume.pdf' },
  ],
} as const;

export const marquee = [
  'Rust',
  'TypeScript',
  'JavaScript',
  'React',
  'C++',
  'System design',
  'Distributed systems',
  'LLD',
] as const;

// Newest first. Add more objects to add more rows.
export const experience: ExperienceItem[] = [
  {
    id: 'current',
    role: 'Software Engineer',
    company: 'Cosm',
    period: '[2023] — Now',
    location: 'Remote · Hyderabad',
    summary:
      'Full-stack engineer shipping web, mobile and on-site products from a shared TypeScript monorepo.',
    points: [
      '[What you built or owned — one line, ideally with a result]',
      '[A second highlight: performance, reliability or scale]',
      '[Something you led, mentored or improved for the team]',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'one',
    name: '[Project one]',
    blurb: '[One sentence: what it does and who it is for.]',
    stack: ['Rust', '[add]'],
    live: '[https://your-live-link]',
    repo: '[https://github.com/gjha133/repo]',
  },
  {
    id: 'two',
    name: '[Project two]',
    blurb: '[One sentence: what it does and who it is for.]',
    stack: ['React', 'TypeScript', '[add]'],
    live: '[https://your-live-link]',
    repo: '[https://github.com/gjha133/repo]',
  },
];

export const skills: SkillGroup[] = [
  { id: 'languages', title: 'Languages', items: ['Rust', 'TypeScript', 'JavaScript', 'C++'] },
  { id: 'frontend', title: 'Frontend', items: ['React', 'Tailwind CSS', 'GSAP', '[add]'] },
  {
    id: 'systems',
    title: 'Systems',
    items: ['System design', 'Distributed systems', 'Low-level design', '[add]'],
  },
];

export const isRealLink = (href: string) => !href.includes('[');
