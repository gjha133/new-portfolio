import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { skills } from '../data/content';

export default function Skills() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop + motion: pin the section and drive the track sideways with the scrollbar.
      // Everywhere else the panels stack (mobile) or scroll natively (reduced motion).
      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        const pinEl = pin.current;
        const wrapEl = wrap.current;
        const trackEl = track.current;
        const barEl = bar.current;
        if (!pinEl || !wrapEl || !trackEl || !barEl) return;

        const distance = () => Math.max(0, trackEl.scrollWidth - wrapEl.clientWidth);
        const setBar = gsap.quickSetter(barEl, 'scaleX');

        // Clip, don't scroll: `overflow-x: hidden` would make the box scroll vertically
        // (panel text starts 70px low) and the wheel would scroll it before the page.
        gsap.set(wrapEl, { overflow: CSS.supports('overflow', 'clip') ? 'clip' : 'hidden' });

        const slide = gsap.to(trackEl, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinEl,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setBar(self.progress),
          },
        });

        // Each panel's skills rise in one by one as it slides into view.
        section.current?.querySelectorAll<HTMLElement>('[data-panel]').forEach((panel) => {
          gsap.from(panel.querySelectorAll('[data-pn]'), {
            y: 70,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.07,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: slide,
              start: 'left 88%',
              toggleActions: 'play none none reverse',
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section
      id="skills"
      ref={section}
      aria-labelledby="skills-title"
      data-theme="dark"
      className="bg-ink text-paper"
    >
      <div
        ref={pin}
        className="flex flex-col justify-center bg-ink py-20 md:h-screen md:min-h-[640px] md:overflow-clip md:py-0"
      >
        <div className="mono-label flex items-baseline justify-between gap-6 px-4 pb-10 text-soft md:px-14">
          <span>Skills — what I work with</span>
          <span className="hidden md:inline">Keep scrolling →</span>
        </div>

        <div ref={wrap} className="overflow-x-auto">
          <div
            ref={track}
            className="flex gap-0.5 px-4 max-md:flex-col max-md:gap-4 md:w-max md:pl-14 md:pr-0"
          >
            <div
              data-panel
              className="flex shrink-0 flex-col justify-between gap-10 max-md:min-h-[300px] md:h-[520px] md:w-[560px]"
            >
              <h2
                id="skills-title"
                data-pn
                className="vf-head m-0 text-[15vw] uppercase leading-[0.86] md:text-[104px]"
              >
                The
                <br />
                <span className="vf-wide text-accent">tool</span>
                <br />
                kit.
              </h2>
              <p data-pn className="mono-label m-0 max-w-[360px] text-soft">
                Languages I write daily, the frontend I ship, and how I think about systems.
              </p>
            </div>

            {skills.map((g, i) => (
              <div
                key={g.id}
                data-panel
                className="flex shrink-0 flex-col justify-between gap-10 border border-line p-9 max-md:min-h-[340px] md:h-[520px] md:w-[560px]"
              >
                <div data-pn className="flex items-baseline justify-between gap-6">
                  <h3 className="mono-label m-0 text-accent">{g.title}</h3>
                  <span className="mono-label text-soft">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      data-pn
                      className="vf-tight border-b border-line pb-2 text-[40px] uppercase leading-none md:text-[48px]"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div aria-hidden className="hidden w-14 shrink-0 md:block" />
          </div>
        </div>

        <div className="px-4 pt-10 max-md:hidden md:px-14">
          <div className="h-0.5 bg-line">
            <div ref={bar} className="h-0.5 origin-left scale-x-0 bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
