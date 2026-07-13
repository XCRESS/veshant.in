import Preloader from '@/components/Preloader';
import Cursor from '@/components/Cursor';
import SmoothScroll from '@/components/SmoothScroll';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main>
      <Preloader />
      <Cursor />
      <SmoothScroll />
      <Navigation />

      <Hero />
      <Marquee />
      <About />
      <Projects />

      <div className="dark-zone">
        <Skills />
        <Contact />
      </div>

      <div className="blueprint" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </main>
  );
}
