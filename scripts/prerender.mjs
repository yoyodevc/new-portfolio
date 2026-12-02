// Writes one real HTML file per page, plus sitemap, robots.txt and the Open Graph image.
import { Resvg } from '@resvg/resvg-js';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname } from 'node:path';
import satori from 'satori';
import { meta, paths, render } from '../dist-ssr/entry-server.js';

// [TODO: set SITE_URL in Netlify once the real domain exists]
const site = process.env.SITE_URL || process.env.URL || 'https://example.com';
const template = await readFile('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const path of [...paths, '/404']) {
  const { html, title, description } = render(path);
  const url = new URL(path, site).href;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    path === '/404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${new URL('/og.png', site)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
  ].join('\n    ');
  const file = path === '/' ? 'dist/index.html' : path === '/404' ? 'dist/404.html' : `dist${path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, template.replace('<!--head-->', () => head).replace('<!--app-->', () => html));
}

await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join('')}</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site)}\n`);

const require = createRequire(import.meta.url);
const font = (pkg, weight) => readFile(require.resolve(`@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff`));
const h = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });
const svg = await satori(
  h({ width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'space-between', background: '#0a0b12', color: '#f2f2f8', padding: '72px 80px', fontFamily: 'Instrument' }, [
    h({ fontSize: 24, color: '#9aa8ff' }, 'Developer'),
    h({ flexDirection: 'column' }, [
      h({ fontFamily: 'Bricolage', fontSize: 80, marginBottom: 28 }, meta.name),
      h({ fontSize: 34, lineHeight: 1.4, color: '#b3b6cb', maxWidth: 940 }, meta.description),
    ]),
  ]),
  { width: 1200, height: 630, fonts: [
    { name: 'Bricolage', data: await font('bricolage-grotesque', 700), weight: 400 },
    { name: 'Instrument', data: await font('instrument-sans', 400), weight: 400 },
  ] },
);
await writeFile('dist/og.png', new Resvg(svg).render().asPng());
await rm('dist-ssr', { recursive: true, force: true });
console.log(`prerendered ${paths.length + 1} pages`);
