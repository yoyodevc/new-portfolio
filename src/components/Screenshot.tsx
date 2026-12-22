// Frame with numbered callouts and a caption. Without `src` it is a labelled placeholder.
import Txt from './Txt.tsx';
import type { Callout } from '../lib/work.ts';

type Props = { src?: string; caption: string; callouts?: Callout[]; figure?: string; width?: number; height?: number };

export default function Screenshot({ src, caption, callouts = [], figure, width = 1600, height = 1000 }: Props) {
  const alt = caption.replace(/\[TODO[^\]]*\]/g, '').trim() || 'Screenshot placeholder';
  return (
    <figure className="shot">
      <div className="frame">
        {src ? (
          <a className="zoom" href={src} target="_blank" rel="noopener" title="Open full size">
            <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
            <span className="visually-hidden"> (opens full size in a new tab)</span>
          </a>
        ) : (
          <div className="placeholder" role="img" aria-label="Screenshot placeholder, image not added yet">
            <strong>Screenshot placeholder</strong>
            <mark className="todo">[TODO: add image]</mark>
          </div>
        )}
        {callouts.map((c, i) => (
          <span className="pin" key={i} style={{ left: `${c.x}%`, top: `${c.y}%` }} aria-hidden="true">{i + 1}</span>
        ))}
      </div>
      <figcaption>
        {figure && <span>{figure}. </span>}<Txt text={caption} />
        {callouts.length > 0 && <ol>{callouts.map((c, i) => <li key={i}><Txt text={c.label} /></li>)}</ol>}
      </figcaption>
    </figure>
  );
}
