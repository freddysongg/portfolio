'use client';

import { useEffect, useRef } from 'react';

import styles from '@/components/sections/Landing.module.css';
import { LANDING_INTRO, LANDING_NAME } from '@/data/landing';

const clampToUnit = (amount: number): number =>
  Math.min(1, Math.max(0, amount));

export function ScrollHero(): React.ReactElement {
  const stageRef: React.RefObject<HTMLElement> = useRef<HTMLElement>(null);
  const copyRef: React.RefObject<HTMLDivElement> = useRef<HTMLDivElement>(null);
  const waveRef: React.RefObject<HTMLDivElement> = useRef<HTMLDivElement>(null);

  useEffect((): (() => void) => {
    let animationFrame: number = 0;
    let previousFade: number = Number.NaN;
    let previousWaveOpacity: number = Number.NaN;

    const updateHero = (): void => {
      animationFrame = 0;
      const stage: HTMLElement | null = stageRef.current;
      const copy: HTMLDivElement | null = copyRef.current;
      const wave: HTMLDivElement | null = waveRef.current;

      if (!stage || !copy || !wave) {
        return;
      }

      const progress: number = clampToUnit(
        -stage.getBoundingClientRect().top / window.innerHeight
      );
      const fadeProgress: number = clampToUnit((progress - 0.35) / 0.5);
      const easedFade: number =
        fadeProgress * fadeProgress * (3 - 2 * fadeProgress);

      if (easedFade !== previousFade) {
        previousFade = easedFade;
        copy.style.setProperty('--hero-opacity', String(1 - easedFade));
        copy.style.setProperty('--hero-shift', `${-180 * easedFade}px`);
      }

      const waveFadeProgress: number = clampToUnit((progress - 0.35) / 0.65);
      const easedWaveFade: number =
        waveFadeProgress * waveFadeProgress * (3 - 2 * waveFadeProgress);
      const waveOpacity: number = 1 - easedWaveFade;

      if (waveOpacity !== previousWaveOpacity) {
        previousWaveOpacity = waveOpacity;
        wave.style.opacity = String(waveOpacity);
      }
    };

    const requestHeroUpdate = (): void => {
      if (animationFrame === 0) {
        animationFrame = window.requestAnimationFrame(updateHero);
      }
    };

    requestHeroUpdate();
    window.addEventListener('scroll', requestHeroUpdate, { passive: true });
    window.addEventListener('resize', requestHeroUpdate);

    return (): void => {
      window.removeEventListener('scroll', requestHeroUpdate);
      window.removeEventListener('resize', requestHeroUpdate);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <header className={styles.heroStage} ref={stageRef}>
      <div className={styles.heroSticky}>
        <div className={styles.heroStripes} ref={waveRef} aria-hidden='true' />
        <div className={styles.heroInner} ref={copyRef}>
          <h1 className={styles.name}>{LANDING_NAME}</h1>
          <p className={styles.intro}>{LANDING_INTRO}</p>
        </div>
      </div>
    </header>
  );
}
