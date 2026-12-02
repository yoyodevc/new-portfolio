// Wraps every "[TODO: ...]" in MDX/Markdown content in <mark class="todo"> so
// unfinished copy stays visible on the page until it is filled in.
const RE = /\[TODO[^\]]*\]/g;

function splitText(value) {
  const out = [];
  let last = 0;
  for (const m of value.matchAll(RE)) {
    if (m.index > last) out.push({ type: 'text', value: value.slice(last, m.index) });
    out.push({
      type: 'element',
      tagName: 'mark',
      properties: { className: ['todo'] },
      children: [{ type: 'text', value: m[0] }],
    });
    last = m.index + m[0].length;
  }
  if (last < value.length) out.push({ type: 'text', value: value.slice(last) });
  return out;
}

function walk(node) {
  if (!node.children) return;
  const next = [];
  for (const child of node.children) {
    if (child.type === 'text' && RE.test(child.value)) {
      RE.lastIndex = 0;
      next.push(...splitText(child.value));
    } else {
      RE.lastIndex = 0;
      walk(child);
      next.push(child);
    }
  }
  node.children = next;
}

export function rehypeTodo() {
  return (tree) => walk(tree);
}
