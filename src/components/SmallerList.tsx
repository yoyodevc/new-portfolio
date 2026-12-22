import { useEffect, useRef, useState } from 'react';
import { smaller } from '../lib/content.ts';
import { isTodo } from '../lib/site.ts';
import PillLink from './PillLink.tsx';
import SwapText from './SwapText.tsx';
import Txt from './Txt.tsx';

const pad = (n: number) => String(n).padStart(2, '0');
// Same query the CSS uses to swap phone thumbnails for the floating preview.
const PREVIEW_QUERY = '(hover: hover) and (pointer: fine) and (min-width: 56rem)';

export default function SmallerList() {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  // The preview card trails the pointer with a little lag and leans into the direction of travel.
  useEffect(() => {
    const mq = matchMedia(PREVIEW_QUERY);
    const el = preview.current;
    if (!el) return;
    let raf = 0, x = 0, y = 0, tx = 0, ty = 0, placed = false;
    const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off';
    function target(e: PointerEvent) {
      const w = el!.offsetWidth, h = el!.offsetHeight, gap = 28;
      tx = e.clientX + gap + w > innerWidth - 16 ? e.clientX - gap - w : e.clientX + gap;
      ty = Math.min(Math.max(e.clientY - h / 2, 16), innerHeight - h - 16);
      if (!placed || still()) { x = tx; y = ty; placed = true; }
    }
    function tick() {
      const k = still() ? 1 : 0.16;
      const dx = (tx - x) * k;
      x += dx; y += (ty - y) * k;
      const lean = Math.max(-7, Math.min(7, dx * 0.35));
      el!.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${lean.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) { if (mq.matches && e.pointerType === 'mouse') target(e); }
    addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  const shown = active !== null && smaller[active]?.shot ? active : null;

  return (
    <>
      <ul className="sm-list" onPointerLeave={() => setActive(null)}>
        {smaller.map((s, i) => (
          <li key={s.name} className="sm-item" data-spot onPointerEnter={() => setActive(i)} data-active={shown === i || undefined}>
            <span className="sm-idx" aria-hidden="true">{pad(i + 1)}<span> / {pad(smaller.length)}</span></span>
            <div className="sm-head">
              <h3><SwapText text={s.name} /></h3>
              <ul className="sm-stack" aria-label="Built with">
                {s.stack.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            {s.shot && (
              <a className="sm-thumb" href={s.live ?? s.repo} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                <img src={s.shot} alt="" loading="lazy" decoding="async" width={1280} height={800} />
              </a>
            )}
            <p className="sm-text">{s.text}{isTodo(s.repo) && <> <Txt text={s.repo} /></>}</p>
            {!isTodo(s.repo) && (
              <p className="sm-actions">
                {s.live && <PillLink href={s.live} name={s.name} kind="live" />}
                <PillLink href={s.repo} name={s.name} kind="code" />
              </p>
            )}
          </li>
        ))}
      </ul>
      <div className="sm-preview" ref={preview} data-on={shown !== null || undefined} aria-hidden="true">
        {smaller.map((s, i) => s.shot && (
          <img key={s.name} src={s.shot} alt="" decoding="async" data-on={shown === i || undefined} />
        ))}
        {shown !== null && smaller[shown].live && (
          <span className="sm-preview-url">{smaller[shown].live!.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
        )}
      </div>
    </>
  );
}
