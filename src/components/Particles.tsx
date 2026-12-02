// Linked-dot field behind the hero. Decorative only: never loaded under reduced motion
// or when motion is paused, stops off screen, and the engine is a separate lazy chunk.
import { useEffect, useRef } from 'react';
import type { Container } from '@tsparticles/engine';

let ready: Promise<typeof import('@tsparticles/engine').tsParticles> | undefined;
const engine = () => (ready ??= (async () => {
  const [{ tsParticles }, { loadSlim }] = await Promise.all([import('@tsparticles/engine'), import('@tsparticles/slim')]);
  await loadSlim(tsParticles);
  return tsParticles;
})());

export default function Particles() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let container: Container | undefined;
    let run = 0;

    async function start() {
      const mine = ++run;
      container?.destroy();
      container = undefined;
      if (motion.matches || document.documentElement.dataset.motion === 'off') return;
      const tsParticles = await engine();
      if (mine !== run || !ref.current) return;
      const color = getComputedStyle(document.documentElement).getPropertyValue('--dot').trim();
      const small = innerWidth < 700;
      const loaded = await tsParticles.load({
        id: 'hero-particles',
        element: ref.current,
        options: {
          fullScreen: { enable: false },
          background: { color: 'transparent' },
          fpsLimit: 45,
          detectRetina: true,
          pauseOnBlur: true,
          pauseOnOutsideViewport: true,
          particles: {
            number: { value: small ? 26 : 70 },
            paint: { fill: { enable: true, color: { value: color } } },
            color: { value: color },
            size: { value: { min: 0.6, max: 1.8 } },
            opacity: { value: { min: 0.25, max: 0.7 } },
            links: { enable: true, color, distance: 150, opacity: 0.14, width: 0.8 },
            move: { enable: true, speed: 0.35, outModes: { default: 'out' } },
          },
          interactivity: {
            detectsOn: 'window',
            events: { onHover: { enable: !small, mode: 'grab' } },
            modes: { grab: { distance: 200, links: { opacity: 0.45 } } },
          },
        },
      });
      if (mine !== run) loaded?.destroy();
      else container = loaded;
    }

    start();
    motion.addEventListener('change', start);
    const root = new MutationObserver(start);
    root.observe(document.documentElement, { attributeFilter: ['data-theme', 'data-motion'] });
    return () => {
      run++;
      container?.destroy();
      root.disconnect();
      motion.removeEventListener('change', start);
    };
  }, []);

  return <div ref={ref} className="particles" aria-hidden="true" />;
}
