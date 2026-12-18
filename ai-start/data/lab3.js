// «Лаборатория KUBERA», курс 3: «Claude: от новичка до автоматизации с ИИ» (Claude: From Beginner to AI Automation).
// 15 уроков. Собственный текст KUBERA; темы взяты только из публичного списка тем рекламы, платные материалы не использовались.
// Факты о возможностях и тарифах Claude сверены с официальными страницами в день CHECKED (ссылки в refs каждого урока).
// Тарифы и возможности меняются: в каждом уроке есть оговорка caveat.
// Все примеры на учебных (выдуманных) данных: учебная мебельная фабрика, учебный реестр недвижимости, локальная модель.
//
// Формат исходника: в вопросе ok — верный вариант, no — три неверных. build() ставит верный вариант на место key[i],
// и на выходе получается тот же формат, что в lab1.js и lab2.js: { q, o: [[текст, объяснение] x4] }.
import { PART1 } from './lab3-part1.js?v=5578c253a2';
import { PART2 } from './lab3-part2.js?v=5578c253a2';
import { PART3 } from './lab3-part3.js?v=5578c253a2';

export const CHECKED = '2026-12-09';

export function build(d) {
  const out = { id: d.id, minutes: d.minutes, area: d.area, key: d.key, refs: d.refs };
  for (const lang of ['ru', 'en']) {
    const s = d[lang];
    out[lang] = {
      ...s,
      quiz: s.quiz.map((q, i) => {
        const o = q.no.slice();
        o.splice(d.key[i], 0, q.ok);
        return { q: q.q, o };
      }),
    };
  }
  return out;
}

export const LAB3 = { id: 'k3', checked: CHECKED, lessons: [...PART1, ...PART2, ...PART3].map(build) };
