'use client';

import { useEffect, useRef } from 'react';
import { useReveal } from './hooks';
import styles from './Projects.module.css';

const PROJECTS = [
  {
    index: '01',
    title: 'Enterprise HRMS',
    subtitle: 'multi-tenant, in production',
    description:
      'HR platform serving multiple organizations — employee management, location-aware attendance, automated payroll, leave workflows and role-based access. Shipped to the Play Store as a PWA.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'PWA', 'JWT'],
    metrics: [
      { v: '500+', k: 'Daily users' },
      { v: '5+', k: 'Organizations' },
      { v: '99.9%', k: 'Uptime' },
    ],
    features: [
      'Multi-tenant architecture',
      'Attendance with geo-tracking',
      'Automated payroll processing',
      'Leave management',
      'Task report generation',
      'PWA on Google Play Store',
    ],
  },
  {
    index: '02',
    title: 'AI HR Buddy',
    subtitle: 'RAG-powered, plugged into the HRMS',
    description:
      'Retrieval-augmented chatbot answering HR queries in natural language — policies, payslips, leave balances — with live HRMS data, multilingual support and automated ticket creation.',
    tech: ['Python', 'FastAPI', 'RAG', 'LangChain', 'OpenAI', 'Vector DB'],
    metrics: [
      { v: '1K+', k: 'Queries / day' },
      { v: '95%', k: 'Accuracy' },
      { v: '<2s', k: 'Response time' },
    ],
    features: [
      'Natural language understanding',
      'RAG knowledge base',
      'Real-time HRMS integration',
      'Multi-lingual support',
      'Context-aware responses',
      'Automated ticket creation',
    ],
  },
];

export default function Projects() {
  const headRef = useReveal<HTMLDivElement>(0.3);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const desktop = window.matchMedia('(min-width: 900px)');
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const cards = cardRefs.current;
        if (!desktop.matches) {
          cards.forEach((c) => {
            if (c) {
              c.style.transform = '';
              c.style.filter = '';
            }
          });
          return;
        }
        for (let i = 0; i < cards.length - 1; i++) {
          const card = cards[i];
          const next = cards[i + 1];
          if (!card || !next) continue;
          const vh = window.innerHeight;
          const p = Math.min(Math.max(1 - next.getBoundingClientRect().top / vh, 0), 1);
          card.style.transform = `scale(${1 - p * 0.06})`;
          card.style.filter = `brightness(${1 - p * 0.35})`;
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section id="work" className={styles.section}>
      <span className="ghost-num" aria-hidden="true">03</span>
      <div ref={headRef} className="sec-head">
        <span className="sec-num">( 03 )</span>
        <h2 className="sec-title r-mask"><span>Selected Work</span></h2>
        <div className="sec-rule r-line" style={{ '--rd': '0.3s' } as React.CSSProperties} />
      </div>

      <div ref={stackRef} className={styles.stack}>
        {PROJECTS.map((p, i) => (
          <article
            key={p.index}
            ref={(node) => { cardRefs.current[i] = node; }}
            className={`${styles.card} ${i % 2 === 0 ? styles.cardInk : styles.cardPaper}`}
            style={{ top: `calc(var(--nav-h) + ${1 + i * 1.5}rem)` }}
            onMouseMove={onCardMove}
          >
            <div className={styles.spot} aria-hidden="true" />
            <div className={styles.cardTop}>
              <span className={styles.cardIndex}>({p.index})</span>
              <span className={styles.cardStatus}>
                <span className="pulse-dot" /> Live in production
              </span>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.cardMain}>
                <h3 className={styles.cardTitle}>{p.title}</h3>
                <p className={styles.cardSub}>{p.subtitle}</p>
                <p className={styles.cardDesc}>{p.description}</p>
                <ul className={styles.features}>
                  {p.features.map((f) => (
                    <li key={f}>
                      <span className={styles.featureStar}>✦</span> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.cardSide}>
                <div className={styles.metrics}>
                  {p.metrics.map((m) => (
                    <div key={m.k} className={styles.metric}>
                      <span className={styles.metricV}>{m.v}</span>
                      <span className={styles.metricK}>{m.k}</span>
                    </div>
                  ))}
                </div>
                <div className={styles.tech}>
                  {p.tech.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}

        <a
          ref={(node) => { cardRefs.current[PROJECTS.length] = node; }}
          href="https://github.com/xcress"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.card} ${styles.cardMore}`}
          style={{ top: `calc(var(--nav-h) + ${1 + PROJECTS.length * 1.5}rem)` }}
          data-cursor="view"
          data-cursor-label="OPEN"
        >
          <span className={styles.moreSmall}>There&apos;s more where that came from</span>
          <span className={styles.moreBig}>
            GitHub <span className={styles.moreArrow}>↗</span>
          </span>
          <span className={styles.moreHandle}>@xcress</span>
        </a>
      </div>
    </section>
  );
}
