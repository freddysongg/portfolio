export type LogoKey =
  | 'adobe'
  | 'guitarcenter'
  | 'usc'
  | 'marqui'
  | 'ucr'
  | 'stealth'
  | 'blnk';

export interface ExperienceEntry {
  role: string;
  logo: LogoKey;
  co: string;
  href?: string;
  summary?: string;
}

export interface ProjectEntry {
  name: string;
  href: string;
  summary: string;
}

export type ContactKind = 'email' | 'linkedin' | 'github' | 'resume';

export interface ContactLink {
  kind: ContactKind;
  label: string;
  href: string;
}
