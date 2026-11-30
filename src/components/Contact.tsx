import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { gsap, useGSAP, MQ, canAnimate, canHover } from '../lib/gsap';
import { profile, isRealLink } from '../data/content';

const COPY_IDLE = 'Click to copy';

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const email = useRef<HTMLSpanElement>(null);
  const timer = useRef(0);
  const [label, setLabel] = useState(COPY_IDLE);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        gsap.from('[data-line]', {
          yPercent: 110,
          duration: 1.3,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: heading.current, start: 'top 85%', once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Magnetic button: it leans toward the cursor and springs back on leave.
  const onMove = contextSafe((e: PointerEvent<HTMLButtonElement>) => {
    if (!canHover() || !btn.current) return;
    const r = btn.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    gsap.to(btn.current, { x: dx * 0.22, y: dy * 0.32, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
    gsap.to(inner.current, { x: dx * 0.1, y: dy * 0.14, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
  });

  const onLeave = contextSafe(() => {
    gsap.to([btn.current, inner.current], {
      x: 0,
      y: 0,
      duration: 1.1,
      ease: 'elastic.out(1, 0.4)',
      overwrite: 'auto',
    });
  });

  const copy = async () => {
    let message = 'Copied ✓';
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      message = 'Copy blocked — select the address';
    }
    setLabel(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLabel(COPY_IDLE), 2400);

    if (canAnimate() && email.current) {
      gsap.fromTo(
        email.current,
        { scale: 1 },
        { scale: 0.94, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' },
      );
    }
  };

  return (
    <section
      id="contact"
      ref={root}
      aria-labelledby="contact-title"
      className="px-4 pb-28 pt-32 md:px-14 md:pt-40"
    >
      <span data-reveal className="mono-label mb-8 block text-mute">
        Next — say hello
      </span>

      <h2
        id="contact-title"
        ref={heading}
        className="vf-head m-0 mb-[72px] text-[15vw] uppercase leading-[0.86] md:text-[136px]"
      >
        <span className="block overflow-hidden pb-[0.04em]">
          <span data-line className="block">Let’s build</span>
        </span>
        <span className="block overflow-hidden pb-[0.04em]">
          <span data-line className="vf-wide block">something</span>
        </span>
        <span className="block overflow-hidden pb-[0.04em]">
          <span data-line className="block">people walk into.</span>
        </span>
      </h2>

      <div data-reveal data-delay="0.1" className="flex flex-wrap items-center gap-12">
        <button
          ref={btn}
          type="button"
          onClick={copy}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="cursor-pointer border-0 bg-ink p-0 text-left text-paper focus-visible:outline-offset-[6px]"
        >
          <span ref={inner} className="flex flex-col gap-3.5 px-8 py-8 md:min-w-[320px] md:px-10">
            <span className="mono-label text-accent" aria-live="polite">
              {label}
            </span>
            <span
              ref={email}
              className="vf-mail break-all text-3xl leading-none md:text-[40px]"
            >
              {profile.email}
            </span>
          </span>
        </button>

        <nav aria-label="Elsewhere" className="mono-label flex flex-col gap-1">
          {profile.links.map((l) =>
            isRealLink(l.href) ? (
              <a key={l.label} href={l.href} className="link-u" target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ) : (
              <span key={l.label} className="py-3 opacity-60">
                {l.label} ↗ [link]
              </span>
            ),
          )}
        </nav>
      </div>
    </section>
  );
}
