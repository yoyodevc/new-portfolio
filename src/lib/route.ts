// Every page is a real document (prerendered at build), so routing is just the pathname.
import { site } from './site.ts';
import { work, type Work } from './work.ts';

type Route = { path: string; title: string; description: string; view: 'home' | 'now' | 'study' | 'missing'; study?: Work };

export function route(pathname: string): Route {
  const path = pathname.replace(/\/index\.html$|\/$/, '') || '/';
  const study = work.find((w) => path === `/work/${w.id}`);
  if (study) return { path, study, view: 'study', title: `${study.title} | ${site.name}`, description: study.summary };
  if (path === '/') return { path, view: 'home', title: site.title, description: site.description };
  if (path === '/now') return { path, view: 'now', title: `Now | ${site.name}`, description: 'What John Fredrick Lim is working on and learning right now.' };
  return { path, view: 'missing', title: `Page not found | ${site.name}`, description: site.description };
}
