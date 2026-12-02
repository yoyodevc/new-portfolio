import type { CSSProperties, ReactNode } from 'react';
import Arrow from '../components/Arrow.tsx';
import Art from '../components/Art.tsx';
import KineticName from '../components/KineticName.tsx';
import Particles from '../components/Particles.tsx';
import Txt from '../components/Txt.tsx';
import { education, experience, howFacts, howIWork, now, smaller, teaching } from '../lib/content.ts';
import { isTodo, site } from '../lib/site.ts';
import PillLink, { byKind } from '../components/PillLink.tsx';
import SmallerList from '../components/SmallerList.tsx';
import StackList from '../components/StackList.tsx';
import SwapText from '../components/SwapText.tsx';
import { stackGroups } from '../lib/stack.ts';
import { work } from '../lib/work.ts';

const toolCount = stackGroups.reduce((n, g) => n + g.tools.length, 0);

const [first, rest] = site.fullName.split(' N. ');
// "developer and instructor", read from the page title so there is one place to edit it.
const role = site.title.split(', ').slice(1).join(', ');
// The subject list is read out of the teaching paragraph, so there is one place to edit it.
const subjects = teaching.match(/^I taught (.+?) at /)?.[1].split(/, | and /) ?? [];
// "Now: <text>. Updated <date>." split into the card's parts; the words stay exactly as written in content.ts.
const nowMatch = now.match(/^(Now):\s*(.+?)\s*(Updated [^.]+\.)?$/);
const nowParts = nowMatch && { label: nowMatch[1], text: nowMatch[2], updated: nowMatch[3] };
const pad = (n: number) => String(n).padStart(2, '0');


function Section({ id, index, title, aside, children, className = '' }: { id: string; index: number; title: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`section wrap ${className}`} aria-labelledby={`${id}-title`}>
      <header className="sec-head">
        <span className="sec-idx" aria-hidden="true">({pad(index)})</span>
        <h2 id={`${id}-title`}>{title}</h2>
        {aside && <span className="sec-aside">{aside}</span>}
      </header>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="name">
        <div className="hero-glow" aria-hidden="true" />
        <Particles />
        <div className="wrap hero-in">
          <div className="hero-top">
            <p className="pill"><i aria-hidden="true" />Looking for full-time remote developer roles</p>
            <p className="role">{role}</p>
          </div>
          <KineticName lines={[first, `N. ${rest}`]} />
          <div className="hero-foot">
            <div className="hero-copy">
              <p className="hero-line">I build the software a state university's offices need.</p>
              <p className="cta">
                <a className="btn primary" href="#work"><span>See the work</span> <Arrow /></a>
                {isTodo(site.email)
                  ? <span className="btn">Email me <Txt text={site.email} /></span>
                  : <a className="btn" href={`mailto:${site.email}`}><span>Email me</span></a>}
              </p>
            </div>
            <a className="now-card" href="/now">
              {nowParts
                ? <>
                    <span className="now-head"><span className="now-label"><i aria-hidden="true" />{nowParts.label}</span><Arrow size={16} /></span>
                    <span className="now-text">{nowParts.text}</span>
                    {nowParts.updated && <span className="now-updated">{nowParts.updated}</span>}
                  </>
                : <span className="now-text">{now}</span>}
            </a>
          </div>
        </div>
      </section>

      <Section id="work" index={1} title="Selected work" aside={<>{pad(work.length)} projects</>}>
        <ol className="projects">
          {work.map((w, i) => (
            <li key={w.id} className="project" data-project={w.id}>
              <div className="project-info">
                <p className="num" aria-hidden="true">{pad(i + 1)} <span>/ {pad(work.length)}</span></p>
                <h3><a href={`/work/${w.id}`}><SwapText text={w.title} /></a></h3>
                <p className="lede">{w.summary}</p>
                <dl className="meta">
                  <div><dt>Role</dt><dd>{w.role}</dd></div>
                  <div><dt>Year</dt><dd><Txt text={w.year} /></dd></div>
                  <div className="wide"><dt>Stack</dt><dd>{w.stack.join(', ')}</dd></div>
                </dl>
                {!!w.links?.length && (
                  <p className="pbtn-row project-links">{byKind(w.links).map((l) => <PillLink key={l.label} href={l.href} name={w.title} />)}</p>
                )}
                <a className="link-arrow" href={`/work/${w.id}`}><span>Read the case study</span> <Arrow /><span className="visually-hidden">: {w.title}</span></a>
              </div>
              <figure className="project-figure">
                <a className="stage" href={`/work/${w.id}`} data-spot tabIndex={-1} aria-hidden="true">
                  {w.screenshot.src
                    ? <img className="stage-shot" src={w.screenshot.src} alt="" loading="lazy" decoding="async" />
                    : <Art id={w.id} />}
                  <span className="cursor-dot" />
                  <span className="cursor">Case study <Arrow size={13} /></span>
                </a>
                {!w.screenshot.src && (
                  <figcaption>Diagram, not a screenshot <mark className="todo">[TODO: add image]</mark> <Txt text={w.screenshot.caption} /></figcaption>
                )}
                {w.screenshot.src && <figcaption>{w.screenshot.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="smaller" index={2} title="Smaller things" aside={<>{pad(smaller.length)} projects</>} className="smaller">
        <SmallerList />
      </Section>

      <Section id="how" index={3} title="How I work" className="how">
        <div className="how-grid">
          <p className="statement">
            {howIWork.split(' ').map((w, i) => <span key={i} style={{ '--w': i } as CSSProperties}>{w} </span>)}
          </p>
          <ul className="facts">
            {howFacts.map((f) => (
              <li key={f.text}><strong>{f.big}</strong><span>{f.text}</span></li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="experience" index={4} title="Experience">
        <ul className="rows-cv">
          {experience.map((e) => (
            <li key={e.role}>
              <p className="when">{e.when}<br /><span>{e.place}</span></p>
              <h3>{e.role}{e.where && <span><span className="visually-hidden">, </span>{e.where}</span>}</h3>
              <p><Txt text={e.text} /></p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="stack" index={5} title="Tech stack" aside={<>{pad(toolCount)} tools</>} className="stack-sec">
        <StackList />
      </Section>

      <Section id="education" index={6} title="Education">
        <ul className="rows-cv">
          {education.map((e) => (
            <li key={e.degree}>
              <p className="when">{e.when}</p>
              <h3>{e.degree}<span><span className="visually-hidden">, </span>{e.where}</span></h3>
              <p>{e.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="teaching" index={7} title="Past teaching" className="teaching">
        <div className="teaching-grid">
          <ol className="subjects" aria-label="Subjects">
            {subjects.map((s) => <li key={s}><span><SwapText text={s} /></span></li>)}
          </ol>
          <p className="big-copy">{teaching}</p>
        </div>
      </Section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <header className="sec-head">
            <span className="sec-idx" aria-hidden="true">(08)</span>
            <h2 id="contact-title">Contact</h2>
          </header>
          <p className="looking">Looking for <em>full&#8209;time</em> remote developer roles</p>
          {!isTodo(site.email) && (
            <a className="big-mail" href={`mailto:${site.email}`}><span>{site.email}</span> <Arrow size={40} /></a>
          )}
          <dl className="contact-grid">
            <div><dt>Email</dt><dd>{isTodo(site.email) ? <Txt text={site.email} /> : <a href={`mailto:${site.email}`}>{site.email}</a>}</dd></div>
            <div><dt>GitHub</dt><dd><a href={site.github}>github.com/yoyodevc</a></dd></div>
            <div><dt>LinkedIn</dt><dd>{isTodo(site.linkedin) ? <Txt text={site.linkedin} /> : <a href={site.linkedin}>{site.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a>}</dd></div>
            <div><dt>Time zone</dt><dd>{site.timezone}</dd></div>
            <div><dt>Hours</dt><dd><Txt text={site.hours} /></dd></div>
            <div><dt>CV</dt><dd>{isTodo(site.cv) ? <Txt text={site.cv} /> : <a href={site.cv}>CV (PDF)</a>}</dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
