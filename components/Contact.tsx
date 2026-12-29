'use client';

import { useIstClock, useReveal } from './hooks';
import Magnet from './Magnet';
import styles from './Contact.module.css';

const MEGA = "LET'S TALK";

const SOCIALS = [
  { label: 'Email', handle: 'veshantdahiya@gmail.com', href: 'mailto:veshantdahiya@gmail.com' },
  { label: 'LinkedIn', handle: '/in/veshant-dahiya', href: 'https://linkedin.com/in/veshant-dahiya' },
  { label: 'GitHub', handle: '@xcress', href: 'https://github.com/xcress' },
];

export default function Contact() {
  const time = useIstClock();
  const headRef = useReveal<HTMLDivElement>(0.3);
  const bodyRef = useReveal<HTMLDivElement>(0.15);

  return (
    <footer id="contact" className={styles.footer}>
      <div ref={headRef} className="sec-head">
        <span className="sec-num">( 05 )</span>
        <h2 className="sec-title r-mask"><span>Contact</span></h2>
        <div className="sec-rule r-line" style={{ '--rd': '0.3s' } as React.CSSProperties} />
      </div>

      <div ref={bodyRef} className={styles.body}>
        <div className={`${styles.pitch} r-fade`}>
          <p className={styles.pitchLine}>
            Have an idea worth <em>building?</em>
          </p>
          <span className={styles.badge}>
            <span className="pulse-dot" /> Open to full-time roles &amp; collaborations
          </span>
        </div>

        <a
          href="mailto:veshantdahiya@gmail.com"
          className={styles.mega}
          data-cursor="view"
          data-cursor-label="SAY HI"
        >
          <span className={`r-mask ${styles.megaMask}`}>
            <span className={styles.megaText}>
              {MEGA.split('').map((ch, i) =>
                ch === ' ' ? (
                  <span key={i} className={styles.megaSpace} />
                ) : (
                  <span
                    key={i}
                    className={styles.megaLetter}
                    style={{ '--wi': i } as React.CSSProperties}
                  >
                    {ch}
                  </span>
                )
              )}
            </span>
          </span>
        </a>

        <div className={styles.links}>
          {SOCIALS.map((s, i) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`${styles.link} r-fade`}
              style={{ '--rd': `${0.15 + i * 0.08}s` } as React.CSSProperties}
            >
              <span className={styles.linkLabel}>{s.label}</span>
              <span className={styles.linkHandle}>
                <span className="roll">
                  <span className="roll__in">
                    <span>{s.handle}</span>
                    <span aria-hidden="true">{s.handle}</span>
                  </span>
                </span>
              </span>
              <span className={styles.linkArrow}>↗</span>
            </a>
          ))}
        </div>
      </div>

      <div className={styles.bar}>
        <span>© Veshant Singh Dahiya</span>
        <span className={styles.barTime} suppressHydrationWarning>
          Faridabad, IN — {time} IST
        </span>
        <Magnet strength={0.4}>
          <a href="#hero" className={styles.top}>
            Back to top <span className={styles.topArrow}>↑</span>
          </a>
        </Magnet>
      </div>
    </footer>
  );
}
