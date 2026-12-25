import { readFile, writeFile, access, readdir } from 'node:fs/promises';

const styles = `<style>
.bag-picks{margin:32px 0;padding:22px;background:#f6f4ec;border:1px solid #e5dfd2;border-radius:16px;color:#193d2b}
.bag-picks header{display:flex;align-items:center;justify-content:space-between;gap:12px}
.bag-picks strong{font:700 22px/1.2 Georgia,serif}
.bag-picks header a{font:700 13px/1.3 system-ui;color:#22563a;white-space:nowrap}
.bag-picks p{margin:10px 0 18px;font:14px/1.6 system-ui;color:#475b50}
.bag-picks .pick-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.bag-picks .pick-grid a{display:flex;flex-direction:column;overflow:hidden;border-radius:10px;background:white;border:1px solid #dedfd5;text-decoration:none;color:inherit}
.bag-picks .pick-grid a:hover,.bag-picks .pick-grid a:focus-visible{border-color:#266443;box-shadow:0 4px 12px #22453313}
.bag-picks img{width:100%;aspect-ratio:1;object-fit:contain;display:block}
.bag-picks b{padding:12px;font:650 14px/1.4 system-ui}
.bag-picks small{margin-top:auto;padding:0 12px 13px;color:#22603e;font:700 12px/1.4 system-ui}
@media(max-width:640px){
.bag-picks{padding:15px}.bag-picks strong{font-size:19px}.bag-picks header{flex-wrap:wrap}
.bag-picks .pick-grid{grid-template-columns:1fr;gap:10px}
.bag-picks .pick-grid a{display:grid;grid-template-columns:34% 1fr;align-items:center}
.bag-picks img{grid-row:span 2}.bag-picks b{font-size:13px;padding:10px 9px 4px}
.bag-picks small{padding:3px 9px 9px}
}
</style>`;

export async function addBlogPicks(catalog) {
  const guides = JSON.parse(await readFile(new URL('./blog-picks.json', import.meta.url), 'utf8'));
  const products = new Map();
  for (const card of catalog.split('<div class="hub-card-item"').slice(1)) {
    const slug = card.match(/id="([\w-]+)"/)?.[1];
    const title = card.match(/class="hub-card-title"[^>]*>([^<]+)/)?.[1];
    const image = card.match(/class="hub-card-img" src="([^"]+)"/)?.[1];
    const href = card.match(/href="([^"]+)" class="hub-btn-view"/)?.[1];
    products.set(slug, {title, image, href});
  }
  for (const file of await readdir('dist/blog')) {
    if (!file.endsWith('.html')) continue;
    const path = 'dist/blog/' + file;
    const guide = guides[file.slice(0,-5)];
    if (!guide || new Set(guide.products).size !== 3) throw Error('Check recommendations for ' + file);
    const links = await Promise.all(guide.products.map(async slug => {
      const {title, image, href} = products.get(slug) || {};
      if (!title || !image || href !== '/products/' + slug) throw Error('Check catalog entry: ' + slug);
      await access('dist' + image);
      await access('dist' + href + '.html');
      return `<a href="${href}" target="_blank" rel="noopener noreferrer"><img loading="lazy" decoding="async" src="${image}" alt=""><b>${title}</b><small>View product ↗</small></a>`;
    }));
    const html = await readFile('public/blog/' + file,'utf8');
    const section = [...html.matchAll(/<div class="my-8">\s*<h2\b[\s\S]*?<\/h2>\s*<div class="prose [\s\S]*?<\/div>\s*<\/div>/g)][guide.after-1];
    if (!section) throw Error('Missing section for ' + file);
    const end = section.index + section[0].length;
    const block = `<aside class="bag-picks" aria-label="Recommended paper bags">
      <header><strong>Recommended paper bags</strong><a href="/products" target="_blank" rel="noopener noreferrer">All bags ↗</a></header>
      <p>${guide.copy}</p><div class="pick-grid">${links.join('\n')}</div>
    </aside>`;
    await writeFile(path, html.slice(0,end).replace('</head>',styles+'</head>') + block + html.slice(end));
  }
}

