import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ, dur } from '../lib/gsap';
import { projects } from '../data/content';
import { ProjectArt } from './art';
import WorkRow from './WorkRow';

type QuickTo = (value: number) => void;
interface Follow {
  x: QuickTo;
  y: QuickTo;
  r: QuickTo;
}

const clampRot = gsap.utils.clamp(-10, 10);

export default function Work() {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const previewInner = useRef<HTMLDivElement>(null);
  const follow = useRef<Follow | null>(null);
  const rotTimer = useRef(0);

  const [hover, setHover] = useState(-1); // row under the cursor
  const [last, setLast] = useState(0); // keeps preview content while it fades out
  const [open, setOpen] = useState(-1); // expanded row
  const visible = hover >= 0;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Scroll velocity skews the list a few degrees, then it eases back flat.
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

      // Preview card follows the cursor with eased, velocity-tilted motion (desktop mouse only).
      mm.add(`${MQ.motion} and ${MQ.hover} and ${MQ.desktop}`, () => {
        if (!preview.current) return;
        follow.current = {
          x: gsap.quickTo(preview.current, 'x', { duration: 0.6, ease: 'power3' }),
          y: gsap.quickTo(preview.current, 'y', { duration: 0.6, ease: 'power3' }),
          r: gsap.quickTo(preview.current, 'rotation', { duration: 0.5, ease: 'power3' }),
        };
        return () => {
          follow.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: section },
  );

  // Pop the preview in and out when the hovered row changes.
  useGSAP(
    () => {
      gsap.to(preview.current, {
        autoAlpha: visible ? 1 : 0,
        duration: dur(0.3),
        overwrite: 'auto',
      });
      gsap.to(previewInner.current, {
        scale: visible ? 1 : 0.55,
        duration: dur(0.6),
        ease: 'expo.out',
        overwrite: 'auto',
      });
    },
    { dependencies: [visible], scope: section },
  );

  useEffect(() => () => window.clearTimeout(rotTimer.current), []);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const f = follow.current;
    const sec = section.current;
    const pv = preview.current;
    if (!f || !sec || !pv || e.pointerType !== 'mouse') return;

    const r = sec.getBoundingClientRect();
    const x = e.clientX - r.left + 40;
    const y = e.clientY - r.top - 125;

    if (visible) {
      f.x(x);
      f.y(y);
    } else {
      gsap.set(pv, { x, y }); // appear at the cursor instead of flying in from the corner
    }

    f.r(clampRot(e.movementX * 0.8));
    window.clearTimeout(rotTimer.current);
    rotTimer.current = window.setTimeout(() => f.r(0), 90);
  };

  const p = projects[last];

  return (
    <section
      id="work"
      ref={section}
      aria-labelledby="work-title"
      onPointerMove={onMove}
      className="relative px-4 py-24 md:px-14 md:pb-40 md:pt-[140px]"
    >
      <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
        <h2
          id="work-title"
          data-reveal
          className="vf-head m-0 text-[15vw] uppercase leading-[0.86] md:text-[120px]"
        >
          Selected
          <br />
          work{' '}
          <span className="vf-wide">({String(projects.length).padStart(2, '0')})</span>
        </h2>
        <p data-reveal data-delay="0.1" className="mono-label m-0 max-w-[300px] text-mute">
          Five products, one monorepo. Hover a row to preview it, click to open the notes.
        </p>
      </div>

      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none invisible absolute left-0 top-0 z-10 hidden h-[250px] w-[340px] md:block"
      >
        <div
          ref={previewInner}
          className="flex h-full flex-col justify-between bg-accent p-[18px] text-ink"
        >
          <ProjectArt art={p.art} />
          <span className="mono-label">
            {String(last + 1).padStart(2, '0')} — {p.title}
          </span>
        </div>
      </div>

      <div
        ref={list}
        onPointerLeave={() => setHover(-1)}
        className="border-b border-ink"
      >
        {projects.map((project, i) => (
          <WorkRow
            key={project.id}
            project={project}
            index={i}
            open={open === i}
            onToggle={() => setOpen((o) => (o === i ? -1 : i))}
            onHover={() => {
              setHover(i);
              setLast(i);
            }}
          />
        ))}
      </div>
    </section>
  );
}
