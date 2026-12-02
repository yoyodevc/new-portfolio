// The name as the hero's one big moment: letters arrive in sequence, then get heavier
// as the pointer comes near. Screen readers get the plain name.
import { useEffect, useRef } from 'react';

export default function KineticName({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h = ref.current!;
    if (!matchMedia('(pointer: fine)').matches) return;
    const letters = [...h.querySelectorAll<HTMLElement>('.ch')];
    let frame = 0;
    // Measure every letter at the light and heavy weights, so the CSS can let a heavier letter
    // grow around its centre instead of pushing its neighbours along. Re-measured on resize.
    function pin() {
      const measure = () => letters.map((el) => getComputedStyle(el).width);
      h.classList.add('measuring');
      const light = measure();
      h.classList.add('heavy');
      const heavy = measure();
      h.classList.remove('measuring', 'heavy');
      letters.forEach((el, n) => { el.style.setProperty('--w0', light[n]); el.style.setProperty('--w1', heavy[n]); });
      h.classList.add('pinned');
    }
    let alive = true;
    const ro = new ResizeObserver(() => pin());
    document.fonts.ready.then(() => { if (alive) ro.observe(h); });
    function move(e: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off';
        for (const el of letters) {
          const r = el.getBoundingClientRect();
          const near = still ? 0 : Math.max(0, 1 - Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2) / 260);
          el.style.setProperty('--near', near.toFixed(3));
        }
      });
    }
    addEventListener('pointermove', move, { passive: true });
    return () => {
      removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
      alive = false;
      ro.disconnect();
      h.classList.remove('pinned');
    };
  }, []);

  let i = 0;
  return (
    <h1 id="name" ref={ref} className="kinetic" aria-label={lines.join(' ')}>
      {lines.map((line) => (
        <span className="line" key={line} aria-hidden="true">
          {line.split(' ').map((word, w) => (
            <span className="word" key={w}>{' '}
              {[...word].map((c, n) => <span className="ch" key={n} style={{ '--i': i++ } as React.CSSProperties}>{c}</span>)}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
