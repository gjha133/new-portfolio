import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap';
import { marquee } from '../data/content';

function Group() {
  return (
    <span className="flex items-center gap-12 pr-12">
      {marquee.map((s) => (
        <span key={s} className="flex items-center gap-12">
          {s}
          <span className="inline-block size-[22px] bg-accent" />
        </span>
      ))}
    </span>
  );
}

export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // Two identical groups: sliding by -50% loops seamlessly.
        const loop = gsap.to(track.current, {
          xPercent: -50,
          duration: 36,
          ease: 'none',
          repeat: -1,
        });
        // Start deep into the loop so reversing on scroll-up never hits time 0.
        loop.totalTime(loop.duration() * 1000);

        // Scroll speed pushes the marquee faster; scroll direction flips it.
        ScrollTrigger.create({
          trigger: document.documentElement,
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            const dir = self.direction;
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 260, 8);
            gsap.to(loop, {
              timeScale: dir * boost,
              duration: 0.25,
              overwrite: true,
              onComplete: () => {
                gsap.to(loop, { timeScale: dir, duration: 0.9 });
              },
            });
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden
      className="overflow-hidden border-y border-ink bg-ink py-[22px] text-paper"
    >
      <div
        ref={track}
        className="vf-marquee flex w-max whitespace-nowrap text-5xl uppercase leading-none will-change-transform md:text-[88px]"
      >
        <Group />
        <Group />
      </div>
    </div>
  );
}
