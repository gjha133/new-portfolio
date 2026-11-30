import { profile } from '../data/content';
import { smoothTo } from '../lib/smoothTo';

export default function Footer() {
  return (
    <footer className="mono-label flex flex-col items-start justify-between gap-4 border-t border-ink px-4 py-6 md:flex-row md:items-center md:px-14">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <span className="text-mute">{profile.coordinates}</span>
      <a href="#top" onClick={smoothTo('#top')} className="link-u">
        Back to top ↑
      </a>
    </footer>
  );
}
