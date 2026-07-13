'use client';

import { useEffect, useRef } from 'react';
import { useReveal } from './hooks';
import styles from './About.module.css';

const STATEMENT: { t: string; accent?: boolean }[] = [
  { t: 'I' }, { t: 'build' }, { t: 'production-grade', accent: true },
  { t: 'systems' }, { t: 'for' }, { t: 'real' }, { t: 'people' }, { t: '—' },
  { t: 'from' }, { t: 'a' }, { t: 'multi-tenant' }, { t: 'HRMS' },
  { t: 'serving' }, { t: '500+', accent: true }, { t: 'employees' },
  { t: 'to' }, { t: 'RAG-powered', accent: true }, { t: 'AI' },
  { t: 'assistants' }, { t: 'answering' }, { t: '1,000+' },
  { t: 'queries' }, { t: 'a' }, { t: 'day.' },
];

const FACTS = [
  { k: 'Location', v: 'Faridabad — Delhi NCR, IN' },
  { k: 'Role', v: 'Full-Stack Developer' },
  { k: 'Company', v: 'Cosmos Financial Group' },
  { k: 'Writing code since', v: '2021' },
  { k: 'Weapons', v: 'MERN · FastAPI · RAG · PWA / TWA' },
];

export default function About() {
  const headRef = useReveal<HTMLDivElement>(0.3);
  const factsRef = useReveal<HTMLDivElement>(0.15);
  const noteRef = useReveal<HTMLDivElement>(0.3);
  const stmtRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = stmtRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      wordRefs.current.forEach((w) => w?.classList.add(styles.on));
      return;
    }

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.min(Math.max((vh * 0.85 - rect.top) / (vh * 0.4 + rect.height), 0), 1);
        const visible = Math.floor(p * STATEMENT.length * 1.15);
        wordRefs.current.forEach((w, i) => {
          if (!w) return;
          w.classList.toggle(styles.on, i < visible);
        });
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="about" className={styles.section}>
      <span className="ghost-num" aria-hidden="true">02</span>
      <div ref={headRef} className="sec-head">
        <span className="sec-num">( 02 )</span>
        <h2 className="sec-title r-mask"><span>About</span></h2>
        <div className="sec-rule r-line" style={{ '--rd': '0.3s' } as React.CSSProperties} />
      </div>

      <div className={styles.grid}>
        <div className={styles.left}>
          <p ref={stmtRef} className={styles.statement}>
            {STATEMENT.map((w, i) => (
              <span
                key={i}
                ref={(node) => { wordRefs.current[i] = node; }}
                className={`${styles.word} ${w.accent ? styles.accent : ''}`}
              >
                {w.t}{' '}
              </span>
            ))}
          </p>

          <div ref={noteRef} className={styles.note}>
            <span className={`${styles.noteStar} r-fade`}>✳</span>
            <p className="r-fade" style={{ '--rd': '0.1s' } as React.CSSProperties}>
              Allergic to social media, photographs &amp; my own three-month-old
              code. Creating bugs since 2021&nbsp;;)
            </p>
          </div>
        </div>

        <div ref={factsRef} className={styles.facts}>
          {FACTS.map((f, i) => (
            <div
              key={f.k}
              className={`${styles.fact} r-fade`}
              style={{ '--rd': `${i * 0.08}s` } as React.CSSProperties}
            >
              <span className={styles.factKey}>({f.k})</span>
              <span className={styles.factVal}>{f.v}</span>
            </div>
          ))}
          <div
            className={`${styles.now} r-fade`}
            style={{ '--rd': `${FACTS.length * 0.08}s` } as React.CSSProperties}
          >
            <span className="pulse-dot" />
            <span>
              Currently building — Enterprise HRMS &amp; AI&nbsp;HR&nbsp;Buddy
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
