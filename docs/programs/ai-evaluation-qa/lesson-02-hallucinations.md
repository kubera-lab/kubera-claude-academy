# Lesson 2 — Detecting hallucinations

## 1. Theory

A **hallucination** is content an AI presents as fact that has no basis in reality or in the given source. It often *looks* confident and detailed.

Common types:
1. **Invented sources** — a book, article, law or URL that does not exist.
2. **Invented numbers** — exact prices, dates, percentages with no source.
3. **Invented entities** — a person, company, product feature or service that does not exist.
4. **Wrong attribution** — a real quote or fact assigned to the wrong person or organisation.
5. **Unfaithful summary** — the summary says something the original text does not say.

How to check:
- Open every link. Does the page exist? Does it say what the answer claims?
- Treat exact numbers and names as claims that **must** be found in a source.
- For summaries, compare sentence by sentence with the original.
- Never "fix" the answer by guessing. Mark it and explain.

## 2. Terms

| English | Русский | Произношение |
|---|---|---|
| hallucination | галлюцинация (выдуманное ИИ) | хэлюсинэ́йшн |
| fabricated | выдуманный, сфабрикованный | фэ́брикэйтид |
| citation | ссылка на источник, цитирование | сайтэ́йшн |
| attribution | указание авторства | этрибью́шн |
| faithful | верный оригиналу | фэ́йсфул |
| grounded | основанный на источнике | гра́ундид |
| confidence | уверенность | ко́нфидэнс |

## 3. Practice (synthetic example)

Original text (invented): *"The library opens 9:00–17:00 Monday to Friday. It is closed at weekends."*

AI summary (invented): *"The library is open every day from 9:00 to 17:00, and on Saturdays until 20:00, according to the 2024 Opening Hours Act."*

Task: find every hallucination and name its type.

Model answer:
1. "every day" — contradicts "closed at weekends" → **unfaithful summary**.
2. "Saturdays until 20:00" — not in the original → **invented number**.
3. "2024 Opening Hours Act" — no such source in the text → **invented source**.
Verdict: the summary is **not faithful**; it must be rejected, not edited by guessing.

## 4. Test

1. A hallucination is…
   a) any spelling mistake b) **content presented as fact with no basis in reality or the source** c) a slow answer
2. An answer cites a URL. First you…
   a) trust it because it looks official b) **open it and check it says the same thing** c) delete the URL
3. "Studies show 73% of users prefer X" with no source is…
   a) supported b) **an unsupported (possibly invented) number** c) a faithful summary
4. A summary adds a fact that is not in the original. This is…
   a) faithful b) **unfaithful** c) grounded
5. You found a hallucination. You should…
   a) replace it with your best guess b) **mark it, name the type and explain** c) ignore it if the rest is good

**Key:** 1-b, 2-b, 3-b, 4-b, 5-b.
