import type { MDXProps } from 'mdx/types';
import type { ComponentType } from 'react';

export type Callout = { x: number; y: number; label: string };
export type Work = {
  id: string; title: string; summary: string; role: string; roleNote?: string; timeline: string; year: string;
  stack: string[]; links?: { label: string; href?: string }[];
  screenshot: { src?: string; caption: string; callouts?: Callout[] };
  order: number; Body: ComponentType<MDXProps>; headings: string[];
};

type Mod = { default: ComponentType<MDXProps>; frontmatter: Omit<Work, 'id' | 'Body' | 'headings'> };
const mods = import.meta.glob<Mod>('../content/work/*.mdx', { eager: true });
const raw = import.meta.glob<string>('../content/work/*.mdx', { eager: true, query: '?raw', import: 'default' });

export const work: Work[] = Object.entries(mods)
  .map(([path, m]) => ({
    ...m.frontmatter,
    id: path.split('/').pop()!.replace('.mdx', ''),
    Body: m.default,
    headings: [...raw[path].matchAll(/^## (.+?)\s*$/gm)].map((h) => h[1]),
  }))
  .sort((a, b) => a.order - b.order);
