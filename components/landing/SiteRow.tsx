import Image from 'next/image';

import styles from '@/components/sections/Landing.module.css';
import { LOGO_SRC } from '@/data/landing';
import type { ExperienceEntry, LogoKey } from '@/types/landing';

const DARK_MARK_LOGO: LogoKey = 'blnk';

interface SiteRowProps {
  entry: ExperienceEntry;
}

export function SiteRow({ entry }: SiteRowProps): React.ReactElement {
  const { role, logo, co, href, summary }: ExperienceEntry = entry;
  const isDarkMark: boolean = logo === DARK_MARK_LOGO;

  return (
    <article className={styles.workItem} data-work-role>
      <span
        className={
          isDarkMark
            ? `${styles.workMark} ${styles.workMarkDark}`
            : styles.workMark
        }
      >
        <Image src={LOGO_SRC[logo]} alt='' width={40} height={40} />
      </span>
      <div className={styles.workText}>
        <h3 className={styles.workCompany}>
          {href ? (
            <a href={href} target='_blank' rel='noopener noreferrer'>
              {co} <span aria-hidden='true'>↗</span>
            </a>
          ) : (
            co
          )}
        </h3>
        <p className={styles.workRole}>{role}</p>
        {summary ? <p className={styles.workSummary}>{summary}</p> : null}
      </div>
    </article>
  );
}
