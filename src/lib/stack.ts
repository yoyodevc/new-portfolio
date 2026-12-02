// The tech stack section. Only tools named somewhere in the case studies, "Smaller things",
// experience or "How I work". Icons are from Simple Icons (CC0). Edit the groups freely.
import {
  siClaude, siDocker, siExpo, siExpress, siFirebase, siFlutter, siGithub, siJsonwebtokens, siLaravel, siLeaflet,
  siMariadb, siMongodb, siMysql, siNetlify, siNginx, siNodedotjs, siPhp, siPostgresql, siPrisma, siPwa, siReact,
  siSupabase, siThreedotjs, siTypescript, siVite,
} from 'simple-icons';

type Icon = { path: string; hex: string };
// glyph: a plain line drawing for tools with no logo in Simple Icons. It is not the brand's logo.
export type Tool = { name: string; icon?: Icon; glyph?: string };

const t = (name: string, icon?: Icon): Tool => ({ name, icon });
const g = (name: string, glyph: string): Tool => ({ name, glyph });

export const stackGroups: { label: string; tools: Tool[] }[] = [
  { label: 'Frontend', tools: [t('React', siReact), t('TypeScript', siTypescript), t('Vite', siVite), t('React Three Fiber', siThreedotjs), t('Zustand'), t('Leaflet', siLeaflet), t('PWA', siPwa)] },
  { label: 'Mobile', tools: [t('React Native', siReact), t('Expo', siExpo), t('Flutter', siFlutter)] },
  { label: 'Backend', tools: [t('Laravel', siLaravel), t('PHP', siPhp), t('Node.js', siNodedotjs), t('Express', siExpress), t('Prisma', siPrisma), t('JWT', siJsonwebtokens)] },
  { label: 'Data', tools: [t('MySQL', siMysql), t('MariaDB', siMariadb), t('PostgreSQL', siPostgresql), t('Supabase', siSupabase), t('MongoDB', siMongodb), t('Firebase', siFirebase)] },
  { label: 'Infra and tools', tools: [t('Docker', siDocker), t('NGINX', siNginx), t('Netlify', siNetlify), t('GitHub', siGithub)] },
  { label: 'AI tools', tools: [t('Claude Code', siClaude), g('ChatGPT Codex', 'M4 17l6-5-6-5M12 19h8'), g('Higgsfield', 'M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9zM18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z')] },
];

// Brand colours that would vanish on the dark page use the text colour instead;
// very light ones are darkened for the light theme.
function lum(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function toolColors(icon: Icon) {
  const l = lum(icon.hex);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(icon.hex.slice(i, i + 2), 16));
  const grey = Math.max(r, g, b) - Math.min(r, g, b) < 40;
  return {
    '--c-dark': grey && l < 0.06 ? 'var(--ink)' : l < 0.12 ? `color-mix(in srgb, #${icon.hex} 55%, #fff)` : `#${icon.hex}`,
    '--c-light': l > 0.35 ? `color-mix(in srgb, #${icon.hex} 62%, #000)` : `#${icon.hex}`,
  };
}
