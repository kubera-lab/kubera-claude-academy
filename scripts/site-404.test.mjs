import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync('public/404.html', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
function redirect(pathname, hash = '') {
  let to = null;
  vm.runInNewContext(script, { location: { pathname, hash, replace: (u) => { to = u; } } });
  return to;
}

test('старые адреса школы ведут в AI START, #раздел сохраняется', () => {
  assert.equal(redirect('/kubera-claude-academy/ai-start/k1'), '/kubera-claude-academy/ai-start/');
  assert.equal(redirect('/kubera-claude-academy/ai-start/old', '#/k2'), '/kubera-claude-academy/ai-start/#/k2');
  assert.equal(redirect('/kubera-claude-academy/AI-START/'), '/kubera-claude-academy/ai-start/');
});

test('прочие адреса Академии ведут на главную академии', () => {
  assert.equal(redirect('/kubera-claude-academy/courses'), '/kubera-claude-academy/');
  assert.equal(redirect('/kubera-claude-academy/old', '#l/sql-1'), '/kubera-claude-academy/#l/sql-1');
});

test('без JavaScript видны прямые ссылки', () => {
  assert.match(html, /href="\/kubera-claude-academy\/ai-start\/"/);
  assert.match(html, /href="\/kubera-claude-academy\/"/);
});
