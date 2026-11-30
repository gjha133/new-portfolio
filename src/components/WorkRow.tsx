import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, dur } from '../lib/gsap';
import type { Project } from '../data/content';

interface Props {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
  onHover: () => void;
}

export default function WorkRow({ project, index, open, onToggle, onHover }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const num = String(index + 1).padStart(2, '0');
  const id = `work-${project.id}`;

  // Accordion: height + opacity on the panel, then the content rises in on a stagger.
  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        return;
      }
      const el = panel.current;
      if (!el) return;
      const items = el.querySelectorAll('[data-acc-item]');
      gsap.killTweensOf([el, ...items]);

      if (open) {
        gsap.set(el, { autoAlpha: 1 });
        gsap.to(el, {
          height: 'auto',
          duration: dur(0.75),
          ease: 'expo.out',
          onComplete: () => ScrollTrigger.refresh(),
        });
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: dur(0.8), stagger: 0.09, delay: dur(0.14), ease: 'expo.out' },
        );
      } else {
        gsap.to(el, {
          height: 0,
          duration: dur(0.42),
          ease: 'power3.inOut',
          onComplete: () => {
            gsap.set(el, { autoAlpha: 0 });
            ScrollTrigger.refresh();
          },
        });
      }
    },
    { dependencies: [open], scope: root },
  );

  return (
    <div ref={root} data-reveal data-delay={index * 0.06}>
      <button
        type="button"
        id={`${id}-btn`}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') onHover();
        }}
        className="group grid w-full cursor-pointer grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-6 border-t border-ink px-4 py-[26px] text-left transition-[background-color,color,padding] duration-500 ease-out-expo outline-none hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper md:grid-cols-[96px_minmax(0,1fr)_220px_56px] md:px-6 md:py-[34px] md:hover:pl-10 md:focus-visible:pl-10"
      >
        <span className="mono-label transition-colors duration-300 group-hover:text-accent group-focus-visible:text-accent">
          {num}
        </span>
        <span className="vf-row text-[28px] leading-none md:text-[52px]">{project.title}</span>
        <span className="mono-label hidden md:block">{project.tag}</span>
        <span
          aria-hidden
          className={`flex size-11 items-center justify-center transition-transform duration-500 ease-out-expo ${open ? 'rotate-135' : ''}`}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="11" y1="2" x2="11" y2="20" />
            <line x1="2" y1="11" x2="20" y2="11" />
          </svg>
        </span>
      </button>

      <div
        ref={panel}
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        aria-hidden={!open}
        className="invisible h-0 overflow-hidden"
      >
        <div className="grid gap-6 px-4 pb-12 pt-2 md:grid-cols-[96px_minmax(0,1fr)_minmax(0,1fr)] md:px-6">
          <span aria-hidden className="hidden md:block" />
          <p data-acc-item className="vf-lead m-0 text-2xl leading-[1.3]">
            {project.summary}
          </p>
          <dl
            data-acc-item
            className="mono-label m-0 grid grid-cols-[auto_minmax(0,1fr)] content-start gap-x-5 gap-y-2"
          >
            <dt className="text-mute">Role</dt>
            <dd className="m-0">{project.role}</dd>
            <dt className="text-mute">Stack</dt>
            <dd className="m-0">{project.stack}</dd>
            <dt className="text-mute">Outcome</dt>
            <dd className="m-0">{project.outcome}</dd>
          </dl>
        </div>
      </div>
    </div>
  );
}
