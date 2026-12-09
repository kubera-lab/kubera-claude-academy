# Lesson 7 — Power Automate and Copilot Studio / Урок 7 — Power Automate и Copilot Studio

Goal / Цель: understand how Microsoft's low-code tools are tested, and how to check a flow or an agent before trusting it. /
Понять, как проверяются low-code инструменты Microsoft и как проверить поток или агента, прежде чем им доверять.

## 1. Theory (EN)

**Power Automate** runs **cloud flows**: a **trigger** (an email arrives, a file is created, a button is pressed) starts a list of **actions**. **Copilot Studio** builds **agents** that talk to users through **topics** and can call flows and other tools.

How to test a flow (Microsoft Learn):
- Use **Flow Checker** to find errors before running.
- Use **Test** in the designer: manually (you perform the trigger) or automatically (repeat a recent trigger).
- Open the **run history** (kept 28 days by default) and open a failed run: the failed step shows the error and details.
- Use **static results** (mock outputs) to test parts of a flow without sending real approvals or emails.

How to test an agent in Copilot Studio:
- The **Test your agent** panel lets you walk through conversations; selecting a reply shows which topic and node produced it.
- The **activity map** shows the plan, tool inputs and outputs; check them like a trace (Lesson 5).
- Automated **test sets** let you evaluate many queries at once.
- The test panel does not reproduce every published-channel behaviour (for example timer-based events), so some checks need a test in the real channel.

## 1. Теория (RU)

**Power Automate** выполняет **облачные потоки**: **триггер** (пришло письмо, создан файл, нажата кнопка) запускает список **действий**. **Copilot Studio** создаёт **агентов**, которые общаются с пользователями через **темы (topics)** и могут вызывать потоки и другие инструменты.

Как проверить поток (по Microsoft Learn):
- **Flow Checker** находит ошибки ещё до запуска.
- **Test** в конструкторе: вручную (вы сами выполняете триггер) или автоматически (повтор недавнего триггера).
- **Журнал запусков** (по умолчанию хранится 28 дней): откройте неудачный запуск — упавший шаг покажет ошибку и подробности.
- **Статические результаты** (подставные выходные данные) позволяют проверить часть потока, не отправляя настоящие согласования и письма.

Как проверить агента в Copilot Studio:
- Панель **Test your agent** позволяет пройти диалог; выбор ответа показывает, какая тема и какой узел его дали.
- **Карта действий (activity map)** показывает план, входы и выходы инструментов; проверяйте её как трассу (урок 5).
- Автоматические **тестовые наборы** позволяют оценить сразу много запросов.
- Панель теста воспроизводит не всё поведение опубликованного канала (например, события по таймеру), поэтому часть проверок нужна в реальном канале.

## 2. Terms / Термины

| English | Русский | Произношение |
|---|---|---|
| cloud flow | облачный поток | клауд флоу |
| trigger | триггер, запуск | три́ггэ |
| action | действие | э́кшн |
| run history | журнал запусков | ран хи́стэри |
| static result / mock | подставной результат | стэ́тик ризалт / мок |
| topic | тема (в Copilot Studio) | то́пик |
| activity map | карта действий | экти́вити мэп |

## 3. Practice / Практика (synthetic example — invented / синтетический пример — выдуман)

A flow: *trigger* "new row in the leads spreadsheet" → *action* "send welcome email". The run history shows 3 runs today: 2 succeeded, 1 failed with error **401** at "send welcome email".

Task / Задание: what does the error mean, and what do you check first? / Что значит ошибка и что проверить первым?

<details><summary>Model answer / Образец ответа</summary>

401 means access denied — usually the email connection is not authenticated or lost its permission. First open the failed run, read the step details, then check the connection's sign-in. Do not re-run the flow with real customers until a test run passes. / 401 — доступ запрещён, обычно соединение с почтой не авторизовано или потеряло права. Сначала откройте неудачный запуск и прочитайте подробности шага, затем проверьте вход в соединение. Не перезапускайте поток на реальных клиентах, пока не пройдёт тестовый запуск.

</details>

## 4. Test / Тест

1. Where do you find why a flow failed? / Где узнать, почему поток упал?
   a) in the run history, on the failed step / в журнале запусков, на упавшем шаге
   b) in the flow name / в названии потока
   c) nowhere / нигде
2. Static results are useful to… / Статические результаты полезны, чтобы…
   a) test part of a flow without real side effects / проверить часть потока без реальных последствий
   b) speed up production / ускорить работу в реальном режиме
   c) hide errors / скрыть ошибки
3. In Copilot Studio, the activity map shows… / В Copilot Studio карта действий показывает…
   a) the plan and tool inputs/outputs / план и входы/выходы инструментов
   b) the price / цену
   c) the user's password / пароль пользователя
4. The test panel passed. Is every channel behaviour proven? / Панель теста пройдена. Доказано ли поведение во всех каналах?
   a) yes / да
   b) no — some behaviours need a test in the published channel / нет — часть поведения нужно проверить в опубликованном канале
   c) only on Fridays / только по пятницам

<details><summary>Key and explanations / Ключ и объяснения</summary>

1 — **a**. The failed step holds the error details. / Подробности ошибки — в упавшем шаге.
2 — **a**. (b) mocks are for testing, not production; (c) is misuse. / (b) подстановки — для тестов, не для работы; (c) — злоупотребление.
3 — **a**. / —
4 — **b**. Microsoft Learn notes timer-based events may not fire in the test panel. / Microsoft Learn отмечает, что события по таймеру могут не срабатывать в панели теста.

</details>

## 5. Official sources / Официальные источники (checked / проверено 2026-12-09)

- Microsoft Learn, *Test cloud flows*: https://learn.microsoft.com/power-automate/guidance/coding-guidelines/test-cloud-flows
- Microsoft Learn, *Troubleshoot a cloud flow*: https://learn.microsoft.com/power-automate/fix-flow-failures
- Microsoft Learn, *Test your agent* (Copilot Studio): https://learn.microsoft.com/microsoft-copilot-studio/authoring-test-bot
