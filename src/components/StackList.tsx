// The tech stack as an editorial index: each group is a numbered row of tool names set in the
// display serif. Small superscripts mark which of the selected projects a tool shipped in, in that
// project's colour; picking a project in the key lights up its tools. A toggle collapses it all to
// one compact row of icons.
import { useId, useState, type CSSProperties } from 'react';
import { stackGroups, toolColors, type Tool } from '../lib/stack.ts';
import { work } from '../lib/work.ts';

const pad = (n: number) => String(n).padStart(2, '0');
const projects = work.map((w, i) => ({ id: w.id, title: w.title, num: pad(i + 1) }));

// A tool counts as used in a project when the project's stack names it, with or without a
// version number ("React 19" is React, "React Native" is not).
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const usedIn = (tool: Tool) => {
  const re = new RegExp(`^${esc(tool.name)}( \\d[\\w.]*)?$`, 'i');
  return projects.filter((_, i) => work[i].stack.some((s) => re.test(s)));
};

const ToolIcon = ({ tool, size = 24 }: { tool: Tool; size?: number }) => (
  <span className="tool-icon" aria-hidden="true">
    {tool.icon
      ? <svg viewBox="0 0 24 24" width={size} height={size}><path d={tool.icon.path} fill="currentColor" /></svg>
      : tool.glyph
        ? <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={tool.glyph} /></svg>
        : <span className="tool-mono">{tool.name.slice(0, 2)}</span>}
  </span>
);
const colors = (tool: Tool) => (tool.icon ? (toolColors(tool.icon) as CSSProperties) : undefined);

const groups = stackGroups.map((g) => ({ ...g, tools: g.tools.map((tool) => ({ ...tool, refs: usedIn(tool) })) }));

// One chip per icon: React and React Native share a logo, so they share a chip.
const compact = (() => {
  const seen = new Map<string, Tool & { label: string }>();
  for (const tool of stackGroups.flatMap((g) => g.tools)) {
    const key = tool.icon?.path ?? tool.name;
    const hit = seen.get(key);
    if (hit) hit.label += `, ${tool.name}`;
    else seen.set(key, { ...tool, label: tool.name });
  }
  return [...seen.values()];
})();

export default function StackList() {
  const id = useId();
  const [open, setOpen] = useState(true);
  const [pinned, setPinned] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const focus = hover ?? pinned;

  return (
    <div className="stack-list" data-open={open} data-focus={focus ?? undefined}>
      <div className="stack-bar">
        {open && <span className="stack-key-label" aria-hidden="true">Shipped in</span>}
        {open && (
          <div className="stack-key" role="group" aria-label="Highlight the tools behind a project">
            {projects.map((p) => (
              <button
                key={p.id}
                type="button"
                data-project={p.id}
                aria-pressed={pinned === p.id}
                onClick={() => setPinned(pinned === p.id ? null : p.id)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(p.id)}
                onPointerLeave={() => setHover(null)}
              >
                <i aria-hidden="true" /><span className="k-num">{p.num}</span> {p.title}
              </button>
            ))}
          </div>
        )}
        <button type="button" className="stack-toggle" aria-expanded={open} aria-controls={`${id}-full`} onClick={() => { setOpen(!open); setPinned(null); setHover(null); }}>
          <span>{open ? 'Collapse' : 'Show full stack'}</span>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" />{!open && <path d="M12 5v14" />}</svg>
        </button>
      </div>

      <div className="stack-fold" id={`${id}-full`} hidden={!open}>
        <ol className="stack-groups">
          {groups.map((g, gi) => {
            const lit = focus ? g.tools.some((t) => t.refs.some((r) => r.id === focus)) : true;
            return (
              <li key={g.label} className="stack-group" data-lit={lit}>
                <h3><span className="g-idx" aria-hidden="true">{pad(gi + 1)}</span>{g.label}<span className="g-count" aria-hidden="true">{pad(g.tools.length)}</span></h3>
                <ul>
                  {g.tools.map((tool) => {
                    const hit = focus ? tool.refs.some((r) => r.id === focus) : undefined;
                    return (
                      <li key={tool.name} className="tool" style={colors(tool)} data-hit={hit} data-project={hit ? focus! : undefined}>
                        <ToolIcon tool={tool} />
                        <span className="tool-name">{tool.name}</span>
                        {tool.refs.length > 0 && (
                          <>
                            <sup className="refs" aria-hidden="true">
                              {tool.refs.map((r) => <span key={r.id} data-project={r.id}>{r.num}</span>)}
                            </sup>
                            <span className="visually-hidden"> (used in {tool.refs.map((r) => r.title).join(', ')})</span>
                          </>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>

      {!open && (
        <ul className="stack-compact">
          {compact.map((tool) => (
            <li key={tool.label} className="tool" style={colors(tool)} title={tool.label}>
              <ToolIcon tool={tool} size={22} />
              <span className="visually-hidden">{tool.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
