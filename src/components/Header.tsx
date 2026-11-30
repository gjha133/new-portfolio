import { smoothTo } from '../lib/smoothTo';

const links = [
  { label: 'Experience', hash: '#experience' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Contact', hash: '#contact' },
] as const;

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-6 border-b border-ink px-4 py-5 md:px-14">
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper mono-label"
      >
        Skip to content
      </a>

      <a
        href="#top"
        onClick={smoothTo('#top')}
        className="mono-label flex items-center gap-2.5 py-3 no-underline"
      >
        <span aria-hidden className="inline-block size-3 bg-accent" />
        Gautam
      </a>

      <nav aria-label="Sections" className="flex flex-wrap gap-8">
        {links.map((l) => (
          <a
            key={l.hash}
            href={l.hash}
            onClick={smoothTo(l.hash)}
            className="mono-label link-u"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
