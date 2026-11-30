// All copy lives here. Anything in [square brackets] is a placeholder for you to fill in.

export type ArtKey = 'gst' | 'scanner' | 'kiosk' | 'membership' | 'web';
export type IconKey = 'interfaces' | 'services' | 'systems' | 'shipping';

export interface Project {
  id: string;
  title: string;
  tag: string;
  summary: string;
  role: string;
  stack: string;
  outcome: string;
  art: ArtKey;
}

export interface ApproachPanel {
  id: string;
  title: string;
  body: string;
  icon: IconKey;
}

export const profile = {
  name: 'Gautam',
  title: 'Software Engineer, Full-stack',
  location: 'Hyderabad IN',
  timeZone: 'Asia/Kolkata',
  coordinates: '17.385° N, 78.487° E',
  employer: 'Venue Services Tech, Cosm',
  stack: 'TypeScript, Rust, C++',
  mode: 'Front to back, end to end',
  lead: 'I build software for places people actually walk into — ticket scanners, kiosks, staff tools, and the site that sells the seat.',
  // TODO: replace with your real address and links.
  email: 'your@email.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Résumé', href: '/resume.pdf' },
  ],
} as const;

export const skills = [
  'Full-stack',
  'TypeScript',
  'Rust',
  'C++',
  'Venue systems',
  'Monorepos',
] as const;

export const projects: Project[] = [
  {
    id: 'gst',
    title: 'Guest Services Tool',
    tag: 'Internal tool',
    summary:
      'The console venue staff use to find a guest, sort out a booking and get them through the door.',
    role: 'Full-stack',
    stack: 'TypeScript, [add the rest]',
    outcome: '[A result you can stand behind]',
    art: 'gst',
  },
  {
    id: 'scanner',
    title: 'Scanner App',
    tag: 'Mobile · Entry',
    summary:
      'Ticket scanning at the gates — a fast read, a clear yes or no, and an answer for the edge cases that show up at doors-open.',
    role: 'Full-stack',
    stack: 'TypeScript, [add the rest]',
    outcome: '[A result you can stand behind]',
    art: 'scanner',
  },
  {
    id: 'kiosk',
    title: 'Kiosk',
    tag: 'On-site · Self-serve',
    summary:
      'Self-serve screens on the venue floor, for guests who would rather tap than queue.',
    role: 'Full-stack',
    stack: 'TypeScript, [add the rest]',
    outcome: '[A result you can stand behind]',
    art: 'kiosk',
  },
  {
    id: 'membership',
    title: 'Cosm Club Membership',
    tag: 'Platform',
    summary:
      'The membership platform, including the self-service pieces members use to manage their own plan.',
    role: 'Full-stack',
    stack: 'TypeScript, [add the rest]',
    outcome: '[A result you can stand behind]',
    art: 'membership',
  },
  {
    id: 'web',
    title: 'cosm.com',
    tag: 'Web',
    summary: 'The public site where people find a show and buy a seat under the dome.',
    role: 'Full-stack',
    stack: 'TypeScript, [add the rest]',
    outcome: '[A result you can stand behind]',
    art: 'web',
  },
];

export const approach: ApproachPanel[] = [
  {
    id: 'interfaces',
    title: 'Interfaces',
    body: 'Screens for staff mid-shift and guests mid-queue. Readable at a glance, usable with one hand.',
    icon: 'interfaces',
  },
  {
    id: 'services',
    title: 'Services',
    body: 'The APIs and data behind tickets, members and orders. Boring on purpose, so the night isn’t.',
    icon: 'services',
  },
  {
    id: 'systems',
    title: 'Systems',
    body: 'Rust and C++ for the parts that have to be fast, small, or close to the hardware.',
    icon: 'systems',
  },
  {
    id: 'shipping',
    title: 'Shipping',
    body: 'One monorepo, five products. Shared types, careful releases, no surprises at doors-open.',
    icon: 'shipping',
  },
];
