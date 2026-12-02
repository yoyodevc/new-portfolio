# John Fredrick Lim, portfolio

Vite, React and TypeScript. The earlier Astro version is set aside in `_astro-old/` and is not used.

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # type check, then prerendered static site in dist/
npm run preview  # http://localhost:5181
```

| What | File |
| --- | --- |
| Email, LinkedIn, CV link, hours | `src/lib/site.ts` |
| Home page copy | `src/lib/content.ts` (hero line: `src/pages/Home.tsx`) |
| Case studies | `src/content/work/*.mdx` |
| /now list | `src/pages/Now.tsx` |
| Project diagrams | `src/components/Art.tsx` |
| Particles | `src/components/Particles.tsx` |
| Colours, type, motion | `src/styles.css` |

`[TODO: ...]` text shows highlighted on the page. See `TODO.md`.

Screenshots: put the image in `public/images/<case-study>/` and set `screenshot.src` and `screenshot.caption` in the MDX file. The image then replaces the diagram on the home page.

Netlify: `netlify.toml` is set up. Set `SITE_URL` to the real address so canonical links, sitemap and the share image resolve.
