import type { ExperienceItem, LiquidDragItem, ProjectItem, SocialLink, TimelineItem } from '@/types/portfolio';

export const OWNER = {
  name: 'Sandesh Ghimire',
  role: 'Web Developer',
  subtitle: 'Web Developer  |  Interactive Browser Experiences',
  location: 'Nepal',
  languages: ['English', 'Nepali'] as const,
  heroHeadline: 'Sandesh Ghimire',
  heroTagline: 'I build web apps and interactive things that run in the browser.',
  demoImage: '/images/user-demo.svg',
  demoImageAlt: 'Sandesh Ghimire demo portrait',
  aboutLead: 'Web developer who likes interfaces that react to the person using them.',
  introductionParagraphs: [
    "I'm Sandesh Ghimire, a web developer from Nepal who likes building interfaces that react to the person using them.",
    'I build web applications, from Next.js and TypeScript sites to interactive browser apps. My recent work includes hand-gesture controls with MediaPipe, physics study tools, and ideas for AI agents.',
    'I enjoy learning by building, experimenting with WebGL shaders and motion, and turning technical ideas into responsive experiences.',
  ],
  studies: '[Add your college, course and years]',
  email: 'sandeshghimire4004@gmail.com',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Email',
    value: OWNER.email,
    href: `mailto:${OWNER.email}`,
    external: false,
  },
  {
    label: 'Facebook',
    value: 'Sandesh Ghimire',
    href: 'https://www.facebook.com/share/1MyksbyGAK/',
    external: true,
  },
  {
    label: 'Instagram',
    value: '@sandesh_ghimire01',
    href: 'https://instagram.com/sandesh_ghimire01',
    external: true,
  },
  {
    label: 'TikTok',
    value: '@sandesh_ghimire01',
    href: 'https://tiktok.com/@sandesh_ghimire01',
    external: true,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    title: 'Portfolio website for a client',
    description: 'Building a Next.js and TypeScript portfolio with a dark theme and custom SVG artwork.',
  },
  {
    title: 'Personal builds',
    description: 'A gesture-controlled web app, physics study tools and an AI assistant concept.',
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'client-portfolio',
    category: 'professional',
    title: 'Portfolio website for a client',
    subtitle: 'Next.js & TypeScript',
    period: 'Present',
    bullets: [
      'Building a Next.js and TypeScript portfolio with a dark theme and custom SVG artwork.',
      'Designing responsive layouts, interactive WebGL surfaces, and accessible navigation.',
    ],
  },
  {
    id: 'personal-builds',
    category: 'professional',
    title: 'Personal interactive builds',
    subtitle: 'Learning & Development',
    period: 'Present',
    bullets: [
      'Built Naruto Hands — a browser app that reads hand gestures with MediaPipe and adds video effects.',
      'Created Physics Tools (searchable definitions reference and derivation tracker) and the Aero-X desktop AI assistant concept.',
    ],
  },
  {
    id: 'studies',
    category: 'academic',
    title: 'Academic Studies',
    subtitle: OWNER.studies,
    period: 'Present',
    bullets: [
      'Focusing on software engineering fundamentals, modern web architecture, and interactive computer graphics.',
    ],
  },
];

export const TECHNICAL_SKILLS: string[] = [
  'Next.js',
  'React',
  'TypeScript',
  'HTML and CSS',
  'MediaPipe',
  'AI agent concepts',
];

export const DEVELOPMENT_TOOLS: string[] = [
  'VS Code',
  'Git & GitHub',
  'WebGL2 & GLSL',
  'Figma & SVG',
  'Node.js & pnpm',
  'Chrome DevTools',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'midnight-bloom',
    title: 'Midnight Bloom',
    description: 'A dark portfolio site for a web developer, built with Next.js and TypeScript.',
    background: '#2a1f4a',
    textColor: '#f4f1ff',
    symbol: '✿',
    tags: ['Next.js', 'TypeScript', 'SVG'],
  },
  {
    slug: 'naruto-hands',
    title: 'Naruto Hands',
    description: 'A browser app that reads hand gestures with MediaPipe and adds video effects.',
    background: '#4a2412',
    textColor: '#f4f1ff',
    symbol: '✋',
    tags: ['MediaPipe', 'WebRTC', 'Canvas'],
  },
  {
    slug: 'physics-tools',
    title: 'Physics Tools',
    description: 'A searchable definitions reference and a derivation progress tracker.',
    background: '#0f3540',
    textColor: '#f4f1ff',
    symbol: '⚛',
    tags: ['React', 'Search', 'Study App'],
  },
  {
    slug: 'aero-x',
    title: 'Aero-X',
    description: 'A concept for a desktop AI assistant that automates digital tasks.',
    background: '#14284a',
    textColor: '#f4f1ff',
    symbol: '◈',
    tags: ['AI Agents', 'Automation', 'UI Concept'],
  },
];

export function createProjectCover(symbol: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect x="150" y="60" width="600" height="480" rx="48" fill="#ffffff" fill-opacity=".12" stroke="#ffffff" stroke-opacity=".5" stroke-width="3"/><text x="450" y="390" font-size="260" text-anchor="middle" fill="#fff">${symbol}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const LIQUID_PROJECT_ITEMS: LiquidDragItem[] = PROJECTS.map((project) => ({
  title: project.title,
  background: project.background,
  color: project.textColor,
  image: createProjectCover(project.symbol),
  alt: `${project.title} cover`,
  imageScale: project.imageScale,
}));
