import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import rehypeSlug from 'rehype-slug';
import { rehypeTodo } from './src/lib/rehype-todo.mjs';

const md = mdx({ remarkPlugins: [remarkGfm, remarkFrontmatter, remarkMdxFrontmatter], rehypePlugins: [rehypeSlug, rehypeTodo] });
// Leave "?raw" imports alone (src/lib/work.ts reads headings from the source text).
const transform = md.transform!;
md.transform = function (code, id) {
  return id.includes("?raw") ? null : (transform as Function).call(this, code, id);
};

export default defineConfig(({ isPreview }) => ({
  // Preview serves the prerendered files as Netlify would; dev falls back to index.html for any path.
  appType: isPreview ? "mpa" : "spa",
  plugins: [
    { enforce: "pre", ...md },
    react(),
  ],
  server: { port: 5180, strictPort: true },
  preview: { port: 5181, strictPort: true },
}));
