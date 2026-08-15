import { cp, mkdir, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist');
for (const f of ['index.html','style.css','game.js','README.md']) await cp(f, `dist/${f}`);
await cp('assets', 'dist/assets', { recursive: true });
