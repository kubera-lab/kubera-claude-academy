# Lesson 8 — Make and Zapier / Урок 8 — Make и Zapier

Goal / Цель: test no-code automations safely with test records, and know what a successful test does and does not prove. /
Безопасно проверять no-code автоматизации на тестовых записях и понимать, что успешный тест доказывает, а что нет.

## 1. Theory (EN)

**Zapier** builds **Zaps**; **Make** builds **scenarios**. Both connect apps: a trigger starts, modules/steps run in order.

Testing in Zapier (Zapier Help Center):
- Test each step while building. When you test a trigger step, Zapier loads a **test record** from your app; later steps can use its fields.
- You can test steps one by one or all at once, and you can use a **previous Zap run** as a test record when the app only returns generic sample data.
- **Zap history** shows every run and its status — this is your test report.

Testing in Make:
- **Run once** executes the scenario once so you can inspect each module's output. Make's help also describes simulating a module's output (for example with JSON parsing) to test without the real source.

Safety habits for both:
1. Test with **synthetic or test accounts**, never real customers, until the automation passes.
2. A test record is **one example**. Also test empty fields, unusual characters, duplicates and failures of the connected app.
3. Decide what happens on error (stop, retry, notify a person). A silent failure is the worst result.

## 1. Теория (RU)

**Zapier** создаёт **Zap'ы**, **Make** — **сценарии**. Оба соединяют приложения: запускается триггер, затем по порядку выполняются шаги/модули.

Проверка в Zapier (по справке Zapier):
- Проверяйте каждый шаг при создании. При проверке триггера Zapier загружает **тестовую запись** из вашего приложения; следующие шаги могут использовать её поля.
- Можно проверять шаги по одному или все сразу, а если приложение возвращает только общие примеры, можно взять как тестовую запись **прошлый запуск Zap'а**.
- **История Zap'а** показывает каждый запуск и его статус — это ваш отчёт о тестировании.

Проверка в Make:
- **Run once** выполняет сценарий один раз, чтобы посмотреть результат каждого модуля. Справка Make описывает и имитацию результата модуля (например, через разбор JSON), чтобы проверять без настоящего источника.

Правила безопасности для обоих:
1. Проверяйте на **синтетических данных или тестовых аккаунтах**, не на реальных клиентах, пока автоматизация не пройдёт проверку.
2. Тестовая запись — **один пример**. Проверьте ещё пустые поля, необычные символы, дубли и сбои подключённого приложения.
3. Решите, что происходит при ошибке (остановиться, повторить, уведомить человека). Тихий сбой — худший результат.

## 2. Terms / Термины

| English | Русский | Произношение |
|---|---|---|
| Zap / scenario | Zap / сценарий | зэп / сина́риоу |
| step / module | шаг / модуль | стэп / мо́дьюл |
| test record | тестовая запись | тэст рэ́корд |
| run once | запустить один раз | ран уанс |
| edge case | пограничный случай | эдж кэйс |
| error handling | обработка ошибок | э́рор хэ́ндлинг |
| silent failure | тихий сбой | са́йлэнт фэ́йлье |

## 3. Practice / Практика (synthetic example — invented / синтетический пример — выдуман)

A Zap copies new web-form enquiries into a spreadsheet. The trigger test record has name "Anna", email filled, message "Hello". The test passed. / Zap копирует новые заявки с веб-формы в таблицу. В тестовой записи триггера имя «Anna», email заполнен, сообщение «Hello». Тест пройден.

Task: list 3 more test cases you need before switching it on. / Задание: перечислите ещё 3 тест-кейса, нужных до включения.

<details><summary>Model answer / Образец ответа</summary>

1. An empty email field. / Пустое поле email.
2. A name with non-Latin letters, e.g. «Николай». / Имя не латиницей, например «Николай».
3. The same enquiry submitted twice — does it create a duplicate row? / Одна и та же заявка дважды — появится ли дубль строки?

Also: the spreadsheet is unavailable — is anyone notified? / Также: таблица недоступна — уведомят ли кого-то?

</details>

## 4. Test / Тест

1. A trigger test in Zapier… / Проверка триггера в Zapier…
   a) loads a test record from your app / загружает тестовую запись из вашего приложения
   b) emails all customers / отправляет письма всем клиентам
   c) deletes old data / удаляет старые данные
2. In Make, "Run once"… / В Make «Run once»…
   a) runs the scenario one time so you can inspect module outputs / запускает сценарий один раз, чтобы посмотреть результаты модулей
   b) turns the scenario on forever / включает сценарий навсегда
   c) exports the scenario / экспортирует сценарий
3. One successful test record proves… / Одна успешная тестовая запись доказывает…
   a) the automation works for all inputs / что автоматизация работает на всех входах
   b) it works for that one example / что она работает на этом одном примере
   c) nothing at all / вообще ничего
4. The worst outcome on error is… / Худший исход при ошибке…
   a) a clear stop with a notification / явная остановка с уведомлением
   b) a silent failure nobody notices / тихий сбой, который никто не замечает
   c) a retry / повторная попытка

<details><summary>Key and explanations / Ключ и объяснения</summary>

1 — **a**. (b) and (c) are not what a trigger test does; it only pulls a sample record. / (b) и (c) — не то, что делает проверка триггера; она только загружает образец записи.
2 — **a**. (b) switching on is a separate step. / (b) включение — отдельный шаг.
3 — **b**. (a) overclaims; (c) underclaims — it is real evidence for one case. / (a) — преувеличение; (c) — преуменьшение: это реальное доказательство для одного случая.
4 — **b**. You cannot fix what you do not see. / Нельзя исправить то, чего не видно.

</details>

## 5. Official sources / Официальные источники (checked / проверено 2026-12-09)

- Zapier Help Center, *Test Zap steps*: https://help.zapier.com/hc/en-us/articles/8496310366093
- Zapier Help Center, *Use a previous Zap run as a test record*: https://help.zapier.com/hc/en-us/articles/42896259263373-Use-a-previous-Zap-run-as-a-test-record
- Make Help Center, *JSON — simulating module output*: https://www.make.com/en/help/tools/json
