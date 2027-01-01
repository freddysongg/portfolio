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
    name: 'LLM Serving',
    href: 'https://github.com/freddysongg/llm-serving',
    summary:
      'Benchmarking LLM serving latency, throughput, and cost across GPUs, model formats, and routing policies.',
  },
  {
    name: 'Multitask Ad Ranking',
    href: 'https://github.com/freddysongg/ad-multitask-ranking',
    summary:
      'An offline study of multitask models for ranking ads by predicted clicks and conversions.',
  },
  {
    name: 'PHiLIP',
    href: 'https://github.com/freddysongg/PHiLIP',
    summary:
      'A human-in-the-loop image generation prototype built with PixArt.',
  },
  {
    name: 'cognate',
    href: 'https://github.com/freddysongg/cognate',
    summary:
      'Evaluating simple baselines for T-cell receptor and peptide–MHC binding prediction.',
  },
  {
    name: 'MafWays',
    href: 'https://github.com/freddysongg/MafWays',
    summary:
      'A handwritten math symbol recognition project built with a convolutional neural network.',
  },
  {
    name: 'ICL Demonstrations',
    href: 'https://github.com/freddysongg/icl-demonstrations',
    summary:
      'A study of how selecting similar examples affects in-context learning on paraphrase classification.',
  },
  {
    name: 'cafeXpress',
    href: 'https://github.com/freddysongg/cafeXpress',
    summary:
      'Cafe discovery built around semantic search, location, and review sentiment.',
  },
];

const { email, linkedin, github, resumeLink } = PERSONAL_INFO;

export const CONTACT_LINKS: readonly ContactLink[] = [
  { kind: 'email', label: 'email', href: `mailto:${email}` },
  { kind: 'linkedin', label: 'linkedin', href: linkedin },
  { kind: 'github', label: 'github', href: github },
  { kind: 'resume', label: 'resume', href: resumeLink },
];
