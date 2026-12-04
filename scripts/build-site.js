const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'dist');

const FILES = ['index.html', 'robots.txt', 'sitemap.xml', '_redirects'];
const DIRS = ['assets', 'css', 'js', 'content'];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

FILES.forEach((file) => {
  const from = path.join(ROOT, file);
  if (fs.existsSync(from)) fs.copyFileSync(from, path.join(OUT, file));
});

DIRS.forEach((dir) => {
  const from = path.join(ROOT, dir);
  if (fs.existsSync(from)) fs.cpSync(from, path.join(OUT, dir), { recursive: true });
});

console.log('Built site into ' + path.relative(ROOT, OUT));
