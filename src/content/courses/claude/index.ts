// Course 10: "Claude: From Beginner to AI Automation". 15 guided lessons, free, no registration.
// Topic list inspired only by a public advertisement; all content is original. Facts about Claude
// were checked against official documentation on CLAUDE_CHECKED (see ../../claudeSources.ts).
import type { Course } from '../../types.ts';
import { C1, C2, C3, C4, C5 } from './part1.ts';
import { C6, C7, C8, C9, C10 } from './part2.ts';
import { C11, C12, C13, C14, C15 } from './part3.ts';

const l = (en: string, ru: string) => ({ en, ru });

const LESSONS = [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14, C15];

export const CLAUDE_COURSE: Course = {
  id: 'claude',
  n: 10,
  guided: true,
  title: l('Claude: From Beginner to AI Automation', 'Claude: от новичка до ИИ-автоматизации'),
  level: l('Beginner to intermediate', 'От начального до среднего'),
  summary: l(
    '15 practical lessons: setup and privacy, prompting, documents, email, research, data, content, meetings, automation, Artifacts, Claude Code and GitHub, computer use, process design, advanced prompting and a capstone.',
    '15 практических уроков: настройка и приватность, промпты, документы, почта, исследования, данные, контент, встречи, автоматизация, Artifacts, Claude Code и GitHub, управление компьютером, проектирование процессов, продвинутые промпты и итоговый проект.',
  ),
  outcome: l(
    'An evidence-first AI automation design with tests, validation, audit trail and human approval, ready for a portfolio in AI Automation, AI Operations or AI Implementation.',
    'Проект ИИ-автоматизации «сначала доказательства» с тестами, проверками, журналом аудита и утверждением человеком — для портфолио в AI Automation, AI Operations или AI Implementation.',
  ),
  glossary: LESSONS.flatMap((x) => x.guide!.terms).filter((t, i, a) => a.findIndex((y) => y.en === t.en) === i)
    .map((t) => ({ term: l(t.en, t.ru), def: t.def })),
  lessons: LESSONS,
};
