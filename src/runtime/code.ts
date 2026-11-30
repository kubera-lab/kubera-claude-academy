// Runs learner JavaScript for real, inside a disposable Web Worker with a time limit.
// The worker has no access to the page, cookies or local storage, and is terminated after each run.
// Network and storage isolation is enforced in two layers, not by the source-text check in grade.ts:
//  1. lockDownWorkerScope() runs inside the worker before any learner code and removes network/storage
//     APIs (fetch, XMLHttpRequest, WebSocket, importScripts, indexedDB, ...) from the worker global and
//     its prototypes as non-configurable, so learner code cannot restore them;
//  2. index.html sets a Content-Security-Policy with connect-src 'self', which a blob: worker inherits,
//     so even an API that slipped through cannot reach another origin.
import { evaluateCode, type CodeRun, type CodeTest } from '../engine/grade.ts';

/** Globals a learner's code must not reach inside the worker. */
export const BLOCKED_WORKER_GLOBALS = [
  'fetch', 'XMLHttpRequest', 'WebSocket', 'WebTransport', 'EventSource', 'importScripts',
  'indexedDB', 'caches', 'BroadcastChannel', 'Request', 'Response', 'Headers',
  'Worker', 'SharedWorker', 'RTCPeerConnection', 'navigator',
] as const;

/**
 * Removes the blocked globals from `scope` and from every prototype in its chain that owns them.
 * Each one is redefined as a non-writable, non-configurable `undefined`, so it cannot be put back.
 * Self-contained on purpose: it is serialised into the worker source with Function.prototype.toString().
 */
export function lockDownWorkerScope(scope: object, names: readonly string[]): string[] {
  const blocked: string[] = [];
  for (const name of names) {
    let o: object | null = scope;
    while (o && o !== Object.prototype) {
      if (Object.prototype.hasOwnProperty.call(o, name)) {
        try {
          Object.defineProperty(o, name, { value: undefined, writable: false, configurable: false, enumerable: false });
          blocked.push(name);
        } catch {
          // already non-configurable: leave it; the CSP layer still applies
        }
      }
      o = Object.getPrototypeOf(o);
    }
  }
  return blocked;
}

const WORKER_SRC = `const lockDownWorkerScope = ${lockDownWorkerScope.toString()};
lockDownWorkerScope(self, ${JSON.stringify(BLOCKED_WORKER_GLOBALS)});
const evaluateCode = ${evaluateCode.toString()};
self.onmessage = (e) => { const d = e.data; self.postMessage(evaluateCode(d.src, d.fnName, d.tests)); };`;

export function runInWorker(src: string, fnName: string, tests: CodeTest[], timeoutMs = 2000): Promise<{ compileError?: string; runs: CodeRun[] } | 'timeout'> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }));
    const w = new Worker(url);
    const done = (v: { compileError?: string; runs: CodeRun[] } | 'timeout') => {
      clearTimeout(timer);
      w.terminate();
      URL.revokeObjectURL(url);
      resolve(v);
    };
    const timer = setTimeout(() => done('timeout'), timeoutMs);
    w.onmessage = (e) => done(e.data);
    w.onerror = (e) => { e.preventDefault(); done({ compileError: e.message || 'error', runs: [] }); };
    w.postMessage({ src, fnName, tests: tests.map(({ id, args, expect, tol }) => ({ id, args, expect, tol })) });
  });
}
