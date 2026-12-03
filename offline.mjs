// Export the existing static site as a self-contained HTML preview for sharing.
// Usage after node build.mjs: node offline.mjs /path/to/Al-Mulino-offline.html
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, extname } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = process.argv[2];
if (!output) throw new Error('Specify an output HTML path outside the source tree.');
const read = file => readFileSync(resolve(root, file), 'utf8');
const mime = { '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const toData = file => {
  const type = mime[extname(file)];
  if (!type || !file.startsWith('assets/') || file.includes('..')) throw new Error(`Unsupported asset: ${file}`);
  return `data:${type};base64,${readFileSync(resolve(root, file)).toString('base64')}`;
};
const css = ['styles.css', 'editorial.css'].map(read).join('\n').replace(/url\(['"]?(assets\/[^)'"\s]+)['"]?\)/g, (_, file) => `url('${toData(file)}')`);
const js = read('app.js').replace(/<\/script/gi, '<\\/script');
let html = read('index.html')
  .replace(/<link rel="stylesheet" href="styles\.css[^\"]*">/, `<style>${css}</style>`)
  .replace(/<link rel="stylesheet" href="editorial\.css[^\"]*">/, '')
  .replace(/<script src="app\.js[^\"]*" defer><\/script>/, '')
  .replace(/\s+srcset="[^"]*"/g, '')
  .replace(/\s+sizes="[^"]*"/g, '')
  .replace(/(src|href)="(assets\/[^\"]+)"/g, (_, attribute, file) => `${attribute}="${toData(file)}"`)
  .replace('</body>', `<script>${js}</script>\n</body>`);
if (/\b(?:src|href)="assets\//.test(html) || /<script src="app\.js|<link rel="stylesheet" href="(?:styles|editorial)\.css/.test(html)) throw new Error('Unembedded local resource');
writeFileSync(resolve(output), html);
console.log(`Created ${resolve(output)} (${Buffer.byteLength(html)} bytes).`);
