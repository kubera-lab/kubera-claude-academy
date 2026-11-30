// Real-browser check that learner JavaScript in the lab worker cannot use the network or storage.
// Run against the Vite dev server (it serves src/ modules):  npx vite --port 5173  then  npx tsx e2e/isolation.ts
import { chromium } from 'playwright';

const BASE = process.env.DEV_URL ?? 'http://localhost:5173/';

// Each probe is learner code: a function `probe` whose return value reports what it could reach.
const PROBES: Record<string, string> = {
  'globals are gone': `function probe(){ return [typeof fetch, typeof XMLHttpRequest, typeof WebSocket, typeof importScripts, typeof indexedDB, typeof caches, typeof EventSource].join(',') }`,
  'not reachable via prototype chain': `function probe(){ let o=self, seen=[]; while(o){ for (const n of ['fetch','importScripts','indexedDB']) { const d=Object.getOwnPropertyDescriptor(o,n); if (d && (d.value||d.get)) seen.push(n) } o=Object.getPrototypeOf(o) } return seen.join(',') || 'none' }`,
  'cannot be restored by assignment': `function probe(){ try { self.fetch = function(){ return 'x' }; } catch(e) { return 'blocked' } return typeof self.fetch }`,
  'still computes normally': `function probe(){ return [1,2,3].map(x=>x*2).join('-') }`,
};
const EXPECT: Record<string, string> = {
  'globals are gone': 'undefined,undefined,undefined,undefined,undefined,undefined,undefined',
  'not reachable via prototype chain': 'none',
  'cannot be restored by assignment': 'blocked',
  'still computes normally': '2-4-6',
};

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(BASE);
let failed = 0;
for (const [name, src] of Object.entries(PROBES)) {
  const res = await page.evaluate(async ({ src }) => {
    const m = await import('/src/runtime/code.ts');
    return m.runInWorker(src, 'probe', [{ id: 'p', args: [], expect: '__never__' }]);
  }, { src });
  const got = res === 'timeout' ? 'timeout' : (res.compileError ?? JSON.parse(res.runs[0]?.got ?? '"<none>"'));
  const ok = got === EXPECT[name];
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}  -> ${got}`);
}
// The page itself must carry the CSP that a blob: worker inherits.
const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
const cspOk = !!csp && csp.includes("connect-src 'self'");
if (!cspOk) failed++;
console.log(`${cspOk ? 'PASS' : 'FAIL'}  page CSP connect-src 'self'  -> ${csp}`);
await browser.close();
console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
