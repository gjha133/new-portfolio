import type { ArtKey, IconKey } from '../data/content';

/** Line drawings shown in the cursor-following preview on the Work list. */
export function ProjectArt({ art }: { art: ArtKey }) {
  const common = {
    viewBox: '0 0 300 170',
    width: '100%',
    height: 170,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    'aria-hidden': true,
  } as const;

  switch (art) {
    case 'gst':
      return (
        <svg {...common}>
          <rect x="10" y="10" width="280" height="150" />
          <line x1="10" y1="40" x2="290" y2="40" />
          <rect x="24" y="54" width="160" height="16" />
          <line x1="24" y1="92" x2="276" y2="92" />
          <line x1="24" y1="112" x2="240" y2="112" />
          <line x1="24" y1="132" x2="260" y2="132" />
          <circle cx="270" cy="62" r="8" />
        </svg>
      );
    case 'scanner':
      return (
        <svg {...common}>
          <rect x="105" y="6" width="90" height="158" rx="12" />
          <path d="M122 46h-8v-8M178 38h8v8M186 102v8h-8M114 102v8h8" />
          <line x1="110" y1="74" x2="190" y2="74" />
          <line x1="128" y1="138" x2="172" y2="138" />
        </svg>
      );
    case 'kiosk':
      return (
        <svg {...common}>
          <rect x="112" y="6" width="76" height="110" />
          <rect x="122" y="18" width="56" height="70" />
          <line x1="150" y1="116" x2="150" y2="156" />
          <line x1="120" y1="160" x2="180" y2="160" />
          <circle cx="150" cy="102" r="5" />
        </svg>
      );
    case 'membership':
      return (
        <svg {...common}>
          <rect x="50" y="26" width="200" height="120" rx="10" />
          <rect x="70" y="52" width="34" height="26" />
          <line x1="70" y1="104" x2="230" y2="104" />
          <line x1="70" y1="122" x2="160" y2="122" />
          <circle cx="222" cy="62" r="12" />
        </svg>
      );
    case 'web':
      return (
        <svg {...common}>
          <path d="M30 150a120 120 0 0 1 240 0" />
          <path d="M70 150a80 120 0 0 1 160 0" />
          <path d="M115 150a35 120 0 0 1 70 0" />
          <line x1="150" y1="30" x2="150" y2="150" />
          <path d="M42 108h216M66 70h168" />
          <line x1="16" y1="150" x2="284" y2="150" />
        </svg>
      );
  }
}

/** Large outline icons for the Approach panels. */
export function ApproachIcon({ icon }: { icon: IconKey }) {
  const common = {
    viewBox: '0 0 96 96',
    width: 96,
    height: 96,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    'aria-hidden': true,
  } as const;

  switch (icon) {
    case 'interfaces':
      return (
        <svg {...common}>
          <rect x="8" y="14" width="80" height="60" />
          <line x1="8" y1="28" x2="88" y2="28" />
          <line x1="36" y1="74" x2="30" y2="88" />
          <line x1="60" y1="74" x2="66" y2="88" />
        </svg>
      );
    case 'services':
      return (
        <svg {...common}>
          <ellipse cx="48" cy="20" rx="34" ry="10" />
          <path d="M14 20v56c0 5.5 15 10 34 10s34-4.5 34-10V20" />
          <path d="M14 48c0 5.5 15 10 34 10s34-4.5 34-10" />
        </svg>
      );
    case 'systems':
      return (
        <svg {...common}>
          <rect x="24" y="24" width="48" height="48" />
          <rect x="38" y="38" width="20" height="20" />
          <path d="M34 24V8M48 24V8M62 24V8M34 88V72M48 88V72M62 88V72M24 34H8M24 48H8M24 62H8M88 34H72M88 48H72M88 62H72" />
        </svg>
      );
    case 'shipping':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="8" />
          <circle cx="20" cy="76" r="8" />
          <circle cx="76" cy="48" r="8" />
          <path d="M20 28v40M20 48h24c10 0 14 0 24 0" />
        </svg>
      );
  }
}
