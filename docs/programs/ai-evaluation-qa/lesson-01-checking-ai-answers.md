# Lesson 1 — Checking AI answers against sources

## 1. Theory

An AI answer is a set of **claims**. A claim is one statement that can be true or false ("Council tax is collected by the local council"). To evaluate an answer:

1. **Split** the answer into separate claims.
2. For each claim, **find a source** you can open yourself — ideally the official one.
3. Give each claim a **verdict**: *Supported*, *Contradicted* or *Not verifiable* (no source found).
4. Give the whole answer a verdict. One contradicted claim on an important point makes the answer **not acceptable**, even if the rest is right.
5. **Write down the evidence**: link, date checked, the exact sentence that supports or contradicts the claim.

Important: "I could not find a source" is **not** the same as "false". It is *Not verifiable*, and you say so.

## 2. Terms

| English | Русский | Произношение |
|---|---|---|
| claim | утверждение | клэйм |
| source | источник | сорс |
| evidence | доказательство | э́видэнс |
| supported | подтверждено | сапо́ртид |
| contradicted | опровергнуто | контрэди́ктид |
| not verifiable | невозможно проверить | нот вэрифа́йэбл |
| verdict | вердикт, итог | вёрдикт |
| guideline | инструкция, правило оценки | га́йдлайн |

## 3. Practice (synthetic example)

Question to an assistant: *"How do I report a missed bin collection in Merton?"*

Assistant's answer (invented for practice):
> "You can report a missed collection on the Merton Council website. Reports must be made within 2 working days. Merton also fines residents £50 for every missed report."

Task:
1. Split the answer into claims (there are 3).
2. For each claim write: what source you would open, and what verdict you expect if the source says nothing about it.
3. Write a one-line overall verdict.

Model answer:
- Claim 1 "report on the Merton Council website" → check the official Merton page → *Supported* if the page has the report form.
- Claim 2 "within 2 working days" → a specific number: must be found on the official page; if it is not there → *Not verifiable*.
- Claim 3 "£50 fine for every missed report" → an unusual, harmful claim; if no official source says it → *Not verifiable*, and flag it as a likely **hallucination** (Lesson 2).
- Overall: **Not acceptable** — it contains an unsupported claim that could mislead a resident.

## 4. Test

1. A claim is…
   a) the whole answer b) **one statement that can be true or false** c) a source link
2. You cannot find any source for a claim. The verdict is…
   a) Contradicted b) Supported c) **Not verifiable**
3. Which source is best for a council service?
   a) a forum post b) **the council's official page** c) another AI answer
4. An answer has 4 supported claims and 1 contradicted claim about a deadline. The answer is…
   a) acceptable, 80% correct b) **not acceptable** c) not verifiable
5. What must evidence include?
   a) only your opinion b) **link, date checked, the exact supporting sentence** c) the AI's confidence

**Key:** 1-b, 2-c, 3-b, 4-b, 5-b.
Why 4-b: one wrong fact on an important point can make a person act wrongly, so the answer fails even if most of it is right.
