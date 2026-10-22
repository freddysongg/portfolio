import type {
  ContactLink,
  ExperienceEntry,
  LogoKey,
  ProjectEntry,
} from '@/types/landing';
import { PERSONAL_INFO } from '@/utils/constants';

export const LANDING_NAME = 'Freddy Song';

export const LANDING_INTRO: string =
  'Machine learning engineer based out of Los Angeles, California.';

export const ABOUT_PARAGRAPHS: readonly string[] = [
  'I work across machine learning, software engineering, and research. My current projects and interests lie in quantitative trading and computational biology research.',
  'I’m currently pursuing a master’s in Computer Science at the University of Southern California.',
];

export const SECTION_HEADINGS = {
  work: 'Work',
  currently: 'currently',
  previously: 'previously',
  education: 'Education',
  projects: 'Projects',
  about: 'About',
} as const;

export const LOGO_SRC: Record<LogoKey, string> = {
  adobe: '/icons/adobe.png',
  guitarcenter: '/icons/guitarcenter.png',
  usc: '/icons/usc.png',
  marqui: '/icons/marqui.png',
  ucr: '/icons/ucr.png',
  stealth: '/icons/stealth.png',
  blnk: '/icons/blnk.png',
};

export const CURRENTLY: readonly ExperienceEntry[] = [
  {
    role: 'Machine Learning Engineer',
    logo: 'adobe',
    co: 'Adobe',
    href: 'https://www.adobe.com/',
    summary: 'Building machine learning systems at Adobe.',
  },
  {
    role: 'AI Researcher',
    logo: 'usc',
    co: 'USC FORTIS Lab',
    href: 'https://viterbi-web.usc.edu/~yzhao010/lab.html',
    summary:
      'Researching security vulnerabilities in retrieval-augmented generation, including preference manipulation and retrieval poisoning.',
  },
];

export const PREVIOUSLY: readonly ExperienceEntry[] = [
  {
    role: 'Software Engineer',
    logo: 'guitarcenter',
    co: 'Guitar Center',
    href: 'https://www.guitarcenter.com/',
    summary:
      'Built AI platforms, multi-agent orchestration, and retrieval systems for internal teams.',
  },
  {
    role: 'Software Engineer',
    logo: 'marqui',
    co: 'Marqui Labs, NASA',
    href: 'https://marquilabs.com/',
    summary:
      'Developed NASA Ames web platforms and research tools for finding and analyzing publications.',
  },
  {
    role: 'Deep Learning Researcher',
    logo: 'usc',
    co: 'USC ACE Lab',
    href: 'https://sites.usc.edu/jzhang/research/',
    summary:
      'Explored deep learning and geospatial data for air-quality prediction.',
  },
  {
    role: 'Software Engineer',
    logo: 'blnk',
    co: 'BLNK',
    summary: 'Developed e-commerce search systems and backend integrations.',
  },
  {
    role: 'Software Engineer',
    logo: 'stealth',
    co: 'Stealth Startup',
    summary:
      'Built a contextual AI chatbot with real-time streaming responses.',
  },
];

export const EDUCATION: readonly ExperienceEntry[] = [
  {
    role: 'Master’s in Computer Science',
    logo: 'usc',
    co: 'University of Southern California',
    href: 'https://usc.edu/',
  },
  {
    role: 'Undergraduate Computer Science',
    logo: 'ucr',
    co: 'University of California, Riverside',
    href: 'https://www.ucr.edu/',
  },
];

export const PROJECTS: readonly ProjectEntry[] = [
  {
    name: 'PHiLIP',
    href: 'https://github.com/freddysongg/PHiLIP-Frontend',
    summary:
      'Personalized image generation with diffusion models, style variation, and high-quality upscaling.',
  },
  {
    name: 'cafeXpress',
    href: 'https://github.com/freddysongg/cafeXpress',
    summary:
      'Cafe discovery built around semantic search, location, and review sentiment.',
  },
  {
    name: 'MafWays',
    href: 'https://github.com/freddysongg/MafWays',
    summary:
      'Handwritten math recognition and interpretation for education and accessibility.',
  },
];

const { email, linkedin, github, resumeLink } = PERSONAL_INFO;

export const CONTACT_LINKS: readonly ContactLink[] = [
  { kind: 'email', label: 'email', href: `mailto:${email}` },
  { kind: 'linkedin', label: 'linkedin', href: linkedin },
  { kind: 'github', label: 'github', href: github },
  { kind: 'resume', label: 'resume', href: resumeLink },
];
