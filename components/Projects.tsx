'use client';

import { useEffect, useRef } from 'react';
import { useReveal } from './hooks';
import styles from './Projects.module.css';

const PROJECTS = [
  {
    index: '01',
    title: 'IntakeSense HRMS',
    subtitle: 'People operations · Cosmos Financial Group',
    status: 'Business product',
    href: 'https://hr.intakesense.com',
    linkLabel: 'hr.intakesense.com',
    description:
      'Built the HR platform from scratch as the sole developer. It brings employee records, attendance, leave, expenses, payroll, letters and reporting together across multiple companies.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    highlights: [
      { v: 'HR', k: 'Multi-company operations' },
      { v: 'AI', k: 'HR Buddy · tool-calling assistant' },
      { v: 'PDF', k: 'Payslips & letters' },
    ],
    features: [
      'Location-based attendance',
      'Leave & expense approvals',
      'Department work calendars',
      'Bulk payslips & task reports',
      'Role-based access',
      'HR Buddy with approval controls',
    ],
  },
  {
    index: '02',
    title: 'Infinia Securities',
    subtitle: 'Private-market research · Cosmos Financial Group',
    status: 'Business product',
    href: 'https://infiniasecurities.com',
    linkLabel: 'infiniasecurities.com',
    description:
      'Built the private-market research platform from the ground up, including the public experience, IRA Score research interface and account onboarding. Integrated identity checks and automated deployment.',
    tech: ['Next.js', 'TypeScript', 'Docker', 'GitHub Actions'],
    highlights: [
      { v: 'KYC', k: 'Identity verification' },
      { v: 'IRA', k: 'Company research experience' },
      { v: 'CI/CD', k: 'Automated deployments' },
    ],
    features: [
      'Private-company research',
      'IRA Score comparisons',
      'Account onboarding',
      'PAN & DigiLocker checks',
      'Docker deployment workflow',
      'DigitalOcean hosting',
    ],
  },
  {
    index: '03',
    title: 'IRA',
    subtitle: 'IPO-readiness assessment · Cosmos Financial Group',
    status: 'Business product',
    href: 'https://irascore.com',
    linkLabel: 'irascore.com',
    description:
      'Built the assessment submission and review journey, from collecting information to routing assessments for reviewer feedback and decisions. Integrated company data and automated scoring with operational dashboards.',
    tech: ['Web application', 'Third-party APIs', 'Probe42'],
    highlights: [
      { v: 'Score', k: 'Automated assessment scoring' },
      { v: 'Review', k: 'Assessor-to-reviewer handoff' },
      { v: 'Data', k: 'Company-data integration' },
    ],
    features: [
      'IPO-readiness submissions',
      'Assessor & reviewer workflows',
      'Feedback & decisions',
      'Probe42 integration',
      'Lead tracking',
      'Pending-review dashboards',
    ],
  },
  {
    index: '04',
    title: 'Agent V',
    subtitle: 'Personal project · Voice-enabled AI agent',
    status: 'Personal project',
    href: 'https://github.com/XCRESS/Agent_V',
    linkLabel: 'View source on GitHub',
    description:
      'Built a Python assistant that turns speech into tool-driven actions. Explored concurrent tool execution, individual timeouts and tests for speech transcription and tool handling.',
    tech: ['Python', 'Whisper', 'asyncio'],
    highlights: [
      { v: 'STT', k: 'Speech transcription' },
      { v: 'Tools', k: 'Concurrent tool execution' },
      { v: 'Tests', k: 'Speech & tool handling' },
    ],
    features: [
      'Voice-first interaction',
      'Whisper transcription',
      'Tool orchestration',
      'Per-tool timeouts',
    ],
  },
];

export default function Projects() {
  const headRef = useReveal<HTMLDivElement>(0.3);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const desktop = window.matchMedia('(min-width: 901px) and (min-height: 721px)');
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
                <span className="pulse-dot" /> {p.status}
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
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.projectLink}
                  aria-label={`Open ${p.title} (opens in a new tab)`}
                >
                  <span>{p.linkLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className={styles.cardSide}>
                <div className={styles.metrics}>
                  {p.highlights.map((m) => (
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
