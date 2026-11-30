import { useEffect, useRef } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { useReveals } from './lib/useReveals';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Work from './components/Work';
import Approach from './components/Approach';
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
        <Work />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
