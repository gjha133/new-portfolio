import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';

// Register once. Every component imports gsap from here so this always runs first.
gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

export { gsap, ScrollTrigger, useGSAP };

/** Media queries used with gsap.matchMedia(). Motion is opt-out for reduced-motion users. */
export const MQ = {
  motion: '(prefers-reduced-motion: no-preference)',
  desktop: '(min-width: 768px)',
  hover: '(hover: hover) and (pointer: fine)',
} as const;

export const canAnimate = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia(MQ.motion).matches;

export const canHover = (): boolean =>
  canAnimate() && window.matchMedia(MQ.hover).matches;

/** Duration helper: 0 when the visitor prefers reduced motion. */
export const dur = (seconds: number): number => (canAnimate() ? seconds : 0);

/** Smooth-scroll to a selector (e.g. "#work"); falls back to a jump for reduced motion. */
export function scrollToTarget(target: string): void {
  if (!canAnimate()) {
    document.querySelector(target)?.scrollIntoView();
    return;
  }
  gsap.to(window, {
    scrollTo: { y: target, autoKill: true },
    duration: 1.4,
    ease: 'power3.inOut',
  });
}
