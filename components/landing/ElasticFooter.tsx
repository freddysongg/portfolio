'use client';

import { useEffect, useRef, useState } from 'react';

import { AsciiArt } from '@/components/landing/AsciiArt';
import { ContactLinks } from '@/components/landing/ContactLinks';
import styles from '@/components/sections/Landing.module.css';
import { LANDING_NAME } from '@/data/landing';

const ARC_PATH_ID: string = 'portfolio-footer-credit-path';
const MAX_ARC_PULL: number = 120;

const isAtPageEnd = (): boolean =>
  window.scrollY >=
  document.documentElement.scrollHeight - window.innerHeight - 2;

export function ElasticFooter(): React.ReactElement {
  const svgRef = useRef<SVGSVGElement>(null);
  const [pathWidth, setPathWidth] = useState<number>(1000);
  const [arcPull, setArcPull] = useState<number>(0);

  useEffect((): (() => void) | undefined => {
    const svg: SVGSVGElement | null = svgRef.current;

    if (!svg) {
      return undefined;
    }

    const updatePathWidth = (): void => {
      setPathWidth(svg.getBoundingClientRect().width);
    };

    const resizeObserver: ResizeObserver = new ResizeObserver(updatePathWidth);
    resizeObserver.observe(svg);
    updatePathWidth();

    return (): void => resizeObserver.disconnect();
  }, []);

  useEffect((): (() => void) => {
    const motionPreference: MediaQueryList = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    let pull: number = 0;
    let velocity: number = 0;
    let animationFrame: number = 0;
    let previousTouchY: number = 0;

    const springArc = (): void => {
      velocity = (velocity - pull * 0.002) * 0.96;
      pull += velocity;

      if (Math.abs(pull) < 0.15 && Math.abs(velocity) < 0.15) {
        pull = 0;
        velocity = 0;
        animationFrame = 0;
        setArcPull(0);
        return;
      }

      setArcPull(pull);
      animationFrame = window.requestAnimationFrame(springArc);
    };

    const pullArc = (scrollDelta: number): void => {
      if (motionPreference.matches || !isAtPageEnd() || scrollDelta <= 0) {
        return;
      }

      const viewportPullRatio: number = window.innerWidth <= 760 ? 0.05 : 0.08;
      pull = Math.min(
        MAX_ARC_PULL,
        window.innerWidth * viewportPullRatio,
        pull + scrollDelta * 0.26
      );
      setArcPull(pull);

      if (animationFrame === 0) {
        animationFrame = window.requestAnimationFrame(springArc);
      }
    };

    const handleWheel = (event: WheelEvent): void => pullArc(event.deltaY);

    const handleTouchStart = (event: TouchEvent): void => {
      previousTouchY = event.touches[0]?.clientY ?? 0;
    };

    const handleTouchMove = (event: TouchEvent): void => {
      const currentTouchY: number = event.touches[0]?.clientY ?? previousTouchY;
      pullArc(previousTouchY - currentTouchY);
      previousTouchY = currentTouchY;
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return (): void => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  const leftEdge: number = pathWidth * 0.087;
  const rightEdge: number = pathWidth * 0.913;
  const midpoint: number = pathWidth / 2;
  const curve: string = `M${leftEdge} ${-arcPull} Q${midpoint} ${-arcPull * 2.2} ${rightEdge} ${-arcPull}`;

  return (
    <footer className={styles.footer}>
      <div className={styles.footerStripes} aria-hidden='true' />
      <div className={styles.footerInner}>
        <p className={styles.footerName}>{LANDING_NAME}</p>
        <AsciiArt />
        <ContactLinks />
      </div>
      <svg
        ref={svgRef}
        className={styles.footerCredit}
        viewBox={`0 -260 ${pathWidth} 260`}
        preserveAspectRatio='none'
        aria-label={`Freddy Song portfolio, copyright ${new Date().getFullYear()}`}
      >
        <defs>
          <path id={ARC_PATH_ID} d={curve} />
        </defs>
        <text className={styles.footerCreditText}>
          <textPath href={`#${ARC_PATH_ID}`}>Freddy Song · Portfolio</textPath>
        </text>
        <text className={styles.footerCreditText} textAnchor='end'>
          <textPath href={`#${ARC_PATH_ID}`} startOffset='100%'>
            © {new Date().getFullYear()}
          </textPath>
        </text>
      </svg>
    </footer>
  );
}
