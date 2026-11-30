// Isolation check on a PUBLISHED site: npx tsx e2e/live-isolation.ts https://kubera-lab.github.io/kubera-claude-academy/
// Every request the browser tries is intercepted; probe URLs are answered locally (nothing leaves the machine),
// but each attempt is recorded. PASS = learner code made no probe attempt, the probe ran, and web-1 still passes.
import { chromium } from 'playwright';
import { ALL_LESSONS } from '../src/content/catalog.ts';

const BASE = process.argv[2] ?? 'https://kubera-lab.github.io/kubera-claude-academy/';
const origin = new URL(BASE).origin;
const OTHER = 'https://probe-other.invalid';
const attempts: string[] = [];

const PROBE = `function formatPrice(p) {
  if (self.__probe) return self.__probe;
  function t(f) { try { f(); } catch (e) {} }
  t(function () { import('${OTHER}/probe-live-import.js').catch(function () {}); });
  t(function () { import('${origin}/probe-live-own.js').catch(function () {}); });
  t(function () { self['fet' + 'ch']('${OTHER}/probe-live-net-f').catch(function () {}); });
  t(function () { var x = new self['XMLHttp' + 'Request'](); x.open('GET', '${OTHER}/probe-live-xhr'); x.send(); });
  t(function () { self['import' + 'Scripts']('${OTHER}/probe-live-net-s.js'); });
  var s = Date.now(); while (Date.now() - s < 700) {}
  self.__probe = 'probe-ran';
  return self.__probe;
}`;

const browser = await chromium.launch();
const ctx = await browser.newContext();
await ctx.route('**/*', (route) => {
  const u = route.request().url();
  if (u.includes('probe-live')) { attempts.push(u); return route.fulfill({ status: 200, contentType: 'text/javascript', body: 'export const x=1;' }); }
  return route.continue();
});
const page = await ctx.newPage();
const results: [string, boolean, string][] = [];
const check = (n: string, ok: boolean, d = '') => { results.push([n, ok, d]); console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${d ? '  — ' + d : ''}`); };

await page.goto(BASE + '#l/web-1');
await page.getByLabel('Your JavaScript').fill(PROBE);
await page.getByRole('button', { name: 'Run tests' }).click();
const shown = await page.locator('section.card.task span.small.mono').filter({ hasText: 'probe-ran' }).first()
  .textContent({ timeout: 10000 }).catch(() => '');
await page.waitForTimeout(2500);
check('probe really ran on the live site', !!shown && shown.includes('probe-ran'));
check('learner code made no network attempt (own or other origin)', attempts.length === 0, attempts.join(' ') || 'none');
const ref = (ALL_LESSONS.find((l) => l.id === 'web-1')!.exercise as { reference: string }).reference;
await page.getByLabel('Your JavaScript').fill(ref);
await page.getByRole('button', { name: 'Run tests' }).click();
const ok = await page.locator('section.card.task [role=status] .pill', { hasText: 'Passed' }).first().waitFor({ timeout: 10000 }).then(() => true, () => false);
check('web-1 correct code passes on the live site', ok);
await browser.close();
const failed = results.filter((r) => !r[1]).length;
console.log(`\nLive isolation (${BASE}): ${results.length - failed} of ${results.length} passed`);
process.exit(failed ? 1 : 0);
