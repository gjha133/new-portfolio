import type { MouseEvent } from 'react';
import { canAnimate, scrollToTarget } from './gsap';

/** Anchor click handler: smooth-scrolls with GSAP, or lets the browser jump for reduced motion. */
export const smoothTo =
  (hash: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!canAnimate()) return;
    e.preventDefault();
    scrollToTarget(hash);
  };
