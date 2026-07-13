'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Preloader.module.css';

const GREETINGS = ['Namaste', 'Bonjour', 'Welcome'];

const BOOT_LOG = [
  { label: 'typography', at: 10 },
  { label: 'smooth scroll', at: 30 },
  { label: 'custom cursor', at: 50 },
  { label: 'marquees', at: 70 },
  { label: 'grain & textures', at: 88 },
];

const easeInOutCubic = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

/* Each column is a full forward-rolling odometer strip — digits only ever
   travel downward-to-up, so 099 → 100 rolls forward instead of snapping back. */
const STRIPS = [
  { digits: [0, 1], idx: (v: number) => Math.floor(v / 100) },
  { digits: Array.from({ length: 11 }, (_, i) => i % 10), idx: (v: number) => Math.floor(v / 10) },
  { digits: Array.from({ length: 101 }, (_, i) => i % 10), idx: (v: number) => v },
];

export default function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  const colRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const wordsRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const logRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Everything animates through refs — no re-renders, no jitter.
  useEffect(() => {
    // the loader always plays in full — it's part of the experience;
    // only reduced-motion users get the express lane
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 400 : 4200;
    const intro = reduced ? 100 : 1000;

    let raf = 0;
    let finished = false;
    let prevVal = -1;
    let prevWord = -1;
    let logIdx = 0;
    const t0 = performance.now() + intro;

    // no scrolling behind the curtain
    document.documentElement.style.overflow = 'hidden';

    const tick = (t: number) => {
      const p = Math.min(Math.max((t - t0) / duration, 0), 1);
      const e = easeInOutCubic(p);
      const val = Math.round(e * 100);

      if (val !== prevVal) {
        prevVal = val;
        for (let i = 0; i < 3; i++) {
          const col = colRefs.current[i];
          if (col) col.style.transform = `translateY(${-STRIPS[i].idx(val)}em)`;
        }
        if (pctRef.current) {
          pctRef.current.textContent = `${String(val).padStart(3, '0')} — 100`;
        }
        while (logIdx < BOOT_LOG.length && val >= BOOT_LOG[logIdx].at) {
          logRefs.current[logIdx]?.classList.add(styles.logOn);
          logIdx++;
        }
      }

      if (barRef.current) barRef.current.style.transform = `scaleX(${e})`;

      // words pace linearly so each greeting gets equal air time;
      // reduced motion skips the cycle and rests on the last word
      const wi = reduced
        ? GREETINGS.length - 1
        : Math.min(Math.floor(p * GREETINGS.length), GREETINGS.length - 1);
      if (wi !== prevWord && wordsRef.current) {
        prevWord = wi;
        // em-based: translateY(-100%) would measure the whole strip, not one word
        wordsRef.current.style.transform = `translateY(${-wi * 1.25}em)`;
      }

      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!finished) {
        finished = true;
        // let the last frame settle, then draw the curtain
        setTimeout(() => {
          setLeaving(true);
          document.documentElement.style.overflow = '';
          document.documentElement.classList.add('loaded');
          window.dispatchEvent(new CustomEvent('site:loaded'));
          setTimeout(() => setGone(true), 1400);
        }, reduced ? 50 : 450);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = '';
    };
  }, []);

  if (gone) return null;

  return (
    <>
      <div className={`${styles.loader} ${leaving ? styles.leaving : ''}`} aria-hidden="true">
        <span className={styles.ghost}>VSD</span>

        <div className={styles.top}>
          <span>Veshant Singh Dahiya</span>
          <span>Portfolio — Vol. 01</span>
        </div>

        <div className={styles.greet}>
          <span className={styles.star}>✳</span>
          <span className={styles.wordBox}>
            <span ref={wordsRef} className={styles.wordStrip}>
              {GREETINGS.map((w) => (
                <span key={w} className={styles.word}>{w}</span>
              ))}
            </span>
          </span>
        </div>

        <div className={styles.count}>
          {STRIPS.map((strip, i) => (
            <span key={i} className={styles.digitCol}>
              <span
                ref={(node) => { colRefs.current[i] = node; }}
                className={styles.digitStrip}
              >
                {strip.digits.map((d, j) => (
                  <span key={j} className={styles.digit}>{d}</span>
                ))}
              </span>
            </span>
          ))}
        </div>

        <div className={styles.meta}>
          <span ref={pctRef} className={styles.pct}>000 — 100</span>
          <ul className={styles.log}>
            {BOOT_LOG.map((item, i) => (
              <li
                key={item.label}
                ref={(node) => { logRefs.current[i] = node; }}
                className={styles.logLine}
              >
                <span>{item.label}</span>
                <span className={styles.leader} />
                <span className={styles.ok}>OK</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.bar}>
          <div ref={barRef} className={styles.barFill} />
        </div>
      </div>
      <div className={`${styles.followRed} ${leaving ? styles.leaving : ''}`} aria-hidden="true" />
    </>
  );
}
