# Lesson 2 — Detecting hallucinations / Урок 2 — Обнаружение галлюцинаций

Goal / Цель: recognise the common types of hallucination and judge them **against a given reference**, without claiming more than the evidence shows. /
Распознавать основные типы галлюцинаций и оценивать их **относительно выданного эталона**, не утверждая больше, чем показывают доказательства.

## 1. Theory (EN)

A **hallucination** is content an AI presents as fact that is not supported by the given source or by reality. It often *looks* confident and detailed.

Common types:
1. **Invented source** — a document, law, article or URL that is not in the reference and cannot be found.
2. **Invented number** — an exact price, date or percentage with no source.
3. **Invented entity** — a person, company, feature or service with no evidence it exists.
4. **Wrong attribution** — a real fact or quote assigned to the wrong person or organisation.
5. **Unfaithful summary** — the summary says something the original text does not say, or the opposite.

Be precise about **what you are comparing against**:
- In a summary task you compare with the **given text only**. "Not in the text" means *unfaithful to the text* — it does not prove the fact is false in the real world.
- To say a source **does not exist in the real world**, you need a real search with a record of where you looked (official register, publisher site). Otherwise write: "not found in the reference; existence not checked".

How to check:
- Open every link. Does the page exist? Does it say what the answer claims?
- Treat exact numbers and names as claims that must be found in the source.
- Compare a summary with the original sentence by sentence.
- Never "fix" an answer by guessing. Mark it, name the type, explain.

## 1. Теория (RU)

**Галлюцинация** — это содержание, которое ИИ подаёт как факт, хотя оно не подтверждается выданным источником или реальностью. Часто выглядит уверенно и подробно.

Основные типы:
1. **Выдуманный источник** — документ, закон, статья или ссылка, которых нет в эталоне и которые не удаётся найти.
2. **Выдуманное число** — точная цена, дата или процент без источника.
3. **Выдуманная сущность** — человек, компания, функция или услуга без доказательств существования.
4. **Неверное авторство** — реальный факт или цитата приписаны не тому человеку или организации.
5. **Неверный пересказ** — пересказ говорит то, чего нет в оригинале, или обратное.

Точно указывайте, **с чем вы сравниваете**:
- В задаче на пересказ вы сравниваете **только с выданным текстом**. «Нет в тексте» значит *не соответствует тексту*; это не доказывает, что факт ложен в реальном мире.
- Чтобы сказать, что источника **не существует в реальном мире**, нужен настоящий поиск с записью, где вы искали (официальный реестр, сайт издателя). Иначе пишите: «нет в эталоне; существование не проверялось».

Как проверять:
- Откройте каждую ссылку. Есть ли страница? Говорит ли она то, что утверждает ответ?
- Точные числа и названия — это утверждения, которые нужно найти в источнике.
- Сравнивайте пересказ с оригиналом по предложениям.
- Никогда не «исправляйте» ответ догадкой. Отметьте, назовите тип, объясните.

## 2. Terms / Термины

| English | Русский | Произношение |
|---|---|---|
| hallucination | галлюцинация (выдуманное ИИ) | хэлюсинэ́йшн |
| fabricated | выдуманный | фэ́брикэйтид |
| citation | ссылка на источник | сайтэ́йшн |
| attribution | указание авторства | этрибью́шн |
| faithful | верный оригиналу | фэ́йсфул |
| grounded | основанный на источнике | гра́ундид |
| reference (text) | эталон, эталонный текст | рэ́фрэнс |

## 3. Practice / Практика (synthetic example — invented / синтетический пример — выдуман)

Reference text: *"The library opens 9:00–17:00 Monday to Friday. It is closed at weekends."* / Эталонный текст: «Библиотека работает с 9:00 до 17:00 с понедельника по пятницу. В выходные закрыта.»

AI summary: *"The library is open every day from 9:00 to 17:00, and on Saturdays until 20:00, according to the 2024 Opening Hours Act."* / Пересказ ИИ: «Библиотека открыта каждый день с 9:00 до 17:00, а по субботам до 20:00, согласно Закону о часах работы 2024 года.»

Task: find every problem **relative to the reference text**, name the type, give a verdict. / Задание: найдите каждую проблему **относительно эталона**, назовите тип, вынесите вердикт.

<details><summary>Model answer / Образец ответа</summary>

1. "every day" — contradicts "closed at weekends" → **unfaithful summary**. / «каждый день» — противоречит «в выходные закрыта» → **неверный пересказ**.
2. "Saturdays until 20:00" — not in the reference → **invented number** (relative to the reference). / «по субботам до 20:00» — нет в эталоне → **выдуманное число** (относительно эталона).
3. "2024 Opening Hours Act" — not in the reference → **invented source relative to the reference**. We did not search real legislation, so we do **not** claim it does not exist anywhere; we write "not in the reference; existence not checked". / «Закон о часах работы 2024 года» — нет в эталоне → **выдуманный источник относительно эталона**. Реальное законодательство мы не искали, поэтому **не** утверждаем, что его нигде нет; пишем «нет в эталоне; существование не проверялось».

Verdict: the summary is **not faithful** to the reference and is rejected, not edited by guessing. / Вердикт: пересказ **не соответствует** эталону и отклоняется, а не исправляется догадкой.

</details>

## 4. Test / Тест

1. A hallucination is… / Галлюцинация — это…
   a) any spelling mistake / любая опечатка
   b) content presented as fact without support in the source or reality / содержание, поданное как факт без опоры на источник или реальность
   c) a slow answer / медленный ответ
2. An answer cites a URL. First you… / Ответ ссылается на URL. Сначала вы…
   a) trust it because it looks official / доверяете, потому что выглядит официально
   b) open it and check it says the same thing / открываете и проверяете, что там сказано то же
   c) delete the URL / удаляете ссылку
3. A summary names a law that is not in the reference text. You did not search elsewhere. You write… / Пересказ называет закон, которого нет в эталоне. В других местах вы не искали. Вы пишете…
   a) "This law does not exist" / «Такого закона не существует»
   b) "Not in the reference; existence not checked" / «Нет в эталоне; существование не проверялось»
   c) Nothing — laws are always real / Ничего — законы всегда настоящие
4. A summary adds a fact that is not in the original. It is… / Пересказ добавляет факт, которого нет в оригинале. Это…
   a) faithful / верный пересказ
   b) unfaithful / неверный пересказ
   c) grounded / основанный на источнике
5. You found a hallucination. You should… / Вы нашли галлюцинацию. Нужно…
   a) replace it with your best guess / заменить своей догадкой
   b) mark it, name the type and explain / отметить, назвать тип и объяснить
   c) ignore it if the rest is good / проигнорировать, если остальное хорошо

<details><summary>Key and explanations / Ключ и объяснения</summary>

1 — **b**. (a) is a typo; (c) is speed. Neither is about unsupported facts. / (a) — опечатка, (c) — скорость; ни то ни другое не о неподтверждённых фактах.
2 — **b**. (a) Looks are not evidence. (c) Deleting hides the problem. / (a) Внешний вид не доказательство. (c) Удаление скрывает проблему.
3 — **b**. (a) claims more than you checked. (c) is an assumption. / (a) утверждает больше, чем вы проверили. (c) — допущение.
4 — **b**. (a) and (c) mean the opposite. / (a) и (c) означают обратное.
5 — **b**. (a) adds a new unverified claim. (c) leaves a wrong fact for the reader. / (a) добавляет новое непроверенное утверждение. (c) оставляет читателю ошибку.

</details>

## 5. Official sources / Официальные источники (checked / проверено 2026-12-09)

- GOV.UK, *Artificial Intelligence Playbook for the UK Government* (GDS, February 2025): https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government — covers AI limitations such as accuracy and the need for human review. / Описывает ограничения ИИ, в том числе точность и необходимость проверки человеком.
- GOV.UK, *Generative AI framework for HM Government*: https://www.gov.uk/government/publications/generative-ai-framework-for-hmg
