# Lesson 1 — Checking AI answers against sources / Урок 1 — Проверка ответов ИИ по источникам

Goal / Цель: split an AI answer into claims, check each claim against a source, and give a verdict with evidence. /
Разбить ответ ИИ на утверждения, проверить каждое по источнику и вынести вердикт с доказательствами.

## 1. Theory (EN)

An AI answer is a set of **claims**. A claim is one statement that can be checked ("Council tax is collected by the local council"). To evaluate an answer:

1. **Split** the answer into separate claims.
2. For each claim, **find a source** you can open yourself — ideally the official one for that topic.
3. Give each claim a **verdict**:
   - *Supported* — the source says the same thing;
   - *Contradicted* — the source says something different;
   - *Not verifiable* — you found no source that confirms or contradicts it.
4. Give the whole answer a verdict **using the rubric you were given**. A typical rubric says: a contradicted claim, or an unsupported claim that is *material* (a person would act on it — a deadline, a fee, a rule), makes the answer **Reject**.
5. **Record the evidence**: link, date checked, and the exact sentence that supports or contradicts the claim.

Two rules that beginners often break:
- *Not verifiable* is **not** the same as *false*. You report that no source was found — you do not say the claim is a hallucination. Calling it a hallucination needs more evidence (Lesson 2).
- The overall verdict comes from the **rubric**, not from your feeling. If the rubric says "reject any material unsupported claim", you reject — even if the claim might turn out true later.

## 1. Теория (RU)

Ответ ИИ — это набор **утверждений**. Утверждение — одно высказывание, которое можно проверить («Муниципальный налог собирает местный совет»). Чтобы оценить ответ:

1. **Разбейте** ответ на отдельные утверждения.
2. Для каждого **найдите источник**, который вы можете открыть сами, лучше всего официальный по этой теме.
3. Дайте каждому утверждению **вердикт**:
   - *Подтверждено* — источник говорит то же самое;
   - *Опровергнуто* — источник говорит другое;
   - *Невозможно проверить* — вы не нашли источника, который подтверждает или опровергает.
4. Дайте вердикт всему ответу **по выданной рубрике (правилам оценки)**. Типичная рубрика: опровергнутое утверждение или неподтверждённое *существенное* утверждение (на основании которого человек будет действовать: срок, плата, правило) означает **Отклонить**.
5. **Запишите доказательства**: ссылку, дату проверки и точное предложение, которое подтверждает или опровергает утверждение.

Два правила, которые новички часто нарушают:
- *Невозможно проверить* — **не то же самое**, что *ложно*. Вы сообщаете, что источник не найден, а не объявляете утверждение галлюцинацией. Для слова «галлюцинация» нужно больше доказательств (урок 2).
- Итоговый вердикт следует из **рубрики**, а не из ощущения. Если рубрика говорит «отклонять любое существенное неподтверждённое утверждение», вы отклоняете, даже если позже оно может оказаться верным.

## 2. Terms / Термины

| English | Русский | Произношение |
|---|---|---|
| claim | утверждение | клэйм |
| source | источник | сорс |
| evidence | доказательство | э́видэнс |
| supported | подтверждено | сапо́ртид |
| contradicted | опровергнуто | контрэди́ктид |
| not verifiable | невозможно проверить | нот вэрифа́йэбл |
| material (claim) | существенное (утверждение) | мэти́риэл |
| rubric | рубрика, правила оценки | ру́брик |
| verdict | вердикт, итог | вёрдикт |

## 3. Practice / Практика (synthetic example — invented for training / синтетический пример — выдуман для обучения)

Question: *"How do I report a missed bin collection in Merton?"* / Вопрос: «Как сообщить о невывезенном мусоре в Мертоне?»

Assistant's answer (invented): / Ответ ассистента (выдуман):
> "You can report a missed collection on the Merton Council website. Reports must be made within 2 working days. Merton also fines residents £50 for every missed report." / «Сообщить о невывезенном мусоре можно на сайте совета Мертона. Сообщать нужно в течение 2 рабочих дней. Кроме того, Мертон штрафует жителей на £50 за каждое несообщение.»

Rubric for this task: *Reject the answer if any claim is contradicted, or if a material claim (deadline, fee, penalty) is not verifiable.* / Рубрика задания: *Отклонить, если хотя бы одно утверждение опровергнуто или существенное утверждение (срок, плата, штраф) невозможно проверить.*

Task: / Задание:
1. Split the answer into claims. / Разбейте ответ на утверждения.
2. For each claim: which source you would open, and the verdict if that source says nothing about it. / Для каждого: какой источник вы откроете и какой будет вердикт, если источник об этом молчит.
3. Overall verdict by the rubric. / Итоговый вердикт по рубрике.

<details><summary>Model answer / Образец ответа (open after you try / откройте после попытки)</summary>

- Claim 1 «report on the Merton Council website» → official Merton page → *Supported* if the page has the report form. / Утверждение 1 «сообщить на сайте совета Мертона» → официальная страница Мертона → *Подтверждено*, если на ней есть форма.
- Claim 2 «within 2 working days» → a specific deadline; if the official page does not state it → *Not verifiable*. / Утверждение 2 «в течение 2 рабочих дней» → конкретный срок; если на официальной странице его нет → *Невозможно проверить*.
- Claim 3 «£50 fine for every missed report» → if no official source states it → *Not verifiable*. It is a material claim (a penalty), so it matters. We do **not** call it a hallucination yet: we only know no source was found. / Утверждение 3 «штраф £50 за каждое несообщение» → если официальный источник этого не говорит → *Невозможно проверить*. Это существенное утверждение (штраф). Галлюцинацией мы его пока **не** называем: известно лишь, что источник не найден.
- Overall: **Reject** by the rubric — two material claims are not verifiable. / Итог: **Отклонить** по рубрике — два существенных утверждения невозможно проверить.

</details>

## 4. Test / Тест

Choose one answer. The key and explanations are hidden below. / Выберите один ответ. Ключ и объяснения скрыты ниже.

1. A claim is… / Утверждение — это…
   a) the whole answer / весь ответ
   b) one statement that can be checked / одно высказывание, которое можно проверить
   c) a source link / ссылка на источник
2. You cannot find any source for a claim. The verdict is… / Источник для утверждения не найден. Вердикт…
   a) Contradicted / Опровергнуто
   b) Supported / Подтверждено
   c) Not verifiable / Невозможно проверить
3. Which source is best for a council service? / Какой источник лучше всего для услуги совета?
   a) a forum post / сообщение на форуме
   b) the council's official page / официальная страница совета
   c) another AI answer / ответ другого ИИ
4. Rubric: "reject if any material claim is contradicted". 4 claims supported, 1 contradicted claim about a deadline. Verdict? / Рубрика: «отклонять, если опровергнуто существенное утверждение». 4 подтверждены, 1 опровергнуто — о сроке. Вердикт?
   a) Accept, 80% correct / Принять, 80% верно
   b) Reject / Отклонить
   c) Not verifiable / Невозможно проверить
5. A claim has no source. Can you call it a hallucination? / У утверждения нет источника. Можно ли назвать его галлюцинацией?
   a) Yes, always / Да, всегда
   b) No — you report "not verifiable"; a hallucination needs evidence that it is invented or contradicted / Нет — вы пишете «невозможно проверить»; для галлюцинации нужны доказательства, что оно выдумано или опровергнуто
   c) Yes, if it sounds strange / Да, если звучит странно

<details><summary>Key and explanations / Ключ и объяснения</summary>

1 — **b**. (a) The whole answer usually holds several claims. / Весь ответ обычно содержит несколько утверждений. (c) A link is a source, not a claim. / Ссылка — это источник, а не утверждение.
2 — **c**. (a) "Contradicted" needs a source that says otherwise. / «Опровергнуто» требует источника, который говорит иначе. (b) Nothing supports it. / Ничто его не подтверждает.
3 — **b**. (a) and (c) are not authoritative and may be wrong. / (a) и (c) не авторитетны и могут ошибаться.
4 — **b**. The rubric decides, not the percentage. / Решает рубрика, а не процент. (c) The contradicted claim *was* checked. / Опровергнутое утверждение *было* проверено.
5 — **b**. (a) Absence of a source is not proof of invention. / Отсутствие источника не доказывает выдумку. (c) "Sounds strange" is a feeling, not evidence. / «Звучит странно» — ощущение, а не доказательство.

</details>

## 5. Official sources / Официальные источники (checked / проверено 2026-12-09)

- GOV.UK, *Artificial Intelligence Playbook for the UK Government* (GDS, February 2025): https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government — guidance on safe use of AI, including accuracy and human oversight. / Руководство по безопасному использованию ИИ, включая точность и контроль человеком.
- GOV.UK, *Generative AI framework for HM Government*: https://www.gov.uk/government/publications/generative-ai-framework-for-hmg — earlier framework; principles include human oversight and accuracy. / Ранняя рамка; среди принципов — контроль человеком и точность.
