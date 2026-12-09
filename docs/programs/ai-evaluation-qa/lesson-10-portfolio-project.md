# Lesson 10 — Portfolio project / Урок 10 — Практический проект для портфолио

Goal / Цель: complete one small, honest evaluation project that an employer can open and check. /
Выполнить один небольшой честный проект по оценке, который работодатель может открыть и проверить.

## 1. Theory (EN)

A portfolio project proves skill only if a stranger can **reproduce** it. Choose **one** of:
- **A. AI answer audit** — 20 questions about one public service, answers from one AI assistant, verdicts by your rubric (Lessons 1, 4).
- **B. Data quality check** — one small open dataset (with its licence), issues by the six dimensions (Lesson 3).
- **C. Automation test plan** — one no-code automation with 8–10 test cases, including negative and error cases (Lessons 5, 7, 8).

Deliverables (all in one public repository or folder, no personal data):
1. `README` — goal, data source with link, licence, date, what you did and **what you did not check**.
2. The test set or dataset sample (synthetic where real data is personal).
3. The rubric or rules you used, written **before** the results.
4. Results with counts ("11 of 20 accepted"), each finding with evidence.
5. A short English summary (Lesson 9) and an honest limitations section.

What makes it trustworthy: fixed rules, dated sources, counts not impressions, limitations stated, no claims beyond the evidence, and saying which parts were done with AI assistants.

## 1. Теория (RU)

Проект в портфолио доказывает навык, только если посторонний человек может его **повторить**. Выберите **один**:
- **A. Аудит ответов ИИ** — 20 вопросов об одной публичной услуге, ответы одного ИИ-ассистента, вердикты по вашей рубрике (уроки 1, 4).
- **B. Проверка качества данных** — небольшой открытый набор данных (с лицензией), проблемы по шести измерениям (урок 3).
- **C. План тестирования автоматизации** — одна no-code автоматизация и 8–10 тест-кейсов, включая негативные и случаи ошибок (уроки 5, 7, 8).

Что сдать (всё в одном публичном репозитории или папке, без личных данных):
1. `README` — цель, источник данных со ссылкой, лицензия, дата, что сделано и **что не проверялось**.
2. Тестовый набор или фрагмент данных (синтетический, если реальные данные личные).
3. Рубрика или правила, записанные **до** получения результатов.
4. Результаты с числами («11 из 20 принято»), каждая находка с доказательством.
5. Короткое резюме на английском (урок 9) и честный раздел ограничений.

Что делает проект надёжным: фиксированные правила, источники с датами, числа вместо впечатлений, названные ограничения, никаких выводов сверх доказательств и указание, какие части сделаны с помощью ИИ-ассистентов.

## 2. Terms / Термины

| English | Русский | Произношение |
|---|---|---|
| portfolio | портфолио | портфо́улиоу |
| reproducible | воспроизводимый | рипродью́сибл |
| deliverable | результат для сдачи | дили́вэрэбл |
| limitations | ограничения | лимитэ́йшнз |
| licence | лицензия | ла́йсэнс |
| summary | резюме, краткий итог | са́мэри |

## 3. Practice / Практика

Choose your project (A, B or C) and write the first 5 lines of its README: goal, source + link, licence, date, one thing you will **not** check. / Выберите проект (A, B или C) и напишите первые 5 строк его README: цель, источник и ссылка, лицензия, дата, одна вещь, которую вы **не** проверяете.

<details><summary>Example / Пример</summary>

The README is written in English, as in a real portfolio. / README пишется на английском, как в настоящем портфолио.

```
Goal: check 20 AI answers about Merton bin collections against the official council pages.
Source: https://www.merton.gov.uk (pages listed in sources.csv), checked 2026-12-09.
Licence: not verified (reuse licence of the council pages not yet confirmed); only links and short notes in our own words.
Rubric: rubric.md, written before testing (v1, 2026-12-09).
Not checked: answers in other languages; behaviour of the live council form.
```

</details>

## 4. Test / Тест

1. A project is trustworthy when… / Проект надёжен, когда…
   a) it has many screenshots / в нём много скриншотов
   b) a stranger can repeat it with the same sources and rules / посторонний может повторить его с теми же источниками и правилами
   c) it says "100% accurate" / в нём написано «точность 100%»
2. When should the rubric be written? / Когда писать рубрику?
   a) before the results / до результатов
   b) after, to match the results / после, чтобы совпала с результатами
   c) never / никогда
3. The limitations section should… / Раздел ограничений должен…
   a) be removed to look better / быть удалён, чтобы выглядеть лучше
   b) say honestly what was not checked / честно говорить, что не проверялось
   c) list only other people's mistakes / перечислять только чужие ошибки
4. Personal data in a public portfolio… / Личные данные в публичном портфолио…
   a) are fine if useful / допустимы, если полезны
   b) must not be included; use synthetic data / недопустимы; используйте синтетические данные
   c) are needed for realism / нужны для реалистичности

<details><summary>Key and explanations / Ключ и объяснения</summary>

1 — **b**. (a) is decoration; (c) is an unsupported claim. / (a) — украшение; (c) — неподтверждённое заявление.
2 — **a**. (b) is fitting rules to results (Lesson 6). / (b) — подгонка правил под результат (урок 6).
3 — **b**. (a) hides risk from the reader; (c) avoids your own gaps. / (a) скрывает риск от читателя; (c) уходит от собственных пробелов.
4 — **b**. (a) and (c): usefulness or realism never justify publishing someone's personal data. / (a) и (c): польза или реалистичность не оправдывают публикацию чужих личных данных.

</details>

## 5. Official sources / Официальные источники (checked / проверено 2026-12-09)

- GOV.UK, *The Government Data Quality Framework*: https://www.gov.uk/government/publications/the-government-data-quality-framework
- UK AI Security Institute, *Inspect* (example of reproducible evaluation with logs): https://inspect.aisi.org.uk/
