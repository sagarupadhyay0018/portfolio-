import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
let html = await readFile(resolve(dist, 'index.html'), 'utf8');
const links = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)];
for (const [tag, href] of links) {
  const cssPath = resolve(dist, '.' + href);
  let css = await readFile(cssPath, 'utf8');
  for (const match of [...css.matchAll(/url\(([^)]+)\)/g)]) {
    const url = match[1].replace(/^['"]|['"]$/g, '');
    if (url.startsWith('data:') || url.startsWith('http')) continue;
    const asset = url.startsWith('/') ? resolve(dist, '.' + url) : resolve(dirname(cssPath), url);
    const mime = { '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }[extname(asset)] || 'application/octet-stream';
    css = css.replace(match[0], 'url(data:' + mime + ';base64,' + (await readFile(asset)).toString('base64') + ')');
  }
  html = html.replace(tag, '<style>' + css + '</style>');
}
html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<link\b[^>]*rel="preload"[^>]*>/gi, '');
html = html.replace('</body>', `<script>
(() => {
  const buttons = [...document.querySelectorAll('[data-project]')];
  const diagrams = [...document.querySelectorAll('[data-project-diagram]')];
  const field = name => document.querySelector('[data-project-' + name + ']');
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    const project = JSON.parse(button.dataset.project);
    field('name').replaceChildren(document.createTextNode(project.name), Object.assign(document.createElement('span'), { textContent: '.' }));
    field('index').textContent = 'PROJECT TELEMETRY / 0' + (index + 1);
    field('category').textContent = project.category;
    field('description').textContent = project.description;
    field('stack').textContent = project.stack;
    field('link').href = project.url;
    field('figure').textContent = 'FIG. 0' + (index + 1) + ' / SCHEMATIC';
    diagrams.forEach((diagram, i) => { diagram.hidden = i !== index; });
    buttons.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === index));
      b.classList.toggle(b.dataset.selectedClass, i === index);
    });
  }));
  const menu = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('primary-nav');
  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle(nav.dataset.openClass, open);
    menu.innerHTML = open ? 'Close <span>×</span>' : 'Menu <span>+</span>';
  };
  menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav?.addEventListener('click', () => setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  const hero = document.getElementById('home');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  hero?.addEventListener('pointermove', e => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--pointer-x', ((e.clientX-r.left)/r.width-.5)*22 + 'px');
    hero.style.setProperty('--pointer-y', ((e.clientY-r.top)/r.height-.5)*16 + 'px');
  });
  hero?.addEventListener('pointerleave', () => { hero.style.removeProperty('--pointer-x'); hero.style.removeProperty('--pointer-y'); });
  const scroll = () => {
    const range = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--progress', range > 0 ? scrollY/range : 0);
    if (!reduced) hero?.style.setProperty('--recede', Math.min(scrollY/Math.max(1,innerHeight),1)*.06);
  };
  addEventListener('scroll', scroll, {passive:true}); scroll();
  if (!reduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.dataset.visible = 'true'; observer.unobserve(e.target); }
    }), {threshold:.12});
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
  }
})();
</script></body>`);
const target = resolve(root, '..', 'portfolio-preview.html');
await writeFile(target, html, 'utf8');
console.log('Preview ready: ' + target);
