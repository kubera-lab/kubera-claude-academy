# Lesson 3 — Data quality evaluation

## 1. Theory

Data quality is checked along six common **dimensions**:

| Dimension | Question | Example problem |
|---|---|---|
| Completeness | Is anything missing? | A home with no postcode |
| Accuracy | Does it match reality / the official source? | Listing says "flat", certificate says "house" |
| Consistency | Do two places in the data agree? | Same ID, two different addresses |
| Validity | Does it follow the format and rules? | Postcode "SW19 XYZ1" |
| Uniqueness | Is anything duplicated? | Same property listed twice |
| Timeliness | Is it up to date? | Certificate expired years ago |

A good data quality report never just says "bad data". For each issue it gives: **record ID, dimension, what was expected, what was found, source, and how many records are affected.** Counts must be calculated, not estimated.

## 2. Terms

| English | Русский | Произношение |
|---|---|---|
| completeness | полнота | компли́тнэс |
| accuracy | точность | э́кьюрэси |
| consistency | согласованность | конси́стэнси |
| validity | корректность формата | вэли́дити |
| uniqueness | уникальность | юни́кнэс |
| timeliness | актуальность | та́ймлинэс |
| duplicate | дубликат | дью́пликэт |
| mismatch | несоответствие | ми́смэтч |

## 3. Practice (synthetic data — invented records)

| id | postcode | listing_type | certificate_type | certificate_year |
|---|---|---|---|---|
| H1 | CR4 1AA | flat | flat | 2021 |
| H2 | | house | house | 2019 |
| H3 | CR4 9ZZ | flat | house | 2023 |
| H4 | CR4 1AA | flat | flat | 2021 |
| H5 | CR4 2BB | house | house | 2008 |

Rule given by the project: certificates older than 10 years count as expired (today is 2026).

Task: find the issues, name the dimension, and count them.

Model answer:
- H2 — postcode missing → **Completeness** (1 record).
- H3 — listing "flat" vs certificate "house" → **Accuracy** (1 record).
- H1 and H4 — identical on every field → possible **Uniqueness** issue (1 pair) — check whether they are really the same home before deleting.
- H5 — certificate from 2008, older than 10 years → **Timeliness** (1 record).
- Report: 4 issue types, 5 records affected (H1/H4 counted as one pair).

## 4. Test

1. A record with no postcode is a problem of…
   a) accuracy b) **completeness** c) timeliness
2. The listing says "flat", the official certificate says "house". This is…
   a) **accuracy** b) validity c) uniqueness
3. "SW19 XYZ1" breaks the postcode format. This is…
   a) completeness b) **validity** c) consistency
4. Two rows are identical. Before deleting one you should…
   a) delete immediately b) **check they really describe the same thing** c) keep both and ignore
5. A good issue report includes…
   a) "the data is bad" b) **ID, dimension, expected, found, source, count** c) an estimate of how many records are wrong

**Key:** 1-b, 2-a, 3-b, 4-b, 5-b.
