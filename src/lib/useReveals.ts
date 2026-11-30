import type { RefObject } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from './gsap';

/**
 * Fades and lifts every `[data-reveal]` element inside `scope` as it scrolls into view.
 * `data-delay` (seconds) staggers siblings that enter together.
 */
export function useReveals(scope: RefObject<HTMLElement | null>): void {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const els = Array.from(
          scope.current?.querySelectorAll<HTMLElement>('[data-reveal]') ?? [],
        );
        if (!els.length) return;

        gsap.set(els, { autoAlpha: 0, y: 64 });

        ScrollTrigger.batch(els, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 1.2,
              ease: 'expo.out',
              stagger: 0.08,
              delay: (_i: number, el: HTMLElement) => parseFloat(el.dataset.delay ?? '0'),
              overwrite: true,
            });
          },
        });
      });

      return () => mm.revert();
    },
    { scope },
  );
}
