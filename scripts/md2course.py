"""Convert docs/programs/ai-evaluation-qa/lesson-*.md into the site's Course data (src/content/courses/evaluation.ts)."""
import glob, json, re, sys
root = sys.argv[1]
files = sorted(glob.glob(f"{root}/docs/programs/ai-evaluation-qa/lesson-*.md"))

def J(s): return json.dumps(s.strip(), ensure_ascii=False)
def L(en, ru): return "l(" + J(en) + ", " + J(ru) + ")"
def section(t, start, end):
    i = t.index(start) + len(start); j = t.index(end, i) if end else len(t); return t[i:j].strip()
def clean(s):
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", s); s = re.sub(r"`([^`]+)`", r"\1", s); s = re.sub(r"\*(.+?)\*", r"\1", s)
    return s.strip()
def split_bi(s):
    """'EN text / RU text' -> (en, ru); if no separator, same text for both."""
    parts = re.split(r"\s/\s", s, maxsplit=1)
    return (clean(parts[0]), clean(parts[1])) if len(parts) == 2 else (clean(s), clean(s))
def paras(block):
    out, cur = [], []
    for line in block.split("\n"):
        if not line.strip():
            if cur: out.append("\n".join(cur)); cur = []
        else: cur.append(line)
    if cur: out.append("\n".join(cur))
    return [clean(p) for p in out]


def bi_block(block, fname):
    """Split a practice block into separate English and Russian texts.
    Every prose line must be exactly 'EN / RU'; tables and code blocks are language-neutral and go to both."""
    en, ru, code = [], [], False
    for line in block.strip().split("\n"):
        s = line.rstrip()
        if s.startswith("```"):
            code = not code; continue
        if code or not s.strip() or s.lstrip().startswith("|"):
            en.append(s); ru.append(s); continue
        m = re.match(r"^(\s*(?:[-*>]|\d+\.)\s+)?(.*)$", s)
        prefix, body = m.group(1) or "", m.group(2)
        parts = body.split(" / ")
        if len(parts) != 2:
            raise SystemExit(f"{fname}: practice line is not one 'EN / RU' pair: {s[:90]}")
        en.append(prefix + parts[0]); ru.append(prefix + parts[1])
    return clean("\n".join(en)), clean("\n".join(ru))

lessons = []
for n, f in enumerate(files, 1):
    t = open(f, encoding="utf-8").read()
    title_en, title_ru = [x.strip() for x in t.splitlines()[0].lstrip("# ").split(" / ", 1)]
    title_en = re.sub(r"^Lesson \d+ — ", "", title_en); title_ru = re.sub(r"^Урок \d+ — ", "", title_ru)
    en = paras(section(t, "## 1. Theory (EN)", "## 1. Теория (RU)"))
    ru = paras(section(t, "## 1. Теория (RU)", "## 2. Terms"))
    if len(en) != len(ru):  # keep meaning together if paragraph counts differ
        en, ru = ["\n\n".join(en)], ["\n\n".join(ru)]
    if len(en) < 2:
        en, ru = en + [en[0]], ru + [ru[0]]
    terms = [r for r in section(t, "## 2. Terms", "## 3.").splitlines() if r.startswith("|") and not r.startswith("|---") and "English" not in r]
    term_lines = "; ".join(f"{c[1].strip()} — {c[2].strip()} [{c[3].strip()}]" for c in (r.split("|") for r in terms))
    practice = section(t, "## 3.", "## 4.")
    task = practice.split("<details>")[0]
    model = practice.split("</summary>", 1)[1].split("</details>")[0] if "<details>" in practice else ""
    ex_en, ex_ru = bi_block(re.sub(r"^[^\n]*\n", "", task, count=1), f)
    m_en, m_ru = bi_block(model, f)
    model_label = ("Example", "Пример") if "<summary>Example" in practice else ("Model answer", "Образец ответа")
    example_en = ex_en + "\n\n" + model_label[0] + ":\n" + m_en
    example_ru = ex_ru + "\n\n" + model_label[1] + ":\n" + m_ru
    test = section(t, "## 4.", "## 5.")
    qblock, key = test.split("<details>")[0], test.split("</summary>", 1)[1].split("</details>")[0]
    qs = re.split(r"\n(?=\d\. )", "\n" + qblock.split("\n", 2)[-1] if not qblock.lstrip().startswith("1.") else "\n" + qblock)
    questions = []
    for q in [x for x in qs if re.match(r"\d\. ", x.strip())]:
        lines = [x for x in q.strip().splitlines() if x.strip()]
        num = lines[0].split(".", 1)[0]
        pen, pru = split_bi(lines[0].split(". ", 1)[1])
        opts = [split_bi(re.sub(r"^\s*[abc]\)\s*", "", o)) for o in lines[1:] if re.match(r"\s*[abc]\)", o)]
        m = re.search(rf"^{num} — \*\*([abc])\*\*\.?\s*(.*)$", key, re.M)
        correct = "abc".index(m.group(1)); why = clean(m.group(2)) or "See the explanation in the lesson. / См. объяснение в уроке."
        wen, wru = split_bi(why) if " / " in why else (why, why)
        questions.append(f"{{ id: 'q{num}', prompt: {L(pen, pru)}, options: [{', '.join(L(a, b) for a, b in opts)}], correct: {correct}, why: {L(wen, wru)} }}")
    srcs = []
    for line in section(t, "## 5.", None).splitlines():
        m = re.match(r"- (.+?), \*(.+?)\*.*?: (https://\S+)", line) or re.match(r"- (.+?)\*(.+?)\*.*?(https://\S+)", line)
        if m:
            org, title, url = m.group(1).strip(" ,"), m.group(2), m.group(3).rstrip(".")
            srcs.append(f"src({J(title)}, {J(url)}, {J(org)})")
    lessons.append(f"""    {{
      id: 'ev-{n}', v: 1, minutes: 25,
      title: {L(title_en, title_ru)},
      explain: [
        {(','+chr(10)+'        ').join(L(a, b) for a, b in zip(en, ru))},
        {L('Key terms (English — Russian [pronunciation]): ' + term_lines, 'Термины (английский — русский [произношение]): ' + term_lines)},
      ],
      example: {L(example_en, example_ru)},
      sources: [{', '.join(srcs)}],
      exercise: {{ kind: 'choice', questions: [
        {(','+chr(10)+'        ').join(questions)},
      ] }},
    }}""")

print("""// Generated from docs/programs/ai-evaluation-qa/lesson-*.md (the reviewed lesson texts). Edit the Markdown, then regenerate.
import type { Course, Source } from '../types.ts';

const l = (en: string, ru: string) => ({ en, ru });
const EV_CHECKED = '2026-12-09';
const src = (title: string, url: string, org: string): Source => ({
  title, url, org, checked: EV_CHECKED, license: 'Official page; linked only, ideas explained in our own words',
  purpose: l('Official source for this lesson.', 'Официальный источник для этого урока.'),
});

export const EVALUATION: Course = {
  id: 'eval',
  n: 9,
  title: l('AI Evaluation & QA', 'Оценка ИИ и контроль качества'),
  level: l('Beginner to intermediate', 'От начального к среднему'),
  summary: l('Check AI answers and data against sources, write rubrics, test agents and automations, measure honestly and build a portfolio project.', 'Проверяйте ответы ИИ и данные по источникам, пишите рубрики, тестируйте агентов и автоматизации, честно измеряйте и соберите проект для портфолио.'),
  outcome: l('One reproducible evaluation project with dated sources, fixed rules and counts.', 'Один воспроизводимый проект по оценке с датированными источниками, фиксированными правилами и подсчётами.'),
  glossary: [
    { term: l('claim', 'утверждение'), def: l('One statement that can be checked.', 'Одно высказывание, которое можно проверить.') },
    { term: l('rubric', 'рубрика'), def: l('Written rules for judging an answer.', 'Записанные правила оценки ответа.') },
    { term: l('hallucination', 'галлюцинация'), def: l('Content presented as fact without support in the source or reality.', 'Содержание, поданное как факт без опоры на источник или реальность.') },
    { term: l('trace', 'трасса'), def: l('The log of every step an agent took.', 'Журнал всех шагов агента.') },
    { term: l('holdout', 'отложенная часть'), def: l('Test cases kept unseen while improving the system.', 'Тест-кейсы, которые не используют при улучшении системы.') },
  ],
  lessons: [
""" + ",\n".join(lessons) + """,
  ],
};""")
