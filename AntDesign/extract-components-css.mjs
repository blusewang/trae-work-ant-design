/**
 * extract-components-css.mjs
 * Assembles components.css by extracting the @component-css marker blocks
 * from every preview/component-*.html file listed in components/index.json.
 *
 * Usage:  node extract-components-css.mjs
 */
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)));
const index = JSON.parse(await readFile(resolve(root, 'components/index.json'), 'utf8'));

const START = '/* @component-css-start */';
const END = '/* @component-css-end */';

const sections = [];
const missing = [];

for (const c of index.components) {
  const file = resolve(root, c.preview.replace('preview/', 'preview/'));
  let html;
  try {
    html = await readFile(file, 'utf8');
  } catch {
    missing.push(c.slug);
    continue;
  }
  const s = html.indexOf(START);
  const e = html.indexOf(END);
  if (s === -1 || e === -1 || e < s) {
    missing.push(c.slug);
    continue;
  }
  const body = html.slice(s + START.length, e).trim();
  sections.push(`/* ── ${c.name} ── */\n${body}`);
}

if (missing.length) {
  console.warn('⚠ marker blocks missing for: ' + missing.join(', '));
}

const out = `/* ═══════════════════════════════════════════════════════════════
   components.css — AntDesign Design System Component Definitions
   Auto-extracted from preview/component-*.html
   DO NOT EDIT MANUALLY — regenerate via extract-components-css.mjs
   ═══════════════════════════════════════════════════════════════ */

${sections.join('\n\n')}
`;

await writeFile(resolve(root, 'components.css'), out, 'utf8');
console.log(`✓ components.css written — ${sections.length} components, ${out.length} bytes`);
