import GithubSlugger from 'github-slugger';
import { useEffect, useMemo, useState } from 'react';
import Art from '../components/Art.tsx';
import Screenshot from '../components/Screenshot.tsx';
import Txt from '../components/Txt.tsx';
import { work, type Work } from '../lib/work.ts';
import Arrow from '../components/Arrow.tsx';
import PillLink, { byKind, pillKind } from '../components/PillLink.tsx';

const pad = (n: number) => String(n).padStart(2, '0');

function Contents({ headings }: { headings: string[] }) {
  const items = useMemo(() => {
    const slugger = new GithubSlugger();
    return headings.map((text) => ({ text, id: slugger.slug(text) }));
  }, [headings]);
  const [active, setActive] = useState('');
  useEffect(() => {
    // The current section is the last heading above the upper third of the screen.
    const update = () => {
      let current = '';
      for (const { id } of items) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight / 3) current = id;
      setActive(current);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    return () => removeEventListener('scroll', update);
  }, [items]);
  return (
    <nav className="toc" aria-labelledby="toc-title">
      <h2 id="toc-title">Contents</h2>
      <ol>
        {items.map((h, i) => (
          <li key={h.id}>
            <a href={`#${h.id}`} aria-current={active === h.id ? 'location' : undefined}><span aria-hidden="true">{pad(i + 1)}</span>{h.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function CaseStudy({ study }: { study: Work }) {
  const index = work.indexOf(study);
  const next = work[(index + 1) % work.length];
  const { Body } = study;
  return (
    <article className="case" data-project={study.id}>
      <div className="progress" aria-hidden="true" />
      <header className="case-hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap">
          <div className="case-top">
            <a className="back" href="/#work"><Arrow size={16} /> <span>Back to selected work</span></a>
            <p className="num" aria-hidden="true">{pad(index + 1)} <span>/ {pad(work.length)}</span></p>
          </div>
          <h1>{study.title}</h1>
          <p className="lede">{study.summary}</p>
          {!!study.links?.length && (
            <p className="pbtn-row case-actions">
              {byKind(study.links).map((l) => <PillLink key={l.label} href={l.href} name={study.title} size="lg" label={pillKind(l.href) === 'code' ? undefined : l.label.replace(/^Demo: /, 'Demo ')} />)}
            </p>
          )}
          <dl className="case-meta">
            <div>
              <dt>Role</dt>
              <dd>{study.role}{study.roleNote && <span className="role-note"> <Txt text={study.roleNote} /></span>}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd><Txt text={study.timeline} /></dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>
                <ul className="tags">{study.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              </dd>
            </div>
          </dl>
        </div>
        <div className="wrap">
          <div className="stage case-stage" data-spot><Art id={study.id} /></div>
        </div>
      </header>

      <div className="case-body wrap">
        {study.headings.length > 1 && <Contents headings={study.headings} />}
        <div className="prose">
          <Screenshot {...study.screenshot} figure="Fig. 1" />
          <Body />
        </div>
      </div>

      <a className="next" data-project={next.id} href={`/work/${next.id}`}>
        <span className="wrap next-in">
          <small>Next case study</small>
          <strong>{next.title} <Arrow size={64} /></strong>
          <span className="next-sum">{next.summary}</span>
        </span>
      </a>
    </article>
  );
}
