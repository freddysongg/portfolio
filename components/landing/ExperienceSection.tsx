'use client';

import { useEffect, useRef, useState } from 'react';

import { SiteRow } from '@/components/landing/SiteRow';
import { StripedField } from '@/components/landing/StripedField';
import styles from '@/components/sections/Landing.module.css';
import type { ExperienceEntry } from '@/types/landing';

interface ExperienceSectionProps {
  entries: readonly ExperienceEntry[];
}

const INITIAL_ROLE_COUNT: number = 4;
const WORK_THEME_COUNT: number = 4;

export function ExperienceSection({
  entries,
}: ExperienceSectionProps): React.ReactElement {
  const [isShowingAll, setIsShowingAll] = useState<boolean>(false);
  const [activeThemeIndex, setActiveThemeIndex] = useState<number>(0);
  const workListRef: React.RefObject<HTMLDivElement> =
    useRef<HTMLDivElement>(null);
  const visibleEntries: readonly ExperienceEntry[] = isShowingAll
    ? entries
    : entries.slice(0, INITIAL_ROLE_COUNT);
  const visibleRoleCount: number = visibleEntries.length;

  useEffect((): void | (() => void) => {
    const workList: HTMLDivElement | null = workListRef.current;
    if (!workList) return;

    const roleRows: HTMLElement[] = Array.from(
      workList.querySelectorAll<HTMLElement>('[data-work-role]')
    );
    const isReducedMotion: boolean = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const revealObserver: IntersectionObserver | null = isReducedMotion
      ? null
      : new IntersectionObserver(
          (observations: IntersectionObserverEntry[]): void => {
            observations.forEach(
              (observation: IntersectionObserverEntry): void => {
                if (
                  observation.isIntersecting &&
                  observation.target instanceof HTMLElement
                ) {
                  observation.target.dataset.reveal = 'visible';
                  revealObserver?.unobserve(observation.target);
                }
              }
            );
          },
          { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
        );

    roleRows.forEach((roleRow: HTMLElement): void => {
      const shouldRevealNow: boolean =
        isReducedMotion ||
        roleRow.dataset.reveal === 'visible' ||
        roleRow.getBoundingClientRect().top < window.innerHeight * 0.85;
      roleRow.dataset.reveal = shouldRevealNow ? 'visible' : 'pending';
      if (!shouldRevealNow) revealObserver?.observe(roleRow);
    });

    let scheduledFrame: number = 0;
    let previousThemeIndex: number = 0;

    const updateActiveTheme = (): void => {
      scheduledFrame = 0;
      const listBounds: DOMRect = workList.getBoundingClientRect();
      if (listBounds.bottom < 0 || listBounds.top > window.innerHeight) return;

      const activationLine: number = window.innerHeight * 0.55;
      let activeRoleIndex: number = 0;
      roleRows.forEach((roleRow: HTMLElement, roleIndex: number): void => {
        if (roleRow.getBoundingClientRect().top <= activationLine) {
          activeRoleIndex = roleIndex;
        }
      });

      const nextThemeIndex: number = activeRoleIndex % WORK_THEME_COUNT;
      if (nextThemeIndex !== previousThemeIndex) {
        previousThemeIndex = nextThemeIndex;
        setActiveThemeIndex(nextThemeIndex);
      }
    };

    const scheduleThemeUpdate = (): void => {
      if (scheduledFrame === 0) {
        scheduledFrame = window.requestAnimationFrame(updateActiveTheme);
      }
    };

    scheduleThemeUpdate();
    window.addEventListener('scroll', scheduleThemeUpdate, { passive: true });
    window.addEventListener('resize', scheduleThemeUpdate);

    return (): void => {
      revealObserver?.disconnect();
      window.removeEventListener('scroll', scheduleThemeUpdate);
      window.removeEventListener('resize', scheduleThemeUpdate);
      if (scheduledFrame !== 0) window.cancelAnimationFrame(scheduledFrame);
    };
  }, [visibleRoleCount]);

  return (
    <div className={styles.experienceGroup}>
      <div className={styles.workAtmosphere} aria-hidden='true'>
        <StripedField
          activeIndex={activeThemeIndex}
          layerCount={WORK_THEME_COUNT}
          variant='work'
        />
      </div>
      <div className={styles.workList} ref={workListRef}>
        {visibleEntries.map(
          (entry: ExperienceEntry): React.ReactElement => (
            <SiteRow key={entry.co} entry={entry} />
          )
        )}
      </div>
      {entries.length > INITIAL_ROLE_COUNT ? (
        <button
          className={styles.showAllButton}
          type='button'
          aria-expanded={isShowingAll}
          onClick={(): void => setIsShowingAll(!isShowingAll)}
        >
          <em>To see {isShowingAll ? 'fewer' : 'all'} roles</em>{' '}
          <span aria-hidden='true'>{isShowingAll ? '⌃' : '⌄'}</span>
        </button>
      ) : null}
    </div>
  );
}
