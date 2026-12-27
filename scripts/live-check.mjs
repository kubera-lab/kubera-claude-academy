// Проверка ЖИВОГО сайта Академии в настоящем браузере: компьютер, iPhone, Android.
// Запуск: node scripts/live-check.mjs [адрес сайта]. Код выхода 1 — есть ошибка; отчёт в live-check-report.md.
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { LAB_COURSES } from '../ai-start/data/courses.js';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const BASE = (process.argv[2] || process.env.SITE_URL || 'https://kubera-lab.github.io/kubera-claude-academy/').replace(/\/?$/, '/');
const nc = `nc=${Date.now()}`;
const results = [];
const ok = (name, pass, info = '') => { results.push({ name, pass, info }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${info ? '  — ' + info : ''}`); };

async function status(url) {
  try { const r = await fetch(url, { redirect: 'follow' }); return { code: r.status, text: await r.text() }; }
  catch (e) { return { code: 0, text: String(e) }; }
}

// 1. Адреса отвечают 200 (без входа, без cookies).
const pages = [
  ['', /KUBERA Claude Academy/], ['ai-start/', /KUBERA AI START/], ['ai-start/index.html', /KUBERA AI START/],
  ['sql-wasm.wasm', null], ['ai-start/data/lab1.js', /LAB1/], ['ai-start/data/lab2.js', /LAB2/], ['ai-start/data/course1.js', /COURSE1/],
];
for (const [p, re] of pages) {
  const r = await status(`${BASE}${p}?${nc}`);
  ok(`HTTP ${BASE}${p}`, r.code === 200 && (!re || re.test(r.text)), `статус ${r.code}`);
}
// Файлы с метками версий, на которые ссылается index.html школы.
const idx = (await status(`${BASE}ai-start/?${nc}`)).text;
for (const m of idx.matchAll(/(?:src|href)="((?:js|css)\/[^"]+)"/g)) {
  const r = await status(`${BASE}ai-start/${m[1]}`);
  ok(`HTTP ai-start/${m[1]}`, r.code === 200, `статус ${r.code}`);
}
const root = (await status(`${BASE}?${nc}`)).text;
for (const m of root.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)) {
  const r = await status(`${BASE}${m[1]}`);
  ok(`HTTP ${m[1]}`, r.code === 200, `статус ${r.code}`);
}
// Старые или неверные адреса внутри Академии ведут на рабочую страницу.
// Новый адрес при каждой попытке: сеть GitHub не отдаст старую копию из кэша.
let r404;
for (let i = 1; i <= 6; i++) {
  r404 = await status(`${BASE}ai-start/lesson-that-does-not-exist-${nc}-${i}`);
  if (/kubera-claude-academy\/ai-start\//.test(r404.text)) break;
  await new Promise((done) => setTimeout(done, 10000));
}
ok('неверный адрес внутри Академии отдаёт страницу перехода', /kubera-claude-academy\/ai-start\//.test(r404.text), `статус ${r404.code}`);

// 2. Уроки открываются в браузере на компьютере, iPhone и Android.
const browser = await chromium.launch();
const profiles = [['компьютер', { viewport: { width: 1280, height: 800 } }], ['iPhone', devices['iPhone 13']], ['Android', devices['Pixel 7']]];
for (const [label, opts] of profiles) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  try {
    await page.goto(`${BASE}ai-start/#/`, { waitUntil: 'load' });
    await page.locator('.labgrid a.card').first().waitFor({ timeout: 15000 });
    const expected = LAB_COURSES.map((c) => `#/${c.id}`).sort();
    const actual = (await page.locator('.labgrid a.card').evaluateAll((links) => links.map((a) => a.getAttribute('href')))).sort();
    ok(`${label}: главная AI START, Лаборатория (${expected.length} курса)`, JSON.stringify(actual) === JSON.stringify(expected), `expected ${expected.join(', ')}; got ${actual.join(', ')}`);
    const routes = [['#/c1/c1l1', 'урок «Основы ИИ» 1', null], ...LAB_COURSES.map((c) => [`#/${c.id}`, c.title.ru, c.title])];
    for (const [hash, what, title] of routes) {
      await page.goto(`${BASE}ai-start/${hash}`, { waitUntil: 'load' });
      await page.locator('main h1').first().waitFor({ timeout: 15000 });
      const heading = (await page.locator('main h1').first().innerText()).trim();
      ok(`${label}: прямая ссылка ${hash} (${what})`, title ? [title.ru, title.en].includes(heading) : heading.length > 0);
    }
    await page.goto(`${BASE}ai-start/#/c1/c1l1`, { waitUntil: 'load' });
    for (let s = 0; s < 10 && !(await page.locator('.opt').count()); s++) await page.getByRole('button', { name: /Дальше|Next/ }).first().click();
    ok(`${label}: в уроке есть задание с вариантами ответа`, (await page.locator('.opt').count()) >= 2);
    const w = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    ok(`${label}: без горизонтальной прокрутки`, w[0] <= w[1] + 1, `${w[0]} / ${w[1]}`);
    await page.goto(`${BASE}#courses`, { waitUntil: 'load' });
    await page.locator('main h1').first().waitFor({ timeout: 15000 });
    ok(`${label}: основная академия, список курсов`, (await page.locator('main h1').first().innerText()).trim().length > 0);
    await page.goto(`${BASE}#l/sql-1`, { waitUntil: 'load' });
    await page.locator('main h1').first().waitFor({ timeout: 15000 });
    ok(`${label}: прямая ссылка на урок SQL`, true);
    await page.goto(`${BASE}ai-start/old-link-${nc}`, { waitUntil: 'load' });
    await page.waitForURL(/\/ai-start\/(#.*)?$/, { timeout: 15000 });
    ok(`${label}: старый адрес переводит на школу`, true, page.url());
    ok(`${label}: нет ошибок JavaScript`, errors.length === 0, errors.slice(0, 2).join(' | '));
  } catch (e) {
    ok(`${label}: проверка в браузере`, false, String(e.message || e).split('\n')[0]);
  }
  await ctx.close();
}
await browser.close();

const failed = results.filter((r) => !r.pass);
const md = [`# Проверка живого сайта Академии`, '', `Адрес: ${BASE}`, `Время (UTC): ${new Date().toISOString()}`, '',
  `Итог: ${failed.length ? `FAIL, ошибок: ${failed.length}` : 'PASS'} (${results.length - failed.length} из ${results.length})`, '',
  '| Проверка | Результат | Подробности |', '|---|---|---|',
  ...results.map((r) => `| ${r.name} | ${r.pass ? 'PASS' : 'FAIL'} | ${r.info.replace(/\|/g, '/')} |`)].join('\n');
writeFileSync('live-check-report.md', md + '\n');
console.log(`\n${failed.length ? 'FAIL' : 'PASS'}: ${results.length - failed.length} из ${results.length}`);
process.exit(failed.length ? 1 : 0);
