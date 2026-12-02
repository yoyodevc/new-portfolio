import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { route } from './lib/route.ts';
import { site } from './lib/site.ts';
import { work } from './lib/work.ts';

export const paths = ['/', '/now', ...work.map((w) => `/work/${w.id}`)];
export const meta = { name: site.fullName, description: site.description };

export function render(path: string) {
  const { title, description } = route(path);
  return { html: renderToString(<App pathname={path} />), title, description };
}
