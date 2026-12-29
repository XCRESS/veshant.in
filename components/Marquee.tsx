'use client';

import { useEffect, useRef } from 'react';
import styles from './Marquee.module.css';

const STACK = [
  'React', 'Node.js', 'Python', 'TypeScript', 'Next.js', 'MongoDB',
  'PostgreSQL', 'Tool Calling', 'Supabase', 'Whisper', 'Docker', 'GitHub Actions',
];

const SHIP = [
  'Build', 'Ship', 'Repeat', 'Build', 'Ship', 'Repeat',
  'Build', 'Ship', 'Repeat', 'Build', 'Ship', 'Repeat',
];

function Items({ items, hidden }: { items: string[]; hidden?: boolean }) {
  return (
    <div className={styles.chunk} aria-hidden={hidden}>
      {items.map((item, i) => (
        <span key={i} className={styles.item}>
          {item} <span className={styles.sep}>✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  const aRef = useRef<HTMLDivElement>(null);
  const bRef = useRef<HTMLDivElement>(null);

  // Scroll-velocity driven: strips speed up and skew with your scrolling.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let x1 = 0;
    let x2 = 0;
    let vel = 0;
    let lastY = window.scrollY;
    let raf = 0;

    const loop = () => {
      const y = window.scrollY;
      vel += (y - lastY - vel) * 0.1;
      lastY = y;

      const skew = Math.max(-9, Math.min(9, vel * 0.28));
      const speed = 1.4 + Math.min(Math.abs(vel) * 0.16, 9);

      const a = aRef.current;
      const b = bRef.current;
      if (a) {
        const w = a.scrollWidth / 2;
        if (w > 0) {
          x1 = (x1 + speed) % w;
          a.style.transform = `translateX(${-x1}px) skewX(${-skew}deg)`;
        }
      }
      if (b) {
        const w = b.scrollWidth / 2;
        if (w > 0) {
          x2 -= speed * 0.75;
          const nx = ((x2 % w) + w) % w;
          b.style.transform = `translateX(${-nx}px) skewX(${skew}deg)`;
        }
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={styles.band} aria-label="Technologies I work with">
      <div className={`${styles.strip} ${styles.ink}`}>
        <div ref={aRef} className={styles.track}>
          <Items items={STACK} />
          <Items items={STACK} hidden />
        </div>
      </div>
      <div className={`${styles.strip} ${styles.red}`}>
        <div ref={bRef} className={styles.track}>
          <Items items={SHIP} />
          <Items items={SHIP} hidden />
        </div>
      </div>
    </div>
  );
}
