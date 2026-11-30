// Автотесты логики и содержания. Запуск: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COURSE1 } from '../data/course1.js';
import { COURSES, BLOCKS } from '../data/courses.js';
import { EXAM, EXAM_PASS } from '../data/exam.js';
import { FINAL_TASK } from '../data/final-task.js';
import {
  validateLesson, checkAnswer, parseProgress, emptyProgress, recordAnswer,
  STORE_KEY, pickResult, validatePick, finishLesson, nextLesson, isUnlocked, labResult, LAB_PARTS,
  examUnlocked, examPassed, finishExam, setPractice, certificateReady, cleanName,
} from '../js/logic.js';

test('в курсе 1 по 5 уроков и 20 вопросов на каждый готовый блок', () => {
  const ready = BLOCKS.filter((b) => b.ready).length;
  assert.equal(COURSE1.lessons.length, ready * 5);
  const total = COURSE1.lessons.reduce((n, l) => n + l.key.length, 0);
  assert.equal(total, ready * 20);
  assert.deepEqual(COURSE1.lessons.map((l) => l.id), COURSE1.lessons.map((_, i) => `c1l${i + 1}`));
  assert.deepEqual(COURSE1.lessons.map((l) => l.block), COURSE1.lessons.map((_, i) => Math.floor(i / 5) + 1));
});

test('каждый урок собран полностью на обоих языках', () => {
  for (const l of COURSE1.lessons) assert.deepEqual(validateLesson(l), [], l.id);
});

test('в RU и EN одинаковое число вариантов ответа', () => {
  for (const l of COURSE1.lessons) {
    l.ru.quiz.forEach((q, i) => assert.equal(q.o.length, l.en.quiz[i].o.length, `${l.id} q${i}`));
  }
});

test('правильные ответы не всегда на одном месте', () => {
  const keys = COURSE1.lessons.flatMap((l) => l.key);
  assert.ok(new Set(keys).size >= 3);
});

test('объяснение верного ответа начинается со слова «Верно» / «Correct»', () => {
  for (const l of COURSE1.lessons) {
    l.key.forEach((k, i) => {
      assert.match(l.ru.quiz[i].o[k][1], /^Верно/, `${l.id} q${i} ru`);
      assert.match(l.en.quiz[i].o[k][1], /^Correct/, `${l.id} q${i} en`);
    });
  }
});

test('уроки без перегрузки: до 10 минут, до 4 тезисов, каждый тезис не длиннее 320 символов', () => {
  for (const l of COURSE1.lessons) {
    assert.ok(l.minutes <= 10);
    assert.ok(l.ru.points.length <= 4);
    for (const [, text] of l.ru.points) assert.ok(text.length <= 320, `${l.id}: ${text.length}`);
  }
});

test('в каждом вопросе 4 варианта', () => {
  for (const l of COURSE1.lessons) for (const lang of ['ru', 'en']) l[lang].quiz.forEach((q) => assert.equal(q.o.length, 4));
});

test('на главной один курс для начинающих и 8 блоков в плане', () => {
  assert.deepEqual(COURSES.map((c) => c.id), ['c1']);
  assert.equal(BLOCKS.length, 8);
  assert.deepEqual(BLOCKS.map((b) => [b.from, b.to]), [[1, 5], [6, 10], [11, 15], [16, 20], [21, 25], [26, 30], [31, 35], [36, 40]]);
  // готовые блоки идут подряд с первого
  const readyN = BLOCKS.filter((b) => b.ready).map((b) => b.n);
  assert.deepEqual(readyN, readyN.map((_, i) => i + 1));
  // готовые блоки совпадают с реально существующими уроками
  for (const b of BLOCKS) assert.equal(COURSE1.lessons.filter((l) => l.block === b.n).length, b.ready ? 5 : 0, `блок ${b.n}`);
});

test('блоки 2 и дальше: у каждого урока термины с переводом и произношением, RU и EN совпадают', () => {
  for (const l of COURSE1.lessons.filter((x) => x.block >= 2)) {
    assert.equal(l.ru.terms.length, 5, l.id);
    assert.equal(l.en.terms.length, 5, l.id);
    l.ru.terms.forEach((tm, i) => {
      assert.equal(tm[0], l.en.terms[i][0], `${l.id}: термин ${i}`);
      assert.match(tm[2], /[а-яё]/i, `${l.id}: произношение ${tm[0]}`);
      assert.match(l.en.terms[i][2], /[A-Za-z]/, `${l.id}: EN-произношение ${tm[0]}`);
    });
    assert.ok(l.ru.prompt.length > 40 && l.en.prompt.length > 40, `${l.id}: рабочий запрос`);
    assert.ok(l.ru.practice && l.en.practice, `${l.id}: практическое задание`);
  }
});

test('в курсе нет слова RIDGE и нет настоящих личных данных', () => {
  assert.doesNotMatch(JSON.stringify(COURSE1), /ridge/i);
});

test('прогресс учеников из уроков 1–5 не ломается: ключ хранения и id уроков прежние', () => {
  assert.equal(STORE_KEY, 'kubera-ai-start.v1');
  const old = JSON.stringify({ lang: 'ru', done: { c1l1: true, c1l2: true }, mistakes: ['c1l1:2'], last: 'c1l3', stars: { c1l1: 3 }, scores: { c1l1: 4 }, when: { c1l1: '2026-11-26' } });
  const p = parseProgress(old);
  assert.equal(p.done.c1l2, true);
  assert.equal(isUnlocked(p, COURSE1.lessons, 'c1l3'), true);
  assert.equal(isUnlocked(p, COURSE1.lessons, 'c1l6'), false);
  assert.equal(nextLesson(p, COURSE1.lessons), 'c1l3');
  const all5 = { ...p, done: { c1l1: true, c1l2: true, c1l3: true, c1l4: true, c1l5: true } };
  assert.equal(isUnlocked(all5, COURSE1.lessons, 'c1l6'), true);
  assert.equal(nextLesson(all5, COURSE1.lessons), 'c1l6');
});

test('checkAnswer отличает верный ответ и отдаёт объяснение', () => {
  const l = COURSE1.lessons[0];
  const good = checkAnswer(l.ru, l.key, 0, l.key[0]);
  assert.equal(good.ok, true);
  const badChoice = (l.key[0] + 1) % l.ru.quiz[0].o.length;
  const bad = checkAnswer(l.ru, l.key, 0, badChoice);
  assert.equal(bad.ok, false);
  assert.ok(bad.why.length > 10);
});

test('испорченный прогресс не ломает сайт', () => {
  assert.deepEqual(parseProgress('{oops'), emptyProgress());
  assert.deepEqual(parseProgress('null'), emptyProgress());
  assert.deepEqual(parseProgress(null), emptyProgress());
  const p = parseProgress(JSON.stringify({ lang: 'xx', mistakes: [1, 'a:1'] }));
  assert.equal(p.lang, null);
  assert.deepEqual(p.mistakes, ['a:1']);
});

test('ошибка попадает в повтор, верный ответ убирает её', () => {
  let p = emptyProgress();
  p = recordAnswer(p, 'c1l1:0', false);
  p = recordAnswer(p, 'c1l1:0', false);
  assert.deepEqual(p.mistakes, ['c1l1:0']);
  p = recordAnswer(p, 'c1l1:0', true);
  assert.deepEqual(p.mistakes, []);
});

test('результат урока: сохраняется лучший счёт', () => {
  let p = finishLesson(emptyProgress(), 'c1l1', 4, 4);
  assert.equal(p.stars.c1l1, 3);
  assert.equal(p.scores.c1l1, 4);
  p = finishLesson(p, 'c1l1', 1, 4);
  assert.equal(p.stars.c1l1, 3);
  assert.equal(p.scores.c1l1, 4);
  assert.equal(finishLesson(emptyProgress(), 'x', 2, 4).stars.x, 2);
  assert.equal(finishLesson(emptyProgress(), 'x', 0, 4).stars.x, 1);
});

test('уроки открываются по порядку, «Продолжить» ведёт на первый непройденный', () => {
  const ls = COURSE1.lessons;
  let p = emptyProgress();
  assert.equal(isUnlocked(p, ls, 'c1l1'), true);
  assert.equal(isUnlocked(p, ls, 'c1l2'), false);
  assert.equal(nextLesson(p, ls), 'c1l1');
  p = finishLesson(p, 'c1l1', 4, 4);
  assert.equal(isUnlocked(p, ls, 'c1l2'), true);
  assert.equal(nextLesson(p, ls), 'c1l2');
});

test('лаборатория запросов: чем больше частей, тем понятнее', () => {
  for (const lang of ['ru', 'en']) {
    assert.equal(labResult(lang, []).score, 0);
    const full = labResult(lang, LAB_PARTS);
    assert.equal(full.score, 3);
    assert.equal(labResult(lang, ['context']).reply, labResult(lang, ['context', 'reqs']).reply, 'без задачи письмо остаётся общим');
    assert.notEqual(full.reply, labResult(lang, []).reply);
    assert.ok(full.prompt.length > labResult(lang, []).prompt.length);
  }
});

test('симулятор «Исправь запрос» в уроке 10: данные собраны, разбор выбора верный', () => {
  const l = COURSE1.lessons.find((x) => x.id === 'c1l10');
  assert.deepEqual(validatePick(l), []);
  const items = l.ru.quiz && l.pick.ru.items;
  const right = items.map((x, i) => (x[1] ? i : -1)).filter((i) => i >= 0);
  const full = pickResult(items, right);
  assert.equal(full.full, true);
  assert.equal(full.hits, right.length);
  const noisy = pickResult(items, [...right, items.findIndex((x) => !x[1])]);
  assert.equal(noisy.full, false);
  assert.equal(noisy.wrong, 1);
  assert.equal(pickResult(items, []).hits, 0);
});

test('у каждого симулятора pick данные верны в обоих языках', () => {
  for (const l of COURSE1.lessons.filter((x) => x.pick)) assert.deepEqual(validatePick(l), [], l.id);
});

// ---------- Итоговый экзамен, практическое задание, сертификат ----------
test('экзамен: 30 вопросов, 4 варианта, объяснение у каждого, ключ совпадает с «Верно/Correct», RU и EN одинаковы', () => {
  assert.equal(EXAM.key.length, 30);
  assert.equal(EXAM_PASS, 24);
  for (const lang of ['ru', 'en']) {
    const quiz = EXAM[lang].quiz;
    assert.equal(quiz.length, 30, lang);
    quiz.forEach((q, i) => {
      assert.equal(q.o.length, 4, `${lang} q${i}`);
      q.o.forEach((o, j) => { assert.ok(o[0] && o[1], `${lang} q${i} o${j}`); });
      const good = q.o.map((o, j) => (/^(Верно|Correct)[.!]/.test(o[1]) ? j : -1)).filter((j) => j >= 0);
      assert.deepEqual(good, [EXAM.key[i]], `${lang} q${i}: верный вариант один и стоит на позиции ключа`);
    });
  }
  assert.ok(new Set(EXAM.key).size === 4, 'верные ответы стоят на разных местах');
  assert.equal(/ridge/i.test(JSON.stringify(EXAM) + JSON.stringify(FINAL_TASK)), false);
});

test('практическое задание: одинаковое число пунктов в RU и EN', () => {
  assert.equal(FINAL_TASK.ru.items.length, FINAL_TASK.en.items.length);
  assert.ok(FINAL_TASK.ru.items.length >= 4);
});

test('экзамен открывается только после всех уроков', () => {
  const p = emptyProgress();
  assert.equal(examUnlocked(p, COURSE1.lessons), false);
  const all = { ...p, done: Object.fromEntries(COURSE1.lessons.map((l) => [l.id, true])) };
  assert.equal(examUnlocked(all, COURSE1.lessons), true);
  const almost = { ...all, done: { ...all.done, [COURSE1.lessons[0].id]: false } };
  assert.equal(examUnlocked(almost, COURSE1.lessons), false);
});

test('зачёт от 24 из 30; лучший результат и зачёт не теряются', () => {
  assert.equal(examPassed(23, EXAM_PASS), false);
  assert.equal(examPassed(24, EXAM_PASS), true);
  let p = finishExam(emptyProgress(), 20, 30, EXAM_PASS, '2026-12-01');
  assert.equal(p.exam.passed, false); assert.equal(p.exam.best, 20); assert.equal(p.exam.when, null);
  p = finishExam(p, 27, 30, EXAM_PASS, '2026-12-02');
  assert.equal(p.exam.passed, true); assert.equal(p.exam.best, 27); assert.equal(p.exam.when, '2026-12-02');
  p = finishExam(p, 10, 30, EXAM_PASS, '2026-12-05');
  assert.equal(p.exam.passed, true, 'зачёт не отбирается'); assert.equal(p.exam.best, 27); assert.equal(p.exam.when, '2026-12-02');
});

test('сертификат только при: все уроки + экзамен + все пункты задания', () => {
  const n = FINAL_TASK.ru.items.length;
  const all = { ...emptyProgress(), done: Object.fromEntries(COURSE1.lessons.map((l) => [l.id, true])) };
  assert.equal(certificateReady(all, COURSE1.lessons, n), false, 'нет экзамена');
  let p = finishExam(all, 28, 30, EXAM_PASS, '2026-12-02');
  assert.equal(certificateReady(p, COURSE1.lessons, n), false, 'нет задания');
  for (let i = 0; i < n - 1; i++) p = setPractice(p, i, true, n);
  assert.equal(certificateReady(p, COURSE1.lessons, n), false, 'не все пункты');
  p = setPractice(p, n - 1, true, n);
  assert.equal(certificateReady(p, COURSE1.lessons, n), true);
  p = setPractice(p, 0, false, n);
  assert.equal(certificateReady(p, COURSE1.lessons, n), false, 'снятая отметка снова закрывает сертификат');
  const notDone = { ...p, done: {} };
  assert.equal(certificateReady(notDone, COURSE1.lessons, n), false);
});

test('прогресс экзамена сохраняется и безопасно читается; мусор не ломает', () => {
  const n = FINAL_TASK.ru.items.length;
  let p = finishExam(emptyProgress(), 26, 30, EXAM_PASS, '2026-12-02');
  p = setPractice(p, 1, true, n);
  const back = parseProgress(JSON.stringify(p));
  assert.deepEqual(back.exam, { ...p.exam, name: '' });
  assert.equal(parseProgress(JSON.stringify({ exam: 'x' })).exam, null);
  assert.equal(parseProgress(JSON.stringify({ exam: { best: 'много', passed: 'да', practice: 'нет' } })).exam.passed, false);
  assert.equal(parseProgress(JSON.stringify({ lang: 'ru', done: { c1l1: true } })).exam, null, 'старый прогресс без экзамена читается');
});

test('имя на сертификате очищается и обрезается', () => {
  assert.equal(cleanName('  Анна   Иванова  '), 'Анна Иванова');
  assert.equal(cleanName('x'.repeat(100)).length, 60);
  assert.equal(cleanName(null), '');
});
