import { useEffect, useRef } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { useReveals } from './lib/useReveals';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  useReveals(root);

  // Web fonts change text metrics, so re-measure every ScrollTrigger once they load.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <div id="top" ref={root} className="relative overflow-x-clip bg-paper text-ink">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
