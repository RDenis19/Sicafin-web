import { readFile, writeFile } from 'node:fs/promises';
import { URL } from 'node:url';
import { renderPages } from '../.render/render.js';

for (const { page, filename, html } of renderPages()) {
  const target = new URL(`../dist/${filename}`, import.meta.url);
  const template = await readFile(target, 'utf8');
  const marker = `<div id="root" data-page="${page}"></div>`;
  if (!template.includes(marker)) throw new Error(`No se encontró la entrada de ${page}.`);
  await writeFile(target, template.replace(marker, () => `<div id="root" data-page="${page}">${html}</div>`));
}
