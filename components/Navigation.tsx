'use client';

import { useEffect, useRef, useState } from 'react';
import { useIstClock } from './hooks';
import styles from './Navigation.module.css';

const LINKS = [
  { label: 'INDEX', href: '#hero', num: '01' },
  { label: 'ABOUT', href: '#about', num: '02' },
  { label: 'WORK', href: '#work', num: '03' },
  { label: 'STACK', href: '#stack', num: '04' },
  { label: 'CONTACT', href: '#contact', num: '05' },
];

const GLYPHS = '#@$%&*+=/<>';

/** Text that decodes through random glyphs on hover. */
function Scramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const onEnter = () => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const total = text.length * 2.5;
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      frame++;
      const locked = Math.floor((frame / total) * text.length);
      el.textContent = text
        .split('')
        .map((c, i) => (i < locked ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
        .join('');
      if (frame >= total) {
        el.textContent = text;
        window.clearInterval(timer.current);
      }
    }, 30);
  };

  return (
    <span ref={ref} onMouseEnter={onEnter}>
      {text}
    </span>
  );
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const time = useIstClock();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${p})`;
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

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <div className={styles.progress}>
        <div ref={progressRef} className={styles.progressFill} />
      </div>

      <header className={styles.nav}>
        <div className={styles.left}>
          <a href="#hero" className={styles.logo} aria-label="Back to top">
            VSD<span className={styles.logoMark}>©</span>
          </a>
          <span className={styles.tagline}>Full-Stack Developer — Delhi NCR</span>
        </div>

        <nav className={styles.links} aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={styles.link}>
              <span className={styles.linkNum}>{l.num}</span>
              <Scramble text={l.label} />
            </a>
          ))}
          <span className={styles.clock} suppressHydrationWarning>
            {time} IST
          </span>
        </nav>

        <button
          className={styles.menuBtn}
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          Menu
        </button>
      </header>

      <div className={`${styles.overlay} ${open ? styles.overlayOpen : ''}`} aria-hidden={!open}>
        <div className={styles.overlayHead}>
          <span className={styles.overlayLogo}>VSD©</span>
          <button
            className={styles.closeBtn}
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            Close
          </button>
        </div>

        <nav className={styles.overlayLinks} aria-label="Mobile">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={styles.overlayLink}
              style={{ transitionDelay: open ? `${0.15 + i * 0.06}s` : '0s' }}
              onClick={() => setOpen(false)}
            >
              <span className={styles.overlayNum}>({l.num})</span>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.overlayFoot}>
          <a href="mailto:veshantdahiya@gmail.com" className={styles.overlayMail}>
            veshantdahiya@gmail.com
          </a>
          <span suppressHydrationWarning>{time} IST — FARIDABAD, IN</span>
        </div>
      </div>
    </>
  );
}
