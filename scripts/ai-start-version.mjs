// Метка версии для файлов KUBERA AI START в собранном сайте (только в dist, исходники не меняются).
// Браузер и GitHub Pages держат файлы в кэше до 10 минут. Без метки после обновления браузер может
// взять новый app.js и старый courses.js, и страница сломается. С меткой все файлы одной версии
// получают новые адреса и загружаются вместе.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

export function listFiles(dir) {
  return readdirSync(dir).sort().flatMap((n) => {
    const p = path.join(dir, n);
    return statSync(p).isDirectory() ? listFiles(p) : [p];
  });
}

// Короткий отпечаток содержимого: меняется, только если изменился хоть один файл.
export function versionOf(files) {
  const h = createHash('sha256');
  for (const f of files) h.update(f.replace(/\\/g, '/')).update('\0').update(readFileSync(f)).update('\0');
  return h.digest('hex').slice(0, 10);
}

// import ... from './x.js'  и  import('./x.js')  →  './x.js?v=...'
export function versionImports(code, v) {
  return code.replace(/((?:from|import)\s*\(?\s*)(['"])(\.{1,2}\/[^'"?]+\.js)\2/g, `$1$2$3?v=${v}$2`);
}

// <script src="js/app.js"> и <link href="css/style.css">  →  с ?v=...
export function versionHtml(html, v) {
  return html.replace(/((?:src|href)=")((?:js|css)\/[^"?]+\.(?:js|css))"/g, `$1$2?v=${v}"`);
}
