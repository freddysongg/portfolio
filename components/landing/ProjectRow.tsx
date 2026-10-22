import styles from '@/components/sections/Landing.module.css';
import type { ProjectEntry } from '@/types/landing';

interface ProjectRowProps {
  project: ProjectEntry;
  isActive: boolean;
  isExpanded: boolean;
  detailsId: string;
  onSelect: () => void;
}

export function ProjectRow({
  project,
  isActive,
  isExpanded,
  detailsId,
  onSelect,
}: ProjectRowProps): React.ReactElement {
  const { name }: ProjectEntry = project;

  return (
    <li
      className={`${styles.stageEntry} ${isActive ? styles.stageEntryActive : ''}`}
    >
      <button
        className={styles.stageEntryButton}
        type='button'
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onClick={onSelect}
      >
        {name}
      </button>
    </li>
  );
}

interface ProjectDetailsProps {
  project: ProjectEntry;
  isInteractive: boolean;
  detailsId: string;
}

export function ProjectDetails({
  project,
  isInteractive,
  detailsId,
}: ProjectDetailsProps): React.ReactElement {
  const { name, href, summary }: ProjectEntry = project;

  return (
    <div
      className={`${styles.stageDisclosure} ${isInteractive ? styles.stageDisclosureActive : ''}`}
      id={detailsId}
      aria-hidden={!isInteractive}
    >
      <div className={styles.stageDisclosureInner}>
        <p className={styles.stageEntrySummary}>{summary}</p>
        <div className={styles.stageDetailMeta}>
          <span>{name}</span>
          <a
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            tabIndex={isInteractive ? 0 : -1}
          >
            View project <span aria-hidden='true'>↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
