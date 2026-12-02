// Renders a string, wrapping any "[TODO...]" in a visible <mark>.
export default function Txt({ text }: { text: string }) {
  return text.split(/(\[TODO[^\]]*\])/g).filter(Boolean).map((p, i) =>
    p.startsWith('[TODO') ? <mark className="todo" key={i}>{p}</mark> : p,
  );
}
