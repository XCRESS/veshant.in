'use client';

import { useReveal } from './hooks';
import styles from './Skills.module.css';

const ROWS = [
  {
    category: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS'],
    level: 'Expert',
  },
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind', 'PWA', 'TWA'],
    level: 'Expert',
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'FastAPI', 'REST', 'WebSockets'],
    level: 'Advanced',
  },
  {
    category: 'Database',
    skills: ['MongoDB', 'PostgreSQL', 'Redis', 'Vector DB'],
    level: 'Advanced',
  },
  {
    category: 'AI / ML',
    skills: ['RAG', 'LangChain', 'OpenAI API', 'Prompt Engineering'],
    level: 'Advanced',
  },
  {
    category: 'Cloud & Ops',
    skills: ['AWS', 'Docker', 'CI/CD', 'Linux'],
    level: 'Solid',
  },
];

export default function Skills() {
  const headRef = useReveal<HTMLDivElement>(0.3);
  const listRef = useReveal<HTMLDivElement>(0.1);

  return (
    <section id="stack" className={styles.section}>
      <span className="ghost-num" aria-hidden="true">04</span>
      <div ref={headRef} className="sec-head">
        <span className="sec-num">( 04 )</span>
        <h2 className="sec-title r-mask"><span>The Stack</span></h2>
        <div className="sec-rule r-line" style={{ '--rd': '0.3s' } as React.CSSProperties} />
      </div>

      <div ref={listRef} className={styles.list}>
        {ROWS.map((row, i) => (
          <div
            key={row.category}
            className={`${styles.row} r-fade`}
            style={{ '--rd': `${i * 0.07}s` } as React.CSSProperties}
          >
            <div className={styles.rowInner}>
              <span className={styles.rowNum}>0{i + 1}</span>
              <h3 className={styles.rowTitle}>{row.category}</h3>
              <span className={styles.rowLevel}>{row.level}</span>
            </div>

            {/* static fallback for touch screens; hidden on desktop */}
            <p className={styles.rowSkills}>{row.skills.join(' · ')}</p>

            {/* hover state: the row becomes a live ticker of its tools */}
            <div className={styles.rowMarquee} aria-hidden="true">
              <div className={styles.mTrack}>
                {[0, 1].map((k) => (
                  <div key={k} className={styles.mChunk}>
                    {row.skills.map((s) => (
                      <span key={s} className={styles.mItem}>
                        {s} <em className={styles.mSep}>✦</em>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className={styles.footnote}>
        <span className={styles.footnoteStar}>✳</span> 25+ technologies,
        one rule — if it ships to production, it counts.
      </p>
    </section>
  );
}
