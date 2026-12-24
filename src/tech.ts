import { icons, height, width } from '@iconify-json/logos/icons.json';
import { siExpress, siLeaflet } from 'simple-icons';

interface Logo { body: string; viewBox: string; fill?: string }

// Full colour logos, browsable at icon-sets.iconify.design/logos
const colour = (name: keyof typeof icons, fill?: string): Logo => {
  const icon: { body: string; width?: number; height?: number } = icons[name];
  return { body: icon.body, viewBox: `0 0 ${icon.width ?? width} ${icon.height ?? height}`, fill };
};
// One colour logos, for those missing above
const single = (icon: { path: string; hex: string }, fill = `#${icon.hex}`): Logo => ({
  body: `<path d="${icon.path}"/>`,
  viewBox: '0 0 24 24',
  fill,
});

// Names as written in the projects. Add one here to give it a logo.
// Black logos use the text colour, so they stay visible in the dark theme.
const logos: Record<string, Logo> = {
  DeepSeek: colour('deepseek-icon'),
  Express: single(siExpress, 'currentColor'),
  Fastify: colour('fastify-icon', 'currentColor'),
  JavaScript: colour('javascript'),
  Leaflet: single(siLeaflet),
  PostgreSQL: colour('postgresql'),
  Python: colour('python'),
  PyTorch: colour('pytorch-icon'),
  Qwen3: colour('qwen-icon'),
  React: colour('react'),
  'Tailwind CSS': colour('tailwindcss-icon'),
  TypeScript: colour('typescript-icon'),
  Vue: colour('vue'),
};

const names = Object.keys(logos).sort((a, b) => b.length - a.length);
const mention = new RegExp(`\\b(${names.join('|')})\\b`, 'g');

const withLogo = (name: string) => {
  const { body, viewBox, fill = '#000' } = logos[name];
  return `<span class="tech"><svg viewBox="${viewBox}" fill="${fill}" aria-hidden="true">${body}</svg>${name}</span>`;
};

// Puts a logo before every technology named in the text of some HTML, leaving tags alone.
export const addLogos = (html: string) =>
  html
    .split(/(<[^>]+>)/)
    .map((part) => (part.startsWith('<') ? part : part.replace(mention, withLogo)))
    .join('');
