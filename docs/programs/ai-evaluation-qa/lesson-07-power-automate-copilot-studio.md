# Lesson 7 — Power Automate and Copilot Studio / Урок 7 — Power Automate и Copilot Studio

Goal / Цель: understand how Microsoft's low-code tools are tested, and how to check a flow or an agent before trusting it. /
Понять, как проверяются low-code инструменты Microsoft и как проверить поток или агента, прежде чем им доверять.

## 1. Theory (EN)

**Power Automate** runs **cloud flows**: a **trigger** (an email arrives, a file is created, a button is pressed) starts a list of **actions**. **Copilot Studio** builds **agents** that talk to users through **topics** and can call flows and other tools.

How to test a flow (Microsoft Learn):
- Use **Flow Checker** to find errors before running.
- Use **Test** in the designer: manually (you perform the trigger) or automatically (repeat a recent trigger).
- Open the **run history** and open a failed run: the failed step shows the error code, the message and the details. Power Automate shows runs from the last 28 days; older runs are no longer listed unless someone saved them. (Run history stored in Dataverse is a separate admin setting: 28 days by default, which an admin can shorten or turn off.)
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
- **Журнал запусков**: откройте неудачный запуск — упавший шаг покажет код ошибки, сообщение и подробности. Power Automate показывает запуски за последние 28 дней; более старые больше не видны, если их никто не сохранил. (Журнал запусков в Dataverse — отдельная настройка администратора: по умолчанию 28 дней, администратор может сократить срок или отключить.)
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

A flow: *trigger* "new row in the leads spreadsheet" → *action* "send welcome email". / Поток: *триггер* «новая строка в таблице заявок» → *действие* «отправить приветственное письмо».

The run history shows 3 runs today: 2 succeeded, 1 failed with error **401 Unauthorized** at "send welcome email". / Журнал запусков показывает 3 запуска за сегодня: 2 успешных, 1 упал с ошибкой **401 Unauthorized** на шаге «отправить приветственное письмо».

Task: what does 401 mean, and how do you find the exact cause? / Задание: что значит 401 и как найти точную причину?

<details><summary>Model answer / Образец ответа</summary>

401 Unauthorized means the service rejected the request because authentication failed: the connection's credentials are missing, invalid or expired. It is not the same as 403 Forbidden, where the sign-in works but permission to the resource is missing. / 401 Unauthorized означает, что сервис отклонил запрос, потому что аутентификация не прошла: учётные данные соединения отсутствуют, неверны или устарели. Это не то же самое, что 403 Forbidden: там вход работает, но нет прав на ресурс.

Do not guess the cause. Open the failed run, expand the red step and read its status code and error message. Then open the connection that step uses and check its status. Microsoft lists typical causes: an expired token, a changed password, an MFA change, or a disabled account. Record the cause you actually see in the run details. / Не угадывайте причину. Откройте неудачный запуск, раскройте красный шаг и прочитайте код и текст ошибки. Затем откройте соединение, которое использует этот шаг, и проверьте его статус. Microsoft перечисляет типичные причины: истёкший токен, сменённый пароль, изменение MFA или отключённая учётная запись. Запишите ту причину, которую действительно видно в подробностях запуска.

After the connection is fixed, run a test with a test row first. Do not re-run the flow for real customers until the test passes. / После исправления соединения сначала выполните тест на тестовой строке. Не перезапускайте поток для реальных клиентов, пока тест не пройдёт.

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
3 — **a**. (b) and (c) are not shown there; the map shows how the agent reached its answer. / (b) и (c) там не показываются; карта показывает, как агент пришёл к ответу.
4 — **b**. Microsoft Learn notes timer-based events may not fire in the test panel. / Microsoft Learn отмечает, что события по таймеру могут не срабатывать в панели теста.

</details>

## 5. Official sources / Официальные источники (checked / проверено 2026-12-09)

- Microsoft Learn, *Test cloud flows*: https://learn.microsoft.com/power-automate/guidance/coding-guidelines/test-cloud-flows
- Microsoft Learn, *Troubleshoot a cloud flow*: https://learn.microsoft.com/power-automate/fix-flow-failures
- Microsoft Learn, *Cloud flow error code reference*: https://learn.microsoft.com/power-automate/error-reference
- Microsoft Learn, *Missing runs or triggers history for a flow*: https://learn.microsoft.com/troubleshoot/power-platform/power-automate/flow-run-issues/missing-runs-or-triggers-history-for-a-flow
- Microsoft Learn, *Manage cloud flow run history in Dataverse*: https://learn.microsoft.com/power-automate/dataverse/cloud-flow-run-metadata
- Microsoft Learn, *Test your agent* (Copilot Studio): https://learn.microsoft.com/microsoft-copilot-studio/authoring-test-bot
