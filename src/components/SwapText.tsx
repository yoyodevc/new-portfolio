// Text that turns italic on hover without a jump. Fraunces ships its italic as a separate
// font, not as an axis, so the browser can only snap between the two. Instead each word is
// drawn twice, upright (the real text) and italic (a CSS ::after copy from data-t, so page
// text, copy-paste and screen readers see the word once), stacked in one grid cell: hover
// crossfades them while the upright leans forward and the italic straightens up, and since
// both copies always take up space, nothing around them moves. CSS: "Hover italic" in styles.css.
import { Fragment, type CSSProperties } from 'react';
import Txt from './Txt.tsx';

export default function SwapText({ text }: { text: string }) {
  if (text.includes('[TODO')) return <Txt text={text} />;
  return (
    <span className="swap">
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="swap-w" data-t={w} style={{ '--w': i } as CSSProperties}><span>{w}</span></span>
        </Fragment>
      ))}
    </span>
  );
}
