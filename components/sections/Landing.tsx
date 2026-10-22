import { ElasticFooter } from '@/components/landing/ElasticFooter';
import { ExperienceSection } from '@/components/landing/ExperienceSection';
import { ScrollHero } from '@/components/landing/ScrollHero';
import { ScrollStage } from '@/components/landing/ScrollStage';
import styles from '@/components/sections/Landing.module.css';
import {
  ABOUT_PARAGRAPHS,
  CURRENTLY,
  PREVIOUSLY,
  SECTION_HEADINGS,
} from '@/data/landing';

import '@/components/sections/landing-globals.css';

function WorkSection(): React.ReactElement {
  return (
    <section className={styles.workSection} id='work'>
      <h2 className={styles.sectionTitle}>{SECTION_HEADINGS.work}</h2>
      <ExperienceSection entries={[...CURRENTLY, ...PREVIOUSLY]} />
    </section>
  );
}

function AboutSection(): React.ReactElement {
  return (
    <section className={styles.aboutSection} id='about'>
      <div className={styles.aboutInner}>
        <h2 className={styles.aboutTitle}>Hey there,</h2>
        <div className={styles.aboutBody}>
          {ABOUT_PARAGRAPHS.map(
            (paragraph: string): React.ReactElement => (
              <p key={paragraph}>{paragraph}</p>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export function Landing(): React.ReactElement {
  return (
    <div className={styles.wrap} data-portfolio-home>
      <ScrollHero />
      <main>
        <div className={styles.main}>
          <WorkSection />
        </div>
        <ScrollStage />
        <AboutSection />
      </main>
      <ElasticFooter />
    </div>
  );
}
