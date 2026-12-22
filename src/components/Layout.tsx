import { useEffect, useRef, useState, type ReactNode } from 'react';
import { site } from '../lib/site.ts';

const nav = [
  { href: '/#work', label: 'Work' },
  { href: '/now', label: 'Now' },
  { href: '/#contact', label: 'Contact' },
];

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

// A switch stored on <html data-*> and remembered in localStorage.
function useSetting(key: 'theme' | 'motion', on: string, off: string) {
  const [active, setActive] = useState(false);
  useEffect(() => setActive(document.documentElement.dataset[key] === on), [key, on]);
  function toggle() {
    const value = active ? off : on;
    document.documentElement.dataset[key] = value;
    try { localStorage.setItem(key, value); } catch { /* private mode */ }
    setActive(!active);
  }
  return [active, toggle] as const;
}

// Local time where John works. Rendered empty on the server so hydration matches.
export function Clock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Manila' });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 15_000);
    return () => clearInterval(t);
  }, []);
  return <span className="clock"><i aria-hidden="true" />{time || '--:--'} <span>{site.timezone.split(' ')[0]}</span></span>;
}

export default function Layout({ path, children }: { path: string; children: ReactNode }) {
  const [light, toggleTheme] = useSetting('theme', 'light', 'dark');
  const [paused, toggleMotion] = useSetting('motion', 'off', 'on');

  // Elements with data-spot get the pointer position as --mx / --my.
  useEffect(() => {
    function spot(e: PointerEvent) {
      const el = (e.target as Element).closest?.<HTMLElement>('[data-spot]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.x}px`);
      el.style.setProperty('--my', `${e.clientY - r.y}px`);
      el.style.setProperty('--px', ((e.clientX - r.x) / r.width - 0.5).toFixed(3));
      el.style.setProperty('--py', ((e.clientY - r.y) / r.height - 0.5).toFixed(3));
    }
    addEventListener('pointermove', spot, { passive: true });
    return () => removeEventListener('pointermove', spot);
  }, []);

  // The island tightens and gets a stronger shadow once the page moves.
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const onScroll = () => { if (header.current) header.current.dataset.scrolled = String(scrollY > 24); };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" ref={header}>
        <div className="island">
          <a className="brand" href="/" aria-label={`JFL, ${site.name}, home`}>JFL<span aria-hidden="true">.</span></a>
          <Clock />
          <nav aria-label="Main">
            <ul>
              {nav.map((n) => <li key={n.href}><a href={n.href} aria-current={path === n.href ? 'page' : undefined}>{n.label}</a></li>)}
            </ul>
          </nav>
          <div className="controls">
          <button type="button" className="icon-btn" aria-pressed={paused} aria-label="Pause motion" title="Pause motion" onClick={toggleMotion}>
            <Icon d={paused ? 'M8 5l11 7-11 7z' : 'M9 5v14M15 5v14'} />
          </button>
          <button type="button" className="icon-btn" role="switch" aria-checked={light} aria-label="Light theme" title="Light theme" onClick={toggleTheme}>
            <Icon d={light
              ? 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'
              : 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z'} />
          </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-row">
          <p>{site.fullName}</p>
          <Clock />
          <ul>
            <li><a href={site.github}>GitHub</a></li>
            {!site.linkedin.startsWith('[TODO') && <li><a href={site.linkedin}>LinkedIn</a></li>}
            <li><a href="/now">Now</a></li>
            <li><a href="#main">Back to top</a></li>
          </ul>
        </div>
        <p className="wordmark" aria-hidden="true">John Fredrick <em>Lim</em></p>
      </footer>
    </>
  );
}
