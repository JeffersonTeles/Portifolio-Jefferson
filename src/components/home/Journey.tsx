'use client';

import { experience, profile } from '@/config/profile';
import { Reveal } from '@/components/ui/Reveal';
import { CountUp } from '@/components/ui/CountUp';
import styles from './Home.module.css';

export function Journey() {
  return (
    <section id="percurso" className={styles.journeySection}>
      <div className="container">
        <div className={styles.journeyLayout}>
          <Reveal className={styles.journeyIntro}>
            <h2>Experiência em suporte, redes e automação.</h2>
            <p>
              Seis anos de prática diagnosticando problemas em hardware, redes, automação e, agora,
              um sistema fiscal SaaS. É essa base que levo para as interfaces.
            </p>
            <div className={styles.studyNote}>
              <span>Formação</span>
              <strong>
                Engenharia de Software · FAG
              </strong>
              <span>{profile.education.expected}</span>
            </div>
          </Reveal>
          <div className={styles.journeyRail}>
            {experience.map((item, index) => (
              <Reveal key={`${item.company}-${item.period}`} delay={index * 0.1}>
                <article className={styles.journeyItem}>
                  <div className={styles.journeyMarker}>
                    <CountUp value={index + 1} />
                  </div>
                  <div>
                    <time>{item.period}</time>
                    <h3>{item.role}</h3>
                    <p>
                      <strong>{item.company}</strong> · {item.summary}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
