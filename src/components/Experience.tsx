import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap';
import { experience } from '../data/content';
import ExperienceRow from './ExperienceRow';

export default function Experience() {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0); // first role open by default

  // Scroll velocity skews the list a few degrees, then it eases back flat.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        if (!list.current) return;
        const setSkew = gsap.quickSetter(list.current, 'skewY', 'deg');
        const clamp = gsap.utils.clamp(-3.5, 3.5);
        const state = { skew: 0 };
        ScrollTrigger.create({
          trigger: section.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const s = clamp(self.getVelocity() / -400);
            if (Math.abs(s) > Math.abs(state.skew)) {
              state.skew = s;
              gsap.to(state, {
                skew: 0,
                duration: 0.8,
                ease: 'power3',
                overwrite: true,
                onUpdate: () => setSkew(state.skew),
              });
            }
          },
        });
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section
      id="experience"
      ref={section}
      aria-labelledby="experience-title"
      className="relative px-4 py-24 md:px-14 md:pb-40 md:pt-[140px]"
    >
      <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
        <h2
          id="experience-title"
          data-reveal
          className="vf-head m-0 text-[15vw] uppercase leading-[0.86] md:text-[120px]"
        >
          Experi
          <br />
          ence <span className="vf-wide">({String(experience.length).padStart(2, '0')})</span>
        </h2>
        <p data-reveal data-delay="0.1" className="mono-label m-0 max-w-[300px] text-mute">
          Where I’ve worked and what I shipped there. Click a role for the details.
        </p>
      </div>

      <div ref={list} className="border-b border-ink">
        {experience.map((item, i) => (
          <ExperienceRow
            key={item.id}
            item={item}
            index={i}
            open={open === i}
            onToggle={() => setOpen((o) => (o === i ? -1 : i))}
          />
        ))}
      </div>
    </section>
  );
}
