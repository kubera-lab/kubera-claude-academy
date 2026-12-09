# Lesson 3 — Data quality evaluation / Урок 3 — Оценка качества данных

Goal / Цель: find data quality issues by the six standard dimensions and report them with exact, consistent counts. /
Находить проблемы качества данных по шести стандартным измерениям и сообщать о них с точными и согласованными подсчётами.

## 1. Theory (EN)

The UK Government Data Quality Framework recommends six **dimensions** (taken from DAMA UK). Different uses of data need different combinations of them:

| Dimension | Question | Example problem |
|---|---|---|
| Completeness | Is anything missing? | A home with no postcode |
| Accuracy | Does it match reality / the trusted reference? | Listing says "flat", the verified certificate says "house" |
| Consistency | Do two places in the data agree? | Same ID, two different addresses |
| Validity | Does it follow the agreed format and rules? | Postcode "SW19 XYZ1" |
| Uniqueness | Is anything recorded twice? | Same property listed twice |
| Timeliness | Is it up to date for its use? | Certificate older than the project's limit |

Three rules of a good report:
1. **Accuracy needs a verified reference.** Two sources that disagree show an **inconsistency**. It becomes an accuracy issue only after you know which source is correct. Until then write "inconsistency — potential accuracy issue, reference not verified".
2. **Duplicates need proof.** Rows that match on every non-ID field are a **possible** duplicate. Different IDs may still be two real homes (two flats with the same data). Check before deleting anything.
3. **Keep units separate.** Count *issues* (each problem found), *records affected* (distinct rows) and *pairs* (for duplicates) as different numbers. Never add them together.

Each issue line gives: record ID(s), dimension, expected, found, source/rule, and count. Counts are calculated, not estimated.

## 1. Теория (RU)

Государственная рамка качества данных Великобритании (Government Data Quality Framework) рекомендует шесть **измерений** (взяты у DAMA UK). Для разных задач нужны разные их сочетания:

| Измерение | Вопрос | Пример проблемы |
|---|---|---|
| Полнота (completeness) | Чего-то не хватает? | Дом без почтового индекса |
| Точность (accuracy) | Совпадает с реальностью / проверенным эталоном? | В объявлении «квартира», в проверенном сертификате «дом» |
| Согласованность (consistency) | Согласуются ли два места в данных? | Один ID, два разных адреса |
| Корректность формата (validity) | Соблюдён ли формат и правила? | Индекс «SW19 XYZ1» |
| Уникальность (uniqueness) | Нет ли записи дважды? | Один объект указан два раза |
| Актуальность (timeliness) | Достаточно ли свежие данные для задачи? | Сертификат старше лимита проекта |

Три правила хорошего отчёта:
1. **Для точности нужен проверенный эталон.** Два расходящихся источника показывают **несогласованность**. Проблемой точности это становится только тогда, когда известно, какой источник верен. До этого пишите: «несогласованность — возможная проблема точности, эталон не проверен».
2. **Дубликат нужно доказать.** Строки, совпадающие во всех полях, кроме ID, — это **возможный** дубликат. Разные ID могут означать два реальных объекта (две квартиры с одинаковыми данными). Проверьте, прежде чем что-то удалять.
3. **Не смешивайте единицы.** Считайте отдельно *проблемы* (каждая найденная), *затронутые записи* (разные строки) и *пары* (для дубликатов). Никогда не складывайте их в одно число.

В каждой строке отчёта: ID записи, измерение, что ожидалось, что найдено, источник/правило и количество. Количество вычисляется, а не оценивается на глаз.

## 2. Terms / Термины

| English | Русский | Произношение |
|---|---|---|
| completeness | полнота | компли́тнэс |
| accuracy | точность | э́кьюрэси |
| consistency | согласованность | конси́стэнси |
| validity | корректность формата | вэли́дити |
| uniqueness | уникальность | юни́кнэс |
| timeliness | актуальность | та́ймлинэс |
| possible duplicate | возможный дубликат | по́сибл дью́пликэт |
| inconsistency | несогласованность | инконси́стэнси |
| records affected | затронутые записи | рэ́кордз эфэ́ктид |

## 3. Practice / Практика (synthetic data — invented records / синтетические данные — выдуманные записи)

| id | postcode | listing_type | certificate_type | certificate_year |
|---|---|---|---|---|
| H1 | CR4 1AA | flat | flat | 2021 |
| H2 | | house | house | 2019 |
| H3 | CR4 9ZZ | flat | house | 2023 |
| H4 | CR4 1AA | flat | flat | 2021 |
| H5 | CR4 2BB | house | house | 2008 |

Project rule: certificates older than 10 years count as expired (year 2026). The certificate data has **not** been verified against the official register. / Правило проекта: сертификаты старше 10 лет считаются просроченными (год 2026). Данные сертификатов с официальным реестром **не** сверялись.

Task: find the issues, name the dimension, and give three separate counts: issues, records affected, pairs. / Задание: найдите проблемы, назовите измерение и дайте три отдельных числа: проблемы, затронутые записи, пары.

<details><summary>Model answer / Образец ответа</summary>

- H2 — postcode missing → **Completeness**. / H2 — нет индекса → **Полнота**.
- H3 — listing "flat" vs certificate "house" → **inconsistency between two sources — potential accuracy issue**; the certificate is not verified, so we do not yet know which is right. / H3 — в объявлении «квартира», в сертификате «дом» → **несогласованность двух источников — возможная проблема точности**; сертификат не проверен, поэтому неизвестно, что верно.
- H1 and H4 — match on every non-ID field → **possible duplicate (Uniqueness)**, 1 pair; check they are the same home before any deletion. / H1 и H4 — совпадают во всех полях, кроме ID → **возможный дубликат (Уникальность)**, 1 пара; до любого удаления проверить, один ли это объект.
- H5 — certificate 2008, older than 10 years → **Timeliness**. / H5 — сертификат 2008 года, старше 10 лет → **Актуальность**.

Counts: / Подсчёт:
- **Issues: 4** (missing postcode, type inconsistency, possible duplicate, expired certificate). / **Проблем: 4** (нет индекса, несогласованный тип, возможный дубликат, просроченный сертификат).
- **Records affected: 5** (H1, H2, H3, H4, H5). / **Затронутых записей: 5** (H1, H2, H3, H4, H5).
- **Duplicate pairs: 1** (H1–H4). / **Пар дубликатов: 1** (H1–H4).

These are three different units; they are not added together. / Это три разные единицы, их не складывают.

</details>

## 4. Test / Тест

1. A record with no postcode is a problem of… / Запись без индекса — это проблема…
   a) accuracy / точности
   b) completeness / полноты
   c) timeliness / актуальности
2. The listing says "flat", an **unverified** certificate says "house". Best label? / В объявлении «квартира», в **непроверенном** сертификате «дом». Лучшая формулировка?
   a) Accuracy error in the listing / Ошибка точности в объявлении
   b) Inconsistency — potential accuracy issue, reference not verified / Несогласованность — возможная проблема точности, эталон не проверен
   c) Validity / Корректность формата
3. "SW19 XYZ1" breaks the postcode format. This is… / «SW19 XYZ1» нарушает формат индекса. Это…
   a) completeness / полнота
   b) validity / корректность формата
   c) consistency / согласованность
4. Two rows with different IDs match on every other field. Before deleting one you… / Две строки с разными ID совпадают во всех остальных полях. Перед удалением вы…
   a) delete immediately / сразу удаляете
   b) check they really describe the same thing / проверяете, что это действительно один объект
   c) add the IDs together / складываете ID
5. You found 4 issues in 5 records, including 1 duplicate pair. The report says… / Найдено 4 проблемы в 5 записях, включая 1 пару дубликатов. В отчёте…
   a) "10 problems" / «10 проблем»
   b) "Issues 4; records affected 5; duplicate pairs 1" / «Проблем 4; затронутых записей 5; пар дубликатов 1»
   c) "about half the data is bad" / «примерно половина данных плохая»

<details><summary>Key and explanations / Ключ и объяснения</summary>

1 — **b**. (a) Nothing is wrong yet, it is missing. (c) Age is not the issue. / (a) Пока ничего не неверно — просто отсутствует. (c) Дело не в возрасте.
2 — **b**. (a) assumes the certificate is right without checking. (c) Both values have a valid format. / (a) предполагает, что сертификат верен, без проверки. (c) Оба значения в правильном формате.
3 — **b**. (a) The value is present. (c) Nothing is compared with another field. / (a) Значение есть. (c) Ни с чем не сравнивается.
4 — **b**. (a) may delete a real second home. (c) makes no sense. / (a) может удалить реальный второй объект. (c) бессмысленно.
5 — **b**. (a) adds different units. (c) is an estimate, not a count. / (a) складывает разные единицы. (c) — оценка, а не подсчёт.

</details>

## 5. Official sources / Официальные источники (checked / проверено 2026-12-09)

- GOV.UK, *The Government Data Quality Framework*: https://www.gov.uk/government/publications/the-government-data-quality-framework — data quality principles and the six DAMA UK dimensions. / Принципы качества данных и шесть измерений DAMA UK.
- GOV.UK news, *Meet the data quality dimensions*: https://www.gov.uk/government/news/meet-the-data-quality-dimensions — short explanation of each dimension. / Краткое объяснение каждого измерения.
- GOV.UK, *Data quality issues framework*: https://www.gov.uk/government/publications/implement-a-data-quality-action-plan/data-quality-issues-framework — how to record and act on issues. / Как фиксировать проблемы и работать с ними.
