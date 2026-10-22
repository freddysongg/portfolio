import styles from '@/components/sections/Landing.module.css';
import { CONTACT_LINKS } from '@/data/landing';
import type { ContactLink } from '@/types/landing';

const CONTACT_LABELS: Record<ContactLink['kind'], string> = {
  email: 'Mail',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  resume: 'Resume',
};

export function ContactLinks(): React.ReactElement {
  return (
    <nav className={styles.contact} aria-label='Contact links'>
      <span className={styles.contactLabel}>Connect</span>
      {CONTACT_LINKS.map(({ kind, href }: ContactLink): React.ReactElement => {
        const isExternal: boolean = kind !== 'email';

        return (
          <a
            key={kind}
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
          >
            {CONTACT_LABELS[kind]} <span aria-hidden='true'>↗</span>
          </a>
        );
      })}
    </nav>
  );
}
