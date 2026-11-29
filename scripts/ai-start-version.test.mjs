import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { listFiles, versionOf, versionHtml, versionImports } from './ai-start-version.mjs';

test('метка ставится на все относительные импорты, внешние не трогаются', () => {
  const code = "import { A } from '../data/a.js';\nimport {B} from \"./b.js\";\nconst m = await import('./c.js');\nimport x from 'node:fs';";
  const out = versionImports(code, 'abc');
  assert.match(out, /'\.\.\/data\/a\.js\?v=abc'/);
  assert.match(out, /"\.\/b\.js\?v=abc"/);
  assert.match(out, /import\('\.\/c\.js\?v=abc'\)/);
  assert.match(out, /'node:fs'/);
  assert.equal(versionImports(out, 'abc'), out, 'повторный запуск не добавляет вторую метку');
});

test('метка ставится на скрипт и стили в index.html', () => {
  const html = readFileSync('ai-start/index.html', 'utf8');
  const out = versionHtml(html, 'abc');
  assert.match(out, /src="js\/app\.js\?v=abc"/);
  assert.match(out, /href="css\/style\.css\?v=abc"/);
  assert.doesNotMatch(out, /data:image\/svg\+xml[^"]*\?v=/, 'встроенная иконка не меняется');
});

test('в настоящих файлах школы не остаётся относительных импортов без метки', () => {
  for (const f of [...listFiles('ai-start/js'), ...listFiles('ai-start/data')].filter((f) => f.endsWith('.js'))) {
    const out = versionImports(readFileSync(f, 'utf8'), 'abc');
    const bare = out.match(/(?:from|import)\s*\(?\s*['"]\.{1,2}\/[^'"]+\.js['"]/g) || [];
    assert.deepEqual(bare, [], f);
  }
});

test('версия зависит от содержимого', () => {
  const files = listFiles('ai-start/data');
  assert.equal(versionOf(files), versionOf(files));
  assert.notEqual(versionOf(files), versionOf(files.slice(1)));
});
