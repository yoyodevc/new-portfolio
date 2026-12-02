// Phone screenshots side by side on a dark stage. The images already include the phone frame.
type Shot = { src: string; alt: string; width?: number; height?: number };

export default function Phones({ shots, caption, figure }: { shots: Shot[]; caption: string; figure?: string }) {
  return (
    <figure className="phones">
      <div className="phones-stage">
        {shots.map((s) => (
          <img key={s.src} src={s.src} alt={s.alt} width={s.width ?? 696} height={s.height ?? 1299} loading="lazy" decoding="async" />
        ))}
      </div>
      <figcaption>{figure && <span>{figure}. </span>}{caption}</figcaption>
    </figure>
  );
}
