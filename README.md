# Gautam — portfolio

React 19 + TypeScript + Tailwind CSS v4 + GSAP (ScrollTrigger, ScrollToPlugin), built with Vite.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to dist/
npm run preview
```

## Fill in your details

All copy is in `src/data/content.ts`. Anything in `[square brackets]` is a placeholder:
email, GitHub / LinkedIn / résumé links, each project's stack and outcome.
Put your résumé at `public/resume.pdf`.

To re-tint the site, change `--color-accent` in `src/index.css`.

## Where the motion lives

| Effect | File | GSAP |
| --- | --- | --- |
| Name rises in, rule draws, meta fades up | `components/Hero.tsx` | `timeline` + `from` |
| Letters stretch near the cursor (variable font axes) | `components/Hero.tsx` | tween on a per-letter proxy |
| Name drifts and fades on scroll | `components/Hero.tsx` | `ScrollTrigger` `scrub` |
| Marquee speeds up and reverses with scroll | `components/Marquee.tsx` | `repeat: -1` tween + `getVelocity()` |
| Rows skew with scroll speed | `components/Work.tsx` | `quickSetter` + `ScrollTrigger` |
| Preview card follows the cursor, tilts | `components/Work.tsx` | `quickTo` |
| Row accordion | `components/WorkRow.tsx` | `height: 'auto'` tween + stagger |
| Pinned horizontal "Approach" section | `components/Approach.tsx` | `pin` + `scrub` + `containerAnimation` |
| Magnetic copy-email button | `components/Contact.tsx` | `to` + `elastic.out` |
| Section reveals | `lib/useReveals.ts` | `ScrollTrigger.batch` |
| Smooth anchor scrolling | `lib/smoothTo.ts` | `ScrollToPlugin` |

Everything is wrapped in `gsap.matchMedia()`:

- `prefers-reduced-motion: reduce` gets no animation (content simply shows).
- Below 768px the Approach panels stack instead of pinning, and the cursor effects are off.
- Cursor effects only run for a mouse (`hover: hover` and `pointer: fine`).

## Notes

- Fonts (Archivo variable, JetBrains Mono) load from Google Fonts in `index.html`.
  Self-host them if you need to avoid third-party requests.
- GSAP's plugins, including ScrollTrigger, are free to use since GSAP 3.13.
