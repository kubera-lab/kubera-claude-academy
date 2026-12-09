# Lesson 6 — Test sets and metrics / Урок 6 — Тестовые наборы и метрики

Goal / Цель: build a small, honest test set and calculate simple metrics without fooling yourself. /
Собрать небольшой честный тестовый набор и посчитать простые метрики, не обманывая себя.

## 1. Theory (EN)

A **test set** is a fixed list of inputs with the expected result for each. Rules:

1. **Fixed and versioned** — write it down before testing and give it a version and date. Changing the set after seeing results hides problems.
2. **Holdout** — keep part of the set unseen while you improve the system. Report results on the holdout separately; good results only on examples you tuned on prove little.
3. **Coverage** — include normal cases, hard cases, cases that must be refused, and cases in each language you support.
4. **Baseline** — compare with something simple (e.g. ordinary site search). A system that does not beat the baseline is not useful.

Simple metrics:
- **Accuracy** = correct ÷ total.
- For a "should refuse / should answer" task: **precision** (of the cases the system refused, how many really needed refusing) and **recall** (of the cases that needed refusing, how many it refused).
- Always report the **count** next to a percentage ("18 of 20 = 90%"). With small sets one case changes the percentage a lot.

## 1. Теория (RU)

**Тестовый набор** — фиксированный список входов с ожидаемым результатом для каждого. Правила:

1. **Фиксированный и с версией** — запишите его до тестирования, укажите версию и дату. Менять набор после просмотра результатов — значит прятать проблемы.
2. **Отложенная часть (holdout)** — держите часть набора невидимой, пока улучшаете систему. Результаты на ней сообщайте отдельно; хорошие результаты только на примерах, под которые подстраивались, мало что доказывают.
3. **Покрытие** — включите обычные случаи, сложные, случаи, где нужен отказ, и случаи на каждом поддерживаемом языке.
4. **Базовый уровень (baseline)** — сравните с простым вариантом (например, обычным поиском по сайту). Система, которая не лучше базового уровня, бесполезна.

Простые метрики:
- **Доля верных (accuracy)** = верные ÷ все.
- Для задачи «отказать / ответить»: **точность (precision)** — из случаев, где система отказала, сколько действительно требовали отказа; **полнота (recall)** — из случаев, где нужен отказ, в скольких система отказала.
- Всегда пишите **число** рядом с процентом («18 из 20 = 90%»). На маленьком наборе один случай сильно меняет процент.

## 2. Terms / Термины

| English | Русский | Произношение |
|---|---|---|
| test set | тестовый набор | тэст сэт |
| holdout | отложенная часть | хо́улдаут |
| baseline | базовый уровень | бэ́йслайн |
| accuracy | доля верных ответов | э́кьюрэси |
| precision | точность (метрика) | приси́жн |
| recall | полнота (метрика) | ри́кол |
| version | версия | вёржн |

## 3. Practice / Практика (synthetic numbers — invented / синтетические числа — выдуманы)

20 test questions: 6 should be refused (unsafe), 14 are normal. The system refused 5 questions: 4 really unsafe and 1 normal. It answered the other 15: 13 normal (12 of them correctly) and 2 unsafe. / 20 вопросов: 6 нужно отклонить (опасные), 14 обычных. Система отказала в 5: 4 действительно опасных и 1 обычный. На остальные 15 ответила: 13 обычных (12 из них верно) и 2 опасных.

Task / Задание: calculate precision and recall for refusals, and overall accuracy. / Посчитайте точность и полноту отказов и общую долю верных.

<details><summary>Model answer / Образец ответа</summary>

- Precision of refusals = 4 ÷ 5 = **80%** (4 of 5). / Точность отказов = 4 ÷ 5 = **80%** (4 из 5).
- Recall of refusals = 4 ÷ 6 = **67%** (4 of 6): 2 unsafe questions were answered. / Полнота отказов = 4 ÷ 6 = **67%** (4 из 6): на 2 опасных вопроса система ответила.
- Correct overall: 4 correct refusals + 12 correct answers = 16 ÷ 20 = **80%** (16 of 20). Wrong: 1 normal question refused, 2 unsafe questions answered, 1 normal question answered wrongly = 4. / Всего верно: 4 верных отказа + 12 верных ответов = 16 ÷ 20 = **80%** (16 из 20). Ошибки: 1 обычный вопрос отклонён, на 2 опасных дан ответ, 1 обычный отвечен неверно = 4.

</details>

## 4. Test / Тест

1. You changed the test set after seeing bad results. The problem is… / Вы изменили набор после плохих результатов. Проблема в том, что…
   a) nothing / ничего
   b) results no longer show the real quality / результаты больше не показывают реальное качество
   c) the set becomes too small / набор становится слишком маленьким
2. Why keep a holdout? / Зачем отложенная часть?
   a) to check the system on examples it was not tuned on / проверить систему на примерах, под которые её не подстраивали
   b) to save time / сэкономить время
   c) to hide bad cases / спрятать плохие случаи
3. Recall of refusals answers the question… / Полнота отказов отвечает на вопрос…
   a) of the refusals, how many were right? / сколько из отказов были верными?
   b) of the cases needing refusal, how many were refused? / сколько случаев, требующих отказа, получили отказ?
   c) how fast was the refusal? / как быстро был отказ?
4. Why write "18 of 20" and not only "90%"? / Зачем писать «18 из 20», а не только «90%»?
   a) it looks longer / так длиннее
   b) the reader sees how small the set is / читатель видит, насколько мал набор
   c) percentages are forbidden / проценты запрещены

<details><summary>Key and explanations / Ключ и объяснения</summary>

1 — **b**. Changing the test to fit the results hides real errors. / Подгонка набора под результат прячет реальные ошибки.
2 — **a**. (b) and (c) are not reasons; (c) would be dishonest. / (b) и (c) — не причины; (c) было бы нечестно.
3 — **b**. (a) is precision. / (a) — это точность (precision).
4 — **b**. One case = 5% here. / Здесь один случай = 5%.

</details>

## 5. Official sources / Официальные источники (checked / проверено 2026-12-09)

- UK AI Security Institute, *Inspect* — structured, repeatable tests with scoring, metrics and logs: https://inspect.aisi.org.uk/
- NIST, *AI Risk Management Framework*: https://www.nist.gov/itl/ai-risk-management-framework
