'use client';

import { useEffect, useRef, useState } from 'react';
import { useCounter } from './hooks';
import Magnet from './Magnet';
import styles from './Hero.module.css';

function Letters({ word, className, offset = 0 }: { word: string; className?: string; offset?: number }) {
  return (
    <>
      {word.split('').map((ch, i) => (
        <span
          key={i}
          className={`${styles.letter} ${className || ''}`}
          style={{ '--li': offset + i } as React.CSSProperties}
        >
          {ch}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const [started, setStarted] = useState(false);
  const titleRef = useRef<HTMLDivElement>(null);

  const years = useCounter(2, started, 1200);
  const projects = useCounter(10, started, 1500);
  const users = useCounter(500, started, 1800);

  useEffect(() => {
    if (document.documentElement.classList.contains('loaded')) {
      setStarted(true);
      return;
    }
    const onLoaded = () => setStarted(true);
    window.addEventListener('site:loaded', onLoaded, { once: true });
    return () => window.removeEventListener('site:loaded', onLoaded);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const vh = window.innerHeight;
        if (titleRef.current && y < vh * 1.2) {
          titleRef.current.style.transform = `translateY(${y * 0.22}px)`;
          titleRef.current.style.opacity = String(Math.max(1 - y / (vh * 0.85), 0));
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="hero" className={`${styles.hero} boot`}>
      <div className={styles.meta}>
        <span className={styles.metaItem}>Portfolio — Vol. 01</span>
        <span className={styles.metaItem}>Cosmos Financial Group</span>
        <span className={styles.metaItem}>28.4089°N, 77.3178°E</span>
      </div>

      <div ref={titleRef} className={styles.titleBlock}>
        <span className={styles.cross} style={{ left: '68vw', top: '30%' }} aria-hidden="true">+</span>
        <span className={styles.cross} style={{ right: '6vw', bottom: '28%' }} aria-hidden="true">+</span>

        <h1 className={styles.title}>
          <span className={styles.lineWrap}>
            <span className={styles.line}>
              <Letters word="VESHANT" />
            </span>
          </span>
          <span className={styles.lineWrap}>
            <span className={`${styles.line} ${styles.lineTwo}`}>
              <em className={styles.singh}>singh</em>
              <span className={styles.outlined}>
                <Letters word="DAHIYA" className={styles.letterOutline} offset={9} />
              </span>
            </span>
          </span>
        </h1>

        <div className={styles.badge} aria-hidden="true">
          <svg viewBox="0 0 100 100" className={styles.badgeSpin}>
            <defs>
              <path id="circ" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
            </defs>
            <text className={styles.badgeText}>
              <textPath href="#circ">OPEN TO WORK • FULL-STACK DEVELOPER •&#160;</textPath>
            </text>
          </svg>
          <span className={styles.badgeStar}>✳</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`${styles.rule} r-line`} style={{ '--rd': '0.6s' } as React.CSSProperties} />
        <div className={styles.bottomGrid}>
          <div className={`${styles.blurb} r-fade`} style={{ '--rd': '0.7s' } as React.CSSProperties}>
            <p>
              Full-stack developer engineering multi-tenant HRMS platforms &amp;
              RAG-powered AI at <strong>Cosmos Financial Group</strong>. MERN,
              Python, and everything between idea and production.
            </p>
            <div className={styles.ctas}>
              <Magnet>
                <a href="#work" className="btn btn--solid">
                  See the work <span className="btn-arr">↘</span>
                </a>
              </Magnet>
              <Magnet>
                <a href="#contact" className="btn">
                  Get in touch <span className="btn-arr">↗</span>
                </a>
              </Magnet>
            </div>
          </div>

          <div className={`${styles.stats} r-fade`} style={{ '--rd': '0.8s' } as React.CSSProperties}>
            <div className={styles.stat}>
              <span className={styles.statNum}>{years}+</span>
              <span className={styles.statLabel}>Years shipping</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>{projects}+</span>
              <span className={styles.statLabel}>Projects delivered</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>{users}+</span>
              <span className={styles.statLabel}>Daily users served</span>
            </div>
          </div>

          <div className={`${styles.scrollCue} r-fade`} style={{ '--rd': '0.9s' } as React.CSSProperties}>
            <span className={styles.scrollText}>Scroll</span>
            <span className={styles.scrollArrow}>↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
