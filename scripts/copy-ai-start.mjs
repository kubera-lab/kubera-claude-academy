// После сборки академии кладём школу KUBERA AI START (статичные файлы, без сборки) в dist/ai-start/
// и ставим метку версии на ссылки между файлами (см. ai-start-version.mjs).
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { listFiles, versionOf, versionHtml, versionImports } from './ai-start-version.mjs';

const src = 'ai-start';
const out = 'dist/ai-start';
const parts = ['index.html', 'css', 'js', 'data'];
mkdirSync(out, { recursive: true });
for (const p of parts) cpSync(`${src}/${p}`, `${out}/${p}`, { recursive: true });

const v = versionOf([`${src}/index.html`, ...listFiles(`${src}/css`), ...listFiles(`${src}/js`), ...listFiles(`${src}/data`)]);
writeFileSync(`${out}/index.html`, versionHtml(readFileSync(`${out}/index.html`, 'utf8'), v));
for (const f of [...listFiles(`${out}/js`), ...listFiles(`${out}/data`)].filter((f) => f.endsWith('.js'))) {
  writeFileSync(f, versionImports(readFileSync(f, 'utf8'), v));
}
console.log('KUBERA AI START copied to', out, 'version', v);
