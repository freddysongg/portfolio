'use client';

import { useEffect, useRef, useState } from 'react';

import styles from '@/components/sections/Landing.module.css';
import { PARROT_FRAMES } from '@/data/asciiParrot';

const FRAME_INTERVAL_MS = 65;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const VISIBILITY_THRESHOLD = 0.1;
const OUTER_BACKGROUND_GLYPHS = /^@+|@+$/gm;
const DISPLAY_FRAMES: readonly string[] = PARROT_FRAMES.map(
  (frame: string): string =>
    frame.replace(OUTER_BACKGROUND_GLYPHS, (glyphs: string): string =>
      ' '.repeat(glyphs.length)
    )
);

export function AsciiArt(): React.ReactElement {
  const artRef = useRef<HTMLDivElement>(null);
  const [frameIndex, setFrameIndex] = useState<number>(0);

  useEffect((): (() => void) | undefined => {
    const artElement: HTMLDivElement | null = artRef.current;

    if (!artElement || PARROT_FRAMES.length <= 1) {
      return undefined;
    }

    const motionPreference: MediaQueryList =
      window.matchMedia(REDUCED_MOTION_QUERY);
    let isIntersecting = false;
    let intervalId: number | undefined;

    const stopPlayback = (): void => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    const syncPlayback = (): void => {
      if (motionPreference.matches) {
        stopPlayback();
        setFrameIndex(0);
        return;
      }

      if (!isIntersecting) {
        stopPlayback();
        return;
      }

      if (intervalId === undefined) {
        intervalId = window.setInterval((): void => {
          setFrameIndex(
            previousFrame => (previousFrame + 1) % PARROT_FRAMES.length
          );
        }, FRAME_INTERVAL_MS);
      }
    };

    const visibilityObserver: IntersectionObserver = new IntersectionObserver(
      (visibilityEntries: IntersectionObserverEntry[]): void => {
        const [visibilityEntry] = visibilityEntries;
        isIntersecting = visibilityEntry?.isIntersecting ?? false;
        syncPlayback();
      },
      { threshold: VISIBILITY_THRESHOLD }
    );

    visibilityObserver.observe(artElement);
    motionPreference.addEventListener('change', syncPlayback);
    syncPlayback();

    return (): void => {
      visibilityObserver.disconnect();
      motionPreference.removeEventListener('change', syncPlayback);
      stopPlayback();
    };
  }, []);

  return (
    <div ref={artRef} className={styles.footerAsciiArt} aria-hidden='true'>
      <pre>{DISPLAY_FRAMES[frameIndex]}</pre>
    </div>
  );
}
