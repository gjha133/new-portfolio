import { useRef } from 'react';
import type { PointerEvent } from 'react';
import { gsap, useGSAP, MQ, canHover } from '../lib/gsap';
import { projects, isRealLink } from '../data/content';
import type { Project } from '../data/content';

function ProjectLink({ href, label }: { href: string; label: string }) {
  const cls = 'mono-label link-u';
  if (!isRealLink(href)) {
    return <span className={`${cls} opacity-60`}>{label} ↗ [link]</span>;
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {label} ↗
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const card = useRef<HTMLElement>(null);
  const tilt = useRef<{ rx: (v: number) => void; ry: (v: number) => void } | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.motion} and ${MQ.hover}`, () => {
        if (!card.current) return;
        gsap.set(card.current, { transformPerspective: 1000 });
        tilt.current = {
          rx: gsap.quickTo(card.current, 'rotationX', { duration: 0.6, ease: 'power3' }),
          ry: gsap.quickTo(card.current, 'rotationY', { duration: 0.6, ease: 'power3' }),
        };
        return () => {
          tilt.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: card },
  );

  // The card leans toward the cursor; the arrow swings to point at it.
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (!tilt.current || !card.current || !canHover()) return;
    const r = card.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tilt.current.ry(px * 8);
    tilt.current.rx(py * -8);
  };
  const onLeave = () => {
    tilt.current?.rx(0);
    tilt.current?.ry(0);
  };

  return (
    <article
      ref={card}
      data-reveal
      data-delay={index * 0.1}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group flex min-h-[520px] flex-col justify-between gap-12 border border-ink p-6 transition-colors duration-500 ease-out-expo hover:bg-ink hover:text-paper md:p-9"
    >
      <div className="flex items-start justify-between gap-6">
        <span className="mono-label transition-colors duration-300 group-hover:text-accent">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span
          aria-hidden
          className="flex size-14 items-center justify-center bg-accent text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 17 17 5M8 5h9v9" />
          </svg>
        </span>
      </div>

      <div>
        <h3 className="vf-head m-0 mb-5 text-[44px] uppercase leading-[0.9] md:text-[72px]">
          {project.name}
        </h3>
        <p className="vf-lead m-0 mb-8 max-w-[520px] text-xl leading-[1.3] md:text-2xl">
          {project.blurb}
        </p>
        <ul className="m-0 mb-6 flex list-none flex-wrap gap-2 p-0">
          {project.stack.map((s) => (
            <li
              key={s}
              className="mono-label border border-current px-3 py-1"
            >
              {s}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-8">
          <ProjectLink href={project.live} label="Live" />
          <ProjectLink href={project.repo} label="Code" />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="px-4 pb-24 md:px-14 md:pb-40"
    >
      <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
        <h2
          id="projects-title"
          data-reveal
          className="vf-head m-0 text-[15vw] uppercase leading-[0.86] md:text-[120px]"
        >
          Projects <span className="vf-wide">({String(projects.length).padStart(2, '0')})</span>
        </h2>
        <p data-reveal data-delay="0.1" className="mono-label m-0 max-w-[300px] text-mute">
          Side projects I built and deployed. Each card links to the live app and the code.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
