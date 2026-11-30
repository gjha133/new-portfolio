import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import { approach } from '../data/content';
import { ApproachIcon } from './art';

export default function Approach() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop + motion: pin the section and drive the track sideways with the scrollbar.
      // Everywhere else the panels simply stack (mobile) or scroll natively (reduced motion).
      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        const pinEl = pin.current;
        const wrapEl = wrap.current;
        const trackEl = track.current;
        const barEl = bar.current;
        if (!pinEl || !wrapEl || !trackEl || !barEl) return;

        const distance = () => Math.max(0, trackEl.scrollWidth - wrapEl.clientWidth);
        const setBar = gsap.quickSetter(barEl, 'scaleX');

        gsap.set(wrapEl, { overflowX: 'hidden' });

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

        // Each panel's text rises in as it slides into view.
        section.current?.querySelectorAll<HTMLElement>('[data-panel]').forEach((panel) => {
          gsap.from(panel.querySelectorAll('[data-pn]'), {
            y: 70,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.1,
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
      id="approach"
      ref={section}
      aria-labelledby="approach-title"
      data-theme="dark"
      className="bg-ink text-paper"
    >
      <div
        ref={pin}
        className="flex flex-col justify-center bg-ink py-20 md:h-screen md:min-h-[640px] md:overflow-hidden md:py-0"
      >
        <div className="mono-label flex items-baseline justify-between gap-6 px-4 pb-10 text-soft md:px-14">
          <span>Approach — four layers</span>
          <span className="hidden md:inline">Keep scrolling →</span>
        </div>

        <div ref={wrap} className="overflow-x-auto">
          <div
            ref={track}
            className="flex gap-0.5 px-4 max-md:flex-col max-md:gap-4 md:w-max md:pl-14 md:pr-0"
          >
            <div
              data-panel
              className="flex shrink-0 flex-col justify-between gap-10 max-md:min-h-[340px] md:h-[520px] md:w-[560px]"
            >
              <h2
                id="approach-title"
                data-pn
                className="vf-head m-0 text-[15vw] uppercase leading-[0.86] md:text-[104px]"
              >
                One
                <br />
                engineer,
                <br />
                <span className="vf-wide text-accent">every</span>
                <br />
                layer.
              </h2>
              <p data-pn className="mono-label m-0 max-w-[360px] text-soft">
                From the pixel a guest taps to the service that answers it.
              </p>
            </div>

            {approach.map((a, i) => (
              <div
                key={a.id}
                data-panel
                className="flex shrink-0 flex-col justify-between gap-10 border border-line p-9 max-md:min-h-[340px] md:h-[520px] md:w-[560px]"
              >
                <div data-pn className="flex items-start justify-between">
                  <span className="mono-label text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <ApproachIcon icon={a.icon} />
                </div>
                <div data-pn>
                  <h3 className="vf-tight m-0 mb-4 text-[64px] uppercase leading-[0.9]">
                    {a.title}
                  </h3>
                  <p className="vf-body m-0 text-[21px] leading-[1.35] text-[#cfcfc9]">{a.body}</p>
                </div>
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
