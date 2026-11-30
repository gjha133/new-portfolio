import { useRef } from 'react';
import type { PointerEvent } from 'react';
import { gsap, useGSAP, MQ, canHover } from '../lib/gsap';
import { useClock } from '../hooks/useClock';
import { profile } from '../data/content';

const LETTERS = profile.name.toUpperCase().split('');
const BASE = { wdth: 72, wght: 820 }; // resting width / weight of each letter

function Clock() {
  const time = useClock(profile.timeZone);
  return <span className="tabular-nums">{time}</span>;
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const letterEls = useRef<(HTMLSpanElement | null)[]>([]);
  // One proxy object per letter, so GSAP can tween the two font axes together.
  const axes = useRef(LETTERS.map(() => ({ ...BASE })));

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // Intro: letters rise out of their masks, the rule draws, the meta fades up.
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from('[data-ch]', { yPercent: 110, rotation: 6, duration: 1.4, stagger: 0.075 }, 0.12)
          .from(
            '[data-rule]',
            { scaleX: 0, transformOrigin: 'left center', duration: 1.6, ease: 'power3.inOut' },
            0.45,
          )
          .from('[data-intro]', { autoAlpha: 0, y: 18, duration: 1, stagger: 0.07 }, 0.8);

        // Parallax: the name drifts down and fades as the hero scrolls away.
        gsap.to(nameRef.current, {
          y: 260,
          autoAlpha: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const morph = (i: number, wdth: number, wght: number) => {
    const axis = axes.current[i];
    const el = letterEls.current[i];
    gsap.to(axis, {
      wdth,
      wght,
      duration: 0.5,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: () => {
        if (el) {
          el.style.fontVariationSettings = `"wdth" ${axis.wdth.toFixed(1)}, "wght" ${axis.wght.toFixed(0)}`;
        }
      },
    });
  };

  // Letters near the cursor stretch wide and light; the rest stay tight and heavy.
  const onMove = contextSafe((e: PointerEvent<HTMLDivElement>) => {
    if (!canHover()) return;
    letterEls.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const t = Math.max(0, 1 - d / 420);
      const k = t * t * (3 - 2 * t); // smoothstep
      morph(i, BASE.wdth + k * 53, BASE.wght - k * 620);
    });
  });

  const onLeave = contextSafe(() => {
    LETTERS.forEach((_, i) => morph(i, BASE.wdth, BASE.wght));
  });

  return (
    <section
      ref={root}
      aria-label="Introduction"
      className="flex min-h-[860px] flex-col justify-between gap-12 px-4 pb-14 pt-10 md:px-14"
    >
      <div className="mono-label grid gap-1 text-mute sm:grid-cols-3 sm:gap-6">
        <span data-intro>Portfolio — Index {new Date().getFullYear()}</span>
        <span data-intro className="sm:text-center">
          {profile.title}
        </span>
        <span data-intro className="sm:text-right">
          {profile.location} · IST <Clock />
        </span>
      </div>

      <div onPointerMove={onMove} onPointerLeave={onLeave}>
        <h1
          ref={nameRef}
          aria-label={profile.name}
          className="m-0 whitespace-nowrap text-[23vw] uppercase leading-[0.8] tracking-[-0.02em] will-change-transform md:text-[22.5vw]"
        >
          {LETTERS.map((c, i) => (
            <span
              key={i}
              aria-hidden
              className="inline-block overflow-hidden pb-[0.02em] align-top"
            >
              <span
                ref={(el) => {
                  letterEls.current[i] = el;
                }}
                data-ch
                className="vf-name inline-block"
              >
                {c}
              </span>
            </span>
          ))}
        </h1>
        <div data-rule className="mt-[18px] h-0.5 bg-ink" />
      </div>

      <div className="grid items-end gap-14 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <p
          data-intro
          className="vf-lead m-0 max-w-[820px] text-2xl leading-[1.18] md:text-[34px]"
        >
          {profile.lead}
        </p>
        <dl className="mono-label m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2">
          <dt data-intro className="text-mute">Now</dt>
          <dd data-intro className="m-0">{profile.employer}</dd>
          <dt data-intro className="text-mute">Stack</dt>
          <dd data-intro className="m-0">{profile.stack}</dd>
          <dt data-intro className="text-mute">Mode</dt>
          <dd data-intro className="m-0">{profile.mode}</dd>
        </dl>
      </div>
    </section>
  );
}
