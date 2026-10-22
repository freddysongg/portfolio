'use client';

import { useEffect, useRef, useState } from 'react';

import Image from 'next/image';

import { ProjectDetails, ProjectRow } from '@/components/landing/ProjectRow';
import { StripedField } from '@/components/landing/StripedField';
import styles from '@/components/sections/Landing.module.css';
import {
  EDUCATION,
  LOGO_SRC,
  PROJECTS,
  SECTION_HEADINGS,
} from '@/data/landing';
import type { ExperienceEntry, ProjectEntry } from '@/types/landing';

interface EducationRowProps {
  education: ExperienceEntry;
  isActive: boolean;
  isExpanded: boolean;
  detailsId: string;
  onSelect: () => void;
}

interface StageGroupProps {
  activeIndex: number;
  interactiveIndex: number | null;
  scrollToStageEntry: (entryIndex: number) => void;
}

interface StageProgressState {
  stageRef: React.RefObject<HTMLElement>;
  railRef: React.RefObject<HTMLDivElement>;
  activeIndex: number;
  interactiveIndex: number | null;
  scrollToStageEntry: (entryIndex: number) => void;
}

const STAGE_ENTRY_COUNT: number = EDUCATION.length + PROJECTS.length;
const RAIL_TRAVEL_PX: number = 72;
const MIN_INTERACTIVE_OPACITY: number = 0.15;

function EducationRow({
  education,
  isActive,
  isExpanded,
  detailsId,
  onSelect,
}: EducationRowProps): React.ReactElement {
  const { co, role, logo }: ExperienceEntry = education;

  return (
    <li
      className={`${styles.stageEntry} ${styles.educationEntry} ${isActive ? styles.stageEntryActive : ''}`}
    >
      <span className={styles.educationMark} aria-hidden='true'>
        <Image src={LOGO_SRC[logo]} alt='' width={40} height={40} />
      </span>
      <div className={styles.educationText}>
        <button
          className={styles.stageEntryButton}
          type='button'
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          onClick={onSelect}
        >
          {co}
        </button>
        <p className={styles.educationRole}>{role}</p>
      </div>
    </li>
  );
}

interface EducationDetailsProps {
  education: ExperienceEntry;
  isInteractive: boolean;
  detailsId: string;
}

function EducationDetails({
  education,
  isInteractive,
  detailsId,
}: EducationDetailsProps): React.ReactElement {
  const { href }: ExperienceEntry = education;

  return (
    <div
      className={`${styles.stageDisclosure} ${isInteractive ? styles.stageDisclosureActive : ''}`}
      id={detailsId}
      aria-hidden={!isInteractive}
    >
      <div className={styles.stageDisclosureInner}>
        {href ? (
          <a
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            tabIndex={isInteractive ? 0 : -1}
          >
            University <span aria-hidden='true'>↗</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}

function useStageProgress(): StageProgressState {
  const stageRef: React.MutableRefObject<HTMLElement | null> =
    useRef<HTMLElement | null>(null);
  const railRef: React.MutableRefObject<HTMLDivElement | null> =
    useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [interactiveIndex, setInteractiveIndex] = useState<number | null>(0);

  useEffect((): (() => void) => {
    const rail: HTMLDivElement | null = railRef.current;
    const stage: HTMLElement | null = stageRef.current;
    const stripeLayers: HTMLDivElement[] = stage
      ? Array.from(
          stage.querySelectorAll<HTMLDivElement>(`.${styles.stripeLayer}`)
        )
      : [];
    const stageEntries: HTMLLIElement[] = stage
      ? Array.from(
          stage.querySelectorAll<HTMLLIElement>(`.${styles.stageEntry}`)
        )
      : [];
    const stageDisclosures: HTMLDivElement[] = stage
      ? Array.from(
          stage.querySelectorAll<HTMLDivElement>(`.${styles.stageDisclosure}`)
        )
      : [];
    let scheduledFrame: number = 0;
    let previousIndex: number = 0;
    let previousInteractiveIndex: number | null = 0;
    let previousOffset: number = Number.NaN;

    const updateProgress = (): void => {
      scheduledFrame = 0;
      if (!stage) return;

      const stageBounds: DOMRect = stage.getBoundingClientRect();
      if (
        stageBounds.bottom < -window.innerHeight ||
        stageBounds.top > window.innerHeight * 2
      ) {
        return;
      }

      const scrollTravel: number = Math.max(
        1,
        stageBounds.height - window.innerHeight
      );
      const nextProgress: number = Math.min(
        1,
        Math.max(0, -stageBounds.top / scrollTravel)
      );

      const nextIndex: number = Math.min(
        STAGE_ENTRY_COUNT - 1,
        Math.floor(nextProgress * STAGE_ENTRY_COUNT)
      );

      const stagePosition: number = Math.min(
        STAGE_ENTRY_COUNT - 1,
        Math.max(0, nextProgress * STAGE_ENTRY_COUNT - 0.5)
      );
      const lowerEntryIndex: number = Math.floor(stagePosition);
      const nextEntryBlend: number = stagePosition - lowerEntryIndex;
      let nextInteractiveIndex: number | null = null;

      stripeLayers.forEach(
        (stripeLayer: HTMLDivElement, entryIndex: number): void => {
          const entryEmphasis: number =
            entryIndex === lowerEntryIndex
              ? 1 - nextEntryBlend
              : entryIndex === lowerEntryIndex + 1
                ? nextEntryBlend
                : 0;
          const emphasisOpacity: string = entryEmphasis.toFixed(3);
          const detailProgress: number = Math.max(0, entryEmphasis * 2 - 1);
          const detailOpacity: number =
            detailProgress * detailProgress * (3 - 2 * detailProgress);

          if (
            entryIndex === nextIndex &&
            detailOpacity >= MIN_INTERACTIVE_OPACITY
          ) {
            nextInteractiveIndex = entryIndex;
          }

          stripeLayer.style.opacity = emphasisOpacity;
          stageEntries[entryIndex]?.style.setProperty(
            '--stage-entry-emphasis',
            emphasisOpacity
          );
          stageDisclosures[entryIndex]?.style.setProperty(
            '--stage-detail-emphasis',
            detailOpacity.toFixed(3)
          );
        }
      );

      if (nextInteractiveIndex !== previousInteractiveIndex) {
        const previousDisclosure: HTMLDivElement | undefined =
          previousInteractiveIndex === null
            ? undefined
            : stageDisclosures[previousInteractiveIndex];

        if (
          previousDisclosure?.contains(document.activeElement) &&
          previousInteractiveIndex !== null
        ) {
          stageEntries[previousInteractiveIndex]
            ?.querySelector<HTMLButtonElement>('button')
            ?.focus({ preventScroll: true });
        }

        previousInteractiveIndex = nextInteractiveIndex;
        setInteractiveIndex(nextInteractiveIndex);
      }

      if (nextIndex !== previousIndex) {
        previousIndex = nextIndex;
        setActiveIndex(nextIndex);
      }

      const nextOffset: number = (nextProgress - 0.5) * RAIL_TRAVEL_PX;
      if (nextOffset !== previousOffset && rail) {
        previousOffset = nextOffset;
        rail.style.transform = `translate3d(0, ${nextOffset}px, 0)`;
      }
    };

    const scheduleProgressUpdate = (): void => {
      if (scheduledFrame === 0)
        scheduledFrame = window.requestAnimationFrame(updateProgress);
    };

    scheduleProgressUpdate();
    window.addEventListener('scroll', scheduleProgressUpdate, {
      passive: true,
    });
    window.addEventListener('resize', scheduleProgressUpdate);

    return (): void => {
      window.removeEventListener('scroll', scheduleProgressUpdate);
      window.removeEventListener('resize', scheduleProgressUpdate);
      if (scheduledFrame !== 0) window.cancelAnimationFrame(scheduledFrame);
      rail?.style.removeProperty('transform');
      stripeLayers.forEach(
        (stripeLayer: HTMLDivElement, entryIndex: number): void => {
          stripeLayer.style.removeProperty('opacity');
          stageEntries[entryIndex]?.style.removeProperty(
            '--stage-entry-emphasis'
          );
          stageDisclosures[entryIndex]?.style.removeProperty(
            '--stage-detail-emphasis'
          );
        }
      );
    };
  }, []);

  const scrollToStageEntry = (entryIndex: number): void => {
    const stage: HTMLElement | null = stageRef.current;
    if (!stage) return;

    const stageTop: number = stage.getBoundingClientRect().top + window.scrollY;
    const scrollTravel: number = Math.max(
      0,
      stage.offsetHeight - window.innerHeight
    );
    const entryProgress: number = (entryIndex + 0.5) / STAGE_ENTRY_COUNT;

    window.scrollTo({
      top: stageTop + scrollTravel * entryProgress,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return {
    stageRef,
    railRef,
    activeIndex,
    interactiveIndex,
    scrollToStageEntry,
  };
}

function EducationGroup({
  activeIndex,
  interactiveIndex,
  scrollToStageEntry,
}: StageGroupProps): React.ReactElement {
  return (
    <div className={styles.stageGroup} id='education'>
      <h2 className={styles.stageTitle}>{SECTION_HEADINGS.education}</h2>
      <ul className={styles.stageList}>
        {EDUCATION.map(
          (
            education: ExperienceEntry,
            educationIndex: number
          ): React.ReactElement => (
            <EducationRow
              key={education.co}
              education={education}
              isActive={activeIndex === educationIndex}
              isExpanded={interactiveIndex === educationIndex}
              detailsId={`education-${educationIndex}-details`}
              onSelect={(): void => scrollToStageEntry(educationIndex)}
            />
          )
        )}
      </ul>
      <div
        className={`${styles.stageDisclosureStack} ${styles.educationDisclosureStack}`}
      >
        {EDUCATION.map(
          (
            education: ExperienceEntry,
            educationIndex: number
          ): React.ReactElement => (
            <EducationDetails
              key={education.co}
              education={education}
              isInteractive={interactiveIndex === educationIndex}
              detailsId={`education-${educationIndex}-details`}
            />
          )
        )}
      </div>
    </div>
  );
}

function ProjectsGroup({
  activeIndex,
  interactiveIndex,
  scrollToStageEntry,
}: StageGroupProps): React.ReactElement {
  return (
    <div className={styles.stageGroup} id='projects'>
      <h2 className={styles.stageTitle}>{SECTION_HEADINGS.projects}</h2>
      <ul className={styles.stageList}>
        {PROJECTS.map(
          (project: ProjectEntry, projectIndex: number): React.ReactElement => (
            <ProjectRow
              key={project.name}
              project={project}
              isActive={activeIndex === EDUCATION.length + projectIndex}
              isExpanded={interactiveIndex === EDUCATION.length + projectIndex}
              detailsId={`project-${projectIndex}-details`}
              onSelect={(): void =>
                scrollToStageEntry(EDUCATION.length + projectIndex)
              }
            />
          )
        )}
      </ul>
      <div className={styles.stageDisclosureStack}>
        {PROJECTS.map(
          (project: ProjectEntry, projectIndex: number): React.ReactElement => (
            <ProjectDetails
              key={project.name}
              project={project}
              isInteractive={
                interactiveIndex === EDUCATION.length + projectIndex
              }
              detailsId={`project-${projectIndex}-details`}
            />
          )
        )}
      </div>
    </div>
  );
}

export function ScrollStage(): React.ReactElement {
  const {
    stageRef,
    railRef,
    activeIndex,
    interactiveIndex,
    scrollToStageEntry,
  }: StageProgressState = useStageProgress();
  return (
    <section
      className={styles.scrollStage}
      ref={stageRef}
      aria-label='Education and projects'
    >
      <div className={styles.scrollStageSticky}>
        <div className={styles.stageRailMotion} ref={railRef}>
          <StripedField
            activeIndex={activeIndex}
            layerCount={STAGE_ENTRY_COUNT}
          />
        </div>
        <div className={styles.stageContent}>
          <EducationGroup
            activeIndex={activeIndex}
            interactiveIndex={interactiveIndex}
            scrollToStageEntry={scrollToStageEntry}
          />
          <ProjectsGroup
            activeIndex={activeIndex}
            interactiveIndex={interactiveIndex}
            scrollToStageEntry={scrollToStageEntry}
          />
        </div>
      </div>
    </section>
  );
}
