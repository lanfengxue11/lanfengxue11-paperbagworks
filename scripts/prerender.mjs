import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';

// Pre-fill both static catalog routes from the same cards before JavaScript runs.
const catalog = await readFile('public/products.html', 'utf8');
const cards = [...catalog.matchAll(/<div\b[^>]*\bclass="hub-card-item"[^>]*>/g)].map(([tag]) => ({
  category: tag.match(/\bdata-category="([^"]+)"/)?.[1],
  type: tag.match(/\bdata-type="([^"]+)"/)?.[1],
}));
const countedCatalog = catalog.replace(
  /(<button\b[^>]*\bdata-filter="([^"]+)"[^>]*>)([^<]*?)(?: \(\d+\))?(<\/button>)/g,
  (_, button, filter, label, close) => {
    const count = cards.filter(card => filter === 'all' || filter === card.category || filter === card.type).length;
    return button + label + ' (' + count + ')' + close;
  },
);

// Use native product links for the entire image, including its badges.
const linkedCatalog = countedCatalog.replace(
  /(<div class="hub-card-item"[^>]*\bid="([\w-]+)"[^>]*>\s*)<div class="hub-card-media"[^>]*>([\s\S]*?)<\/div>(\s*<div class="hub-card-body")/g,
  (_, start, slug, media, body) =>
    start + '<a class="hub-card-media" target="_blank" rel="noopener" style="display:block;text-decoration:none" href="/products/' +
    slug + '">' + media + '</a>' + body
).replace('.hub-card-img {', '.hub-card-media > * { pointer-events:none; }\n    .hub-card-img {')
 .replace('/assets/catalogue/catalog.js"', '/assets/catalogue/catalog.js?v=links1"');
for (const file of ['dist/products.html', 'dist/products/index.html']) {
  await writeFile(file, linkedCatalog);
}

// Emit the same initial React view as HTML so content is available before JavaScript.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { App } = await server.ssrLoadModule('/src/main.jsx');
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
  for (const file of ['index.html', 'factory.html']) {
    let markup = renderToString(React.createElement(App, { isFactory: file === 'factory.html' }));
    markup = markup.replace(/\/src\/assets\/[^"\s<>]+/g, (url) => {
      const asset = manifest[url.slice(1)];
      if (!asset) throw new Error(`Missing built asset: ${url}`);
      return `/${asset.file}`;
    });
    const page = await readFile(`dist/${file}`, 'utf8');
    if (!page.includes('<div id="root"></div>')) throw new Error('Missing root placeholder in ' + file);
    await writeFile(`dist/${file}`, page.replace('<div id="root"></div>', `<div id="root">${markup}</div>`));
    console.log(`${file} prerendered: ${Buffer.byteLength(markup)} HTML bytes`);
  }
} finally {
  await server.close();
}

// Load the paper, size and quantity selector on both product templates.
const { readdir } = await import('node:fs/promises');
for (const file of await readdir('dist/products')) {
  if (!file.endsWith('.html') || file === 'index.html') continue;
  const path = 'dist/products/' + file;
  const page = await readFile(path, 'utf8');
  if (!page.includes('pbw-config.js') && /<h1\b/i.test(page)) {
    await writeFile(path, page.replace(/<\/body>/i, '<script src="/assets/catalogue/pbw-config.js?v=2"></script></body>'));
  }
}
