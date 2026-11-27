import {mkdir, readFile, writeFile} from 'node:fs/promises';

const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8'],
  '/assets/codex.jpg': ['assets/codex.jpg', 'image/jpeg'],
  '/assets/claude.jpg': ['assets/claude.jpg', 'image/jpeg']
};
const assets = Object.fromEntries(await Promise.all(Object.entries(files).map(async ([route, [path, type]]) => [
  route, {type, bytes: route === '/' ?
    Buffer.from((await readFile(path, 'utf8')).replace('</nav>', '</nav><a class="hosted-signout" href="/session/signout" target="_top">Se déconnecter</a>')).toString('base64') :
    (await readFile(path)).toString('base64')}
])));
await mkdir('dist/server', {recursive: true});
await writeFile('dist/server/index.js',
  'const assets = ' + JSON.stringify(assets) + ';\n' + await readFile('web/worker.mjs', 'utf8'));
