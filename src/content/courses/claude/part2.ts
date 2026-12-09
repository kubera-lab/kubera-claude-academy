// Course 10, lessons 6–10. Original text. Examples are synthetic; no real client data.
import { CSRC } from '../../claudeSources.ts';
import { guided, q, term } from './build.ts';

export const C6 = guided({
  id: 'claude-6', minutes: 45,
  title: ['Data analysis', 'Анализ данных'],
  situation: [
    `You receive a CSV export of 2,000 property sales and a question: "What is the average price per area, and is anything wrong with the data?" The file has blank cells, prices written as text and two different date formats.`,
    `Вы получили CSV-выгрузку на 2000 продаж недвижимости и вопрос: «Какая средняя цена по районам и нет ли проблем с данными?» В файле пустые ячейки, цены записаны текстом и два разных формата дат.`,
  ],
  theory: [
    [`With "code execution and file creation" switched on, Claude can write and run code on uploaded files (CSV, Excel), calculate, draw charts and return new files. This is much more reliable than asking a language model to "do the maths in its head": the numbers come from code you can inspect.`,
     `Когда включена функция «выполнение кода и создание файлов», Claude пишет и запускает код на загруженных файлах (CSV, Excel), считает, строит графики и возвращает новые файлы. Это гораздо надёжнее, чем просить языковую модель «посчитать в уме»: цифры получаются кодом, который можно посмотреть.`],
    [`Before any calculation, audit the data. Count rows and columns, missing values per column (missingness), duplicates, impossible values (negative prices, 31 February), mixed formats and outliers. An average calculated on dirty data is a confident wrong number.`,
     `До любых расчётов проведите аудит данных. Посчитайте строки и столбцы, пропуски по каждому столбцу, дубликаты, невозможные значения (отрицательная цена, 31 февраля), смешанные форматы и выбросы. Среднее по грязным данным — это уверенно неверное число.`],
    [`Decide the rules yourself and write them down: what counts as a duplicate, how to treat blanks (exclude, not guess), which date format is correct. Ask Claude to report how many rows each rule affected. That is your audit trail.`,
     `Правила решаете вы и записываете их: что считать дубликатом, как поступать с пустыми значениями (исключать, а не угадывать), какой формат даты верный. Просите Claude сообщать, сколько строк затронуло каждое правило. Это ваш журнал проверки.`],
    [`Validate the result independently. Recalculate one number by hand or in a spreadsheet, check that totals add up, and compare with a known figure. If a result surprises you, look at the rows behind it before telling anyone.`,
     `Проверяйте результат независимо. Пересчитайте одно число вручную или в таблице, проверьте, что итоги сходятся, сравните с известным значением. Если результат удивляет, посмотрите на строки за ним, прежде чем кому-то сообщать.`],
  ],
  terms: [
    term('CSV', 'си-эс-ви', 'файл с разделителями-запятыми', [`A plain-text table: one row per line, values separated by commas.`, `Таблица в виде текста: одна строка — одна запись, значения через запятую.`]),
    term('Missing values (missingness)', 'мисинг вэльюз', 'пропуски', [`Empty cells, and how many there are per column.`, `Пустые ячейки и их количество по столбцам.`]),
    term('Outlier', 'аутлайер', 'выброс', [`A value far from the others: an error or a real rare case.`, `Значение, сильно отличающееся от остальных: ошибка или реальный редкий случай.`]),
    term('Validation rule', 'вэлидэйшн рул', 'правило проверки', [`A fixed test a value must pass, such as "price > 0".`, `Фиксированная проверка значения, например «цена > 0».`]),
    term('Median', 'мидиэн', 'медиана', [`The middle value; less affected by outliers than the average.`, `Серединное значение; меньше зависит от выбросов, чем среднее.`]),
    term('Audit trail', 'одит трэйл', 'журнал проверки', [`A record of what was changed or excluded, and why.`, `Запись о том, что изменено или исключено и почему.`]),
  ],
  steps: [
    [`Check Settings → Capabilities: code execution and file creation must be on.`, `Проверьте «Настройки → Возможности»: выполнение кода и создание файлов должно быть включено.`],
    [`Remove personal data columns you do not need (names, phone numbers) before uploading.`, `До загрузки удалите ненужные столбцы с персональными данными (имена, телефоны).`],
    [`Upload the file and run the audit prompt. Do not ask for results yet.`, `Загрузите файл и выполните промпт аудита. Результаты пока не просите.`],
    [`Decide the cleaning rules and give them to Claude in writing.`, `Решите, какие правила очистки применять, и дайте их Claude письменно.`],
    [`Ask for the calculation and the code used, plus the number of rows excluded by each rule.`, `Попросите расчёт и использованный код, а также число строк, исключённых каждым правилом.`],
    [`Recalculate one figure yourself. Download the cleaned file and the audit report.`, `Пересчитайте одну цифру сами. Скачайте очищенный файл и отчёт о проверке.`],
  ],
  compare: [
    `Weak: "What is the average price by area?"\n→ One table of averages; nobody knows that 140 rows had prices like "£250,000" stored as text and were silently skipped.\n\nStrong: "First audit the file: rows, columns, missing values per column, duplicates by sale_id, invalid dates, prices that are not numbers or ≤ 0. Report counts and 3 example rows for each problem. Do not calculate anything yet."`,
    `Слабо: «Какая средняя цена по районам?»\n→ Таблица средних; никто не знает, что 140 строк с ценой вроде «£250,000» в виде текста были молча пропущены.\n\nСильно: «Сначала проверь файл: строки, столбцы, пропуски по столбцам, дубликаты по sale_id, неверные даты, цены не числом или ≤ 0. Для каждой проблемы — количество и 3 строки-примера. Пока ничего не считай».`,
  ],
  prompts: [
    { title: ['Data audit', 'Аудит данных'], text: [
      `Audit the attached file before any analysis. Report: number of rows and columns; for each column the type and number of missing values; duplicate rows by [key]; values that break these rules: [rules]; outliers (explain your method). For each issue give the count and up to 3 example rows. Do not change or delete data.`,
      `Проверь приложенный файл до любого анализа. Сообщи: число строк и столбцов; для каждого столбца тип и число пропусков; дубликаты по [ключ]; значения, нарушающие правила: [правила]; выбросы (объясни метод). Для каждой проблемы — количество и до 3 строк-примеров. Данные не изменяй и не удаляй.`] },
    { title: ['Analysis with an audit trail', 'Анализ с журналом проверки'], text: [
      `Apply these cleaning rules: [rules]. Report how many rows each rule changed or excluded. Then calculate [metrics] by [group], showing count, median and mean. Show the code you ran. Export the cleaned data as CSV and the audit log as a separate file.`,
      `Примени правила очистки: [правила]. Сообщи, сколько строк изменило или исключило каждое правило. Затем посчитай [показатели] по [группа]: количество, медиана и среднее. Покажи выполненный код. Выгрузи очищенные данные в CSV и журнал проверки отдельным файлом.`] },
  ],
  practiceCase: {
    title: ['GeoAI synthetic property audit', 'аудит синтетических данных о недвижимости для GeoAI'],
    text: [
      `A synthetic file of 1,200 sales was prepared for a GeoAI map of price per area. The audit found 38 blank postcodes, 12 duplicate sale IDs, 140 prices stored as text with "£" and commas, and 5 dates like 2026-02-30. The analyst wrote the rules: convert text prices, exclude blank postcodes from area statistics (not guess them), keep the first of each duplicate, exclude impossible dates. Claude reported the rows affected by each rule. The analyst recalculated one area's median in a spreadsheet: it matched. The map showed medians with the count of sales behind each.`,
      `Для карты цен по районам GeoAI подготовили синтетический файл на 1200 продаж. Аудит нашёл 38 пустых индексов, 12 повторяющихся ID продаж, 140 цен в виде текста с «£» и запятыми и 5 дат вроде 2026-02-30. Аналитик записал правила: преобразовать текстовые цены, исключить пустые индексы из статистики по районам (а не угадывать их), из дубликатов оставить первую запись, исключить невозможные даты. Claude сообщил, сколько строк затронуло каждое правило. Аналитик пересчитал медиану одного района в таблице — совпало. На карте медианы показаны вместе с количеством продаж за каждой.`],
  },
  practice: [
    [`Create or download a small synthetic CSV (20–100 rows). Plant four problems in it: a blank, a duplicate, an impossible date, a price as text.`, `Создайте или скачайте небольшой синтетический CSV (20–100 строк). Заложите четыре проблемы: пропуск, дубликат, невозможную дату, цену текстом.`],
    [`Run the audit prompt. Did Claude find all four? Record what it missed.`, `Выполните промпт аудита. Нашёл ли Claude все четыре? Запишите, что пропущено.`],
    [`Write your cleaning rules, run the analysis prompt, and recalculate one result yourself.`, `Запишите правила очистки, выполните промпт анализа и сами пересчитайте один результат.`],
  ],
  caveats: [
    [`Code execution and file creation was listed on the Free plan on 9 December 2026. Excel (XLSX) uploads require it to be switched on.`, `Выполнение кода и создание файлов на 9 декабря 2026 года указано в бесплатном тарифе. Для загрузки Excel (XLSX) функция должна быть включена.`],
    [`Do not upload personal or client data to a personal account. Use synthetic or anonymised data for learning.`, `Не загружайте персональные и клиентские данные в личный аккаунт. Для обучения используйте синтетические или обезличенные данные.`],
  ],
  quiz: [
    q('c6q1', [`Why audit the data before calculating an average?`, `Зачем проверять данные до расчёта среднего?`],
      [[`Averages on dirty data can be confidently wrong`, `Среднее по грязным данным может быть уверенно неверным`], [`Audits make files smaller`, `Аудит уменьшает файл`], [`Claude cannot calculate otherwise`, `Иначе Claude не умеет считать`]], 0,
      [`Blanks, duplicates and text values silently change results.`, `Пропуски, дубликаты и текстовые значения незаметно меняют результат.`]),
    q('c6q2', [`A postcode is blank. What is the safe rule?`, `Индекс пустой. Какое правило безопасно?`],
      [[`Let Claude guess the likely postcode`, `Пусть Claude угадает вероятный индекс`], [`Exclude it from area statistics and report the count`, `Исключить из статистики по районам и указать количество`], [`Delete the whole file`, `Удалить весь файл`]], 1,
      [`Never invent data; make exclusions visible.`, `Не выдумывайте данные; исключения должны быть видны.`]),
    q('c6q3', [`Why is the median often better than the mean for property prices?`, `Почему для цен недвижимости медиана часто лучше среднего?`],
      [[`It is easier to type`, `Её проще набрать`], [`A few very expensive sales pull the mean up; the median is less affected`, `Несколько очень дорогих продаж тянут среднее вверх; медиана устойчивее`], [`The mean is always wrong`, `Среднее всегда неверно`]], 1,
      [`Report both, with the count behind each.`, `Указывайте оба значения и количество за каждым.`]),
    q('c6q4', [`How do you validate Claude's result independently?`, `Как независимо проверить результат Claude?`],
      [[`Ask Claude if it is sure`, `Спросить Claude, уверен ли он`], [`Recalculate one figure yourself and check totals`, `Самому пересчитать одну цифру и проверить итоги`], [`Trust it if it shows a chart`, `Доверять, если есть график`]], 1,
      [`An independent recalculation catches wrong filters and formulas.`, `Независимый пересчёт выявляет неверные фильтры и формулы.`]),
  ],
  takeaways: [
    [`Audit first, calculate second.`, `Сначала аудит, потом расчёты.`],
    [`You set the cleaning rules; Claude reports what each rule did.`, `Правила очистки задаёте вы; Claude сообщает, что сделало каждое правило.`],
    [`Numbers come from code you can see, and you re-check one.`, `Цифры получаются видимым кодом, и одну вы перепроверяете.`],
  ],
  sources: [CSRC.files, CSRC.upload, CSRC.tests],
});

export const C7 = guided({
  id: 'claude-7', minutes: 35,
  title: ['Content creation', 'Создание контента'],
  situation: [
    `You want to publish a LinkedIn or portfolio post about a project you finished. You have notes, but no time and no idea how to make it interesting without exaggerating.`,
    `Вы хотите опубликовать пост в LinkedIn или в портфолио о завершённом проекте. Заметки есть, а времени и идей, как сделать интересно без преувеличений, нет.`,
  ],
  theory: [
    [`Good content starts with the reader, not the writer: who they are, what they already know, what they should think or do after reading. Give Claude this audience description; it changes vocabulary, length and examples.`,
     `Хороший текст начинается с читателя, а не с автора: кто он, что уже знает, что должен подумать или сделать после прочтения. Дайте Claude описание аудитории — от него зависят слова, длина и примеры.`],
    [`Use Claude as an editor as much as a writer. Ask for an outline first, then a draft, then specific edits: cut 30%, make the first sentence concrete, remove clichés. Several small passes give better results than one "make it perfect".`,
     `Используйте Claude как редактора не меньше, чем как автора. Сначала план, потом черновик, потом конкретные правки: сократить на 30%, сделать первое предложение конкретным, убрать штампы. Несколько небольших проходов дают лучший результат, чем одно «сделай идеально».`],
    [`Factual review is your job. AI text tends to inflate: "revolutionary", "doubled efficiency". Every claim must be true and supportable: numbers from your records, results you can show, no confidential details about clients or colleagues.`,
     `Проверка фактов — ваша задача. Текст ИИ склонен к преувеличениям: «революционный», «эффективность выросла вдвое». Каждое утверждение должно быть правдивым и подтверждаемым: цифры из ваших записей, результаты, которые можно показать, никаких конфиденциальных деталей о клиентах и коллегах.`],
    [`Keep your voice. Give Claude two or three samples of your own writing and ask it to match their style. Be open about AI assistance where your employer, platform or audience expects it.`,
     `Сохраняйте свой голос. Дайте Claude два-три образца своих текстов и попросите писать в их стиле. Сообщайте о помощи ИИ там, где этого ожидают работодатель, площадка или аудитория.`],
  ],
  terms: [
    term('Audience', 'одиэнс', 'аудитория', [`The specific people you write for.`, `Конкретные люди, для которых вы пишете.`]),
    term('Hook', 'хук', 'зацепка', [`The opening line that makes people keep reading.`, `Первая строка, из-за которой читают дальше.`]),
    term('Outline', 'аутлайн', 'план текста', [`The list of sections before the full draft.`, `Список разделов до полного черновика.`]),
    term('Fact-check', 'факт-чек', 'проверка фактов', [`Confirming every claim against a record or source.`, `Подтверждение каждого утверждения записью или источником.`]),
    term('Tone of voice', 'тоун ов войс', 'стиль, голос автора', [`The consistent way an author or brand sounds.`, `Узнаваемая манера автора или бренда.`]),
  ],
  steps: [
    [`Describe the audience and the single message of the post in two sentences.`, `Опишите аудиторию и главную мысль поста в двух предложениях.`],
    [`Give Claude your facts: what you did, tools, measurable result, what you learned.`, `Дайте Claude факты: что вы сделали, инструменты, измеримый результат, чему научились.`],
    [`Ask for three possible outlines and pick one.`, `Попросите три варианта плана и выберите один.`],
    [`Ask for a draft in your style using your writing samples.`, `Попросите черновик в вашем стиле по вашим образцам.`],
    [`Run the fact-check prompt. Remove anything you cannot prove.`, `Выполните промпт проверки фактов. Уберите всё, что не можете подтвердить.`],
    [`Read it aloud, make final edits yourself and publish.`, `Прочитайте вслух, сделайте финальные правки сами и опубликуйте.`],
  ],
  compare: [
    `Weak: "Write a LinkedIn post about my AI project."\n→ "Thrilled to announce a revolutionary AI solution that transformed our business!"\n\nStrong: "Audience: hiring managers for junior data roles. Message: I can clean real data and explain my checks. Facts: audited a 1,200-row synthetic property file, found 4 types of errors, documented 6 cleaning rules, published the notebook on GitHub. Write 150 words, first person, plain and specific, no superlatives, end with the GitHub link placeholder."`,
    `Слабо: «Напиши пост в LinkedIn про мой ИИ-проект».\n→ «Рад объявить о революционном ИИ-решении, которое преобразило наш бизнес!»\n\nСильно: «Аудитория: наниматели на младшие позиции в аналитике данных. Мысль: я умею чистить реальные данные и объяснять проверки. Факты: проверил синтетический файл на 1200 строк, нашёл 4 типа ошибок, описал 6 правил очистки, опубликовал ноутбук на GitHub. 150 слов, от первого лица, просто и конкретно, без превосходных степеней, в конце — место для ссылки на GitHub».`,
  ],
  prompts: [
    { title: ['Portfolio post', 'Пост для портфолио'], text: [
      `Audience: [who]. One message: [what they should remember]. Facts (use only these): [list]. My writing samples: <samples>[2–3 short texts]</samples>. Write a [N]-word post in my style. No superlatives, no claims beyond the facts. Give 2 alternative first lines.`,
      `Аудитория: [кто]. Одна мысль: [что должны запомнить]. Факты (только эти): [список]. Мои образцы текстов: <samples>[2–3 коротких текста]</samples>. Напиши пост на [N] слов в моём стиле. Без превосходных степеней и утверждений сверх фактов. Предложи 2 альтернативные первые строки.`] },
    { title: ['Fact and tone review', 'Проверка фактов и тона'], text: [
      `Review this draft against my fact list. <facts>[list]</facts> <draft>[text]</draft> Mark every sentence as SUPPORTED, NOT IN FACTS, or EXAGGERATED. Flag any confidential detail (client names, internal figures). Suggest a plain replacement for each flagged sentence.`,
      `Проверь черновик по моему списку фактов. <facts>[список]</facts> <draft>[текст]</draft> Пометь каждое предложение: ПОДТВЕРЖДЕНО, НЕТ В ФАКТАХ или ПРЕУВЕЛИЧЕНО. Отметь конфиденциальные детали (имена клиентов, внутренние цифры). Для каждого отмеченного предложения предложи простую замену.`] },
  ],
  practiceCase: {
    title: ['post about the Ollama pilot', 'пост о пилоте Ollama'],
    text: [
      `A team member wrote a portfolio post about testing local models with Ollama. The first AI draft said the pilot "cut costs by 60%" and named the client. The fact review marked the percentage as NOT IN FACTS (nobody had measured costs) and the client name as confidential. The final post said what was tested (three open models on one office laptop), what was learned (good for short internal drafts, too slow for long reports), and linked to a public write-up without client details.`,
      `Сотрудник написал пост для портфолио о тестировании локальных моделей в Ollama. Первый черновик ИИ утверждал, что пилот «сократил расходы на 60%», и называл клиента. Проверка фактов пометила процент как НЕТ В ФАКТАХ (расходы никто не измерял), а имя клиента — как конфиденциальное. Итоговый пост рассказывал, что проверяли (три открытые модели на одном офисном ноутбуке), что выяснили (хорошо для коротких внутренних черновиков, слишком медленно для длинных отчётов), и ссылался на публичное описание без данных клиента.`],
  },
  practice: [
    [`Write a fact list (5–7 items) about a project of yours. Produce a portfolio post with the first prompt.`, `Составьте список фактов (5–7 пунктов) о своём проекте. Подготовьте пост первым промптом.`],
    [`Run the fact and tone review. Fix every flagged sentence.`, `Выполните проверку фактов и тона. Исправьте каждое отмеченное предложение.`],
    [`Publish the post on your GitHub profile README or keep it as a draft for your portfolio.`, `Опубликуйте пост в README своего профиля GitHub или сохраните как черновик для портфолио.`],
  ],
  caveats: [
    [`All steps work on the Free plan.`, `Все шаги работают на бесплатном тарифе.`],
    [`Check the rules of your employer and the platform about AI-assisted content and confidential information before publishing.`, `Перед публикацией проверьте правила работодателя и площадки об ИИ-контенте и конфиденциальной информации.`],
  ],
  quiz: [
    q('c7q1', [`What should you give Claude first for a good post?`, `Что первым дать Claude для хорошего поста?`],
      [[`A request for a viral post`, `Просьбу о вирусном посте`], [`The audience and the one message`, `Аудиторию и одну главную мысль`], [`A list of hashtags`, `Список хештегов`]], 1,
      [`The reader decides vocabulary, length and examples.`, `Читатель определяет слова, длину и примеры.`]),
    q('c7q2', [`The draft says "doubled productivity", but you never measured it. What do you do?`, `В черновике «производительность выросла вдвое», но вы это не измеряли. Что делать?`],
      [[`Keep it; it sounds good`, `Оставить, звучит хорошо`], [`Remove or replace it with what you actually observed`, `Убрать или заменить тем, что вы действительно наблюдали`], [`Change it to "tripled"`, `Заменить на «втрое»`]], 1,
      [`Unsupported claims damage trust and can be misleading.`, `Неподтверждённые утверждения подрывают доверие и могут вводить в заблуждение.`]),
    q('c7q3', [`How do you keep your own voice?`, `Как сохранить свой стиль?`],
      [[`Give Claude samples of your writing to match`, `Дать Claude образцы своих текстов`], [`Use more emojis`, `Добавить больше эмодзи`], [`Ask for "professional" only`, `Просить только «профессионально»`]], 0,
      [`Examples of your style are the clearest instruction.`, `Образцы вашего стиля — самая понятная инструкция.`]),
    q('c7q4', [`Which detail must not appear in a public post?`, `Какая деталь не должна быть в публичном посте?`],
      [[`The tools you used`, `Инструменты, которые вы использовали`], [`A client's name and internal figures without permission`, `Имя клиента и внутренние цифры без разрешения`], [`What you learned`, `Чему вы научились`]], 1,
      [`Confidential information needs explicit permission.`, `Для конфиденциальной информации нужно явное разрешение.`]),
  ],
  takeaways: [
    [`Reader first: audience and one message.`, `Сначала читатель: аудитория и одна мысль.`],
    [`Outline, draft, edits: several small passes.`, `План, черновик, правки — несколько небольших проходов.`],
    [`Every claim true and supportable; nothing confidential.`, `Каждое утверждение правдиво и подтверждаемо; ничего конфиденциального.`],
  ],
  sources: [CSRC.promptOverview, CSRC.examples, CSRC.hallucinations],
});

export const C8 = guided({
  id: 'claude-8', minutes: 35,
  title: ['Meeting preparation', 'Подготовка к встречам'],
  situation: [
    `A one-hour RIDGE project meeting is tomorrow at 10:00. There are three email threads, last month's notes and an open question about the budget. Last time the meeting ended without decisions.`,
    `Завтра в 10:00 часовая встреча по проекту RIDGE. Есть три цепочки писем, заметки прошлого месяца и открытый вопрос о бюджете. В прошлый раз встреча закончилась без решений.`,
  ],
  theory: [
    [`A useful meeting has a purpose stated as decisions or outputs, an agenda with time per item, the right people and pre-reading that arrives early. Claude can turn scattered material into all of these in minutes.`,
     `У полезной встречи есть цель в виде решений или результатов, повестка со временем на каждый пункт, нужные участники и материалы, разосланные заранее. Claude может за минуты превратить разрозненные материалы во всё это.`],
    [`Separate three things in notes: decisions (what was agreed), actions (who does what by when) and open questions. Mixed notes are the main reason actions get lost.`,
     `В заметках разделяйте три вещи: решения (о чём договорились), действия (кто, что, к какому сроку) и открытые вопросы. Смешанные заметки — главная причина, по которой задачи теряются.`],
    [`After the meeting, ask Claude to extract actions from your notes or transcript into a table, then check it with the owner of each action. AI can attribute a task to the wrong person or invent a deadline that was only mentioned as a wish.`,
     `После встречи попросите Claude вынести действия из заметок или расшифровки в таблицу, затем сверьте её с ответственными. ИИ может приписать задачу не тому человеку или превратить пожелание в жёсткий срок.`],
    [`Recording or transcribing a meeting needs everyone's consent and must follow your organisation's rules. Do not upload transcripts with personal or sensitive content to personal accounts.`,
     `Запись или расшифровка встречи требует согласия всех участников и должна соответствовать правилам организации. Не загружайте расшифровки с личными или чувствительными данными в личный аккаунт.`],
  ],
  terms: [
    term('Agenda', 'эджэнда', 'повестка', [`The list of topics with times and expected outcomes.`, `Список тем со временем и ожидаемым результатом.`]),
    term('Pre-read', 'при-рид', 'материалы к встрече', [`Documents participants read before the meeting.`, `Документы, которые участники читают заранее.`]),
    term('Action item', 'экшн айтем', 'поручение, задача', [`A task with an owner and a due date.`, `Задача с ответственным и сроком.`]),
    term('Owner', 'оунэр', 'ответственный', [`The one person accountable for an action.`, `Один человек, отвечающий за задачу.`]),
    term('Minutes', 'минитс', 'протокол', [`The official record of decisions and actions.`, `Официальная запись решений и поручений.`]),
  ],
  steps: [
    [`Collect the material: previous notes, relevant emails, the open questions.`, `Соберите материалы: прошлые заметки, нужные письма, открытые вопросы.`],
    [`Write the purpose as decisions: "Decide X; agree Y".`, `Запишите цель как решения: «Решить X; согласовать Y».`],
    [`Run the agenda prompt and adjust times and owners yourself.`, `Выполните промпт повестки и сами поправьте время и ответственных.`],
    [`Send the agenda and a one-page pre-read at least a day before.`, `Разошлите повестку и материалы на одну страницу не позже чем за день.`],
    [`After the meeting, run the actions prompt on your notes.`, `После встречи выполните промпт поручений по своим заметкам.`],
    [`Confirm each action with its owner and send the minutes.`, `Подтвердите каждое поручение с ответственным и разошлите протокол.`],
  ],
  compare: [
    `Weak: "Make an agenda for tomorrow's meeting."\n→ "1. Welcome 2. Updates 3. AOB".\n\nStrong: "Create a 60-minute agenda for the RIDGE meeting. Purpose: decide whether to move the pilot launch from March to April, and agree who owns the budget question. Material: <notes>…</notes> <emails>…</emails>. For each item: time, owner, the decision or output expected, and the pre-read needed. Put decisions first."`,
    `Слабо: «Составь повестку на завтрашнюю встречу».\n→ «1. Приветствие 2. Новости 3. Разное».\n\nСильно: «Составь повестку на 60 минут для встречи RIDGE. Цель: решить, переносить ли запуск пилота с марта на апрель, и договориться, кто отвечает за вопрос бюджета. Материалы: <notes>…</notes> <emails>…</emails>. Для каждого пункта: время, ответственный, ожидаемое решение или результат и нужные материалы. Решения — в начале».`,
  ],
  prompts: [
    { title: ['Agenda from material', 'Повестка по материалам'], text: [
      `Prepare a [N]-minute agenda. Purpose (decisions needed): [list]. Material: <material>[notes, emails]</material>. Table: Time | Item | Owner | Expected decision/output | Pre-read. Put decision items first, leave 5 minutes for actions recap. Then list questions that the material does not answer.`,
      `Подготовь повестку на [N] минут. Цель (нужные решения): [список]. Материалы: <material>[заметки, письма]</material>. Таблица: Время | Пункт | Ответственный | Ожидаемое решение/результат | Материалы. Пункты с решениями — первыми, 5 минут в конце на повторение поручений. Затем перечисли вопросы, на которые материалы не отвечают.`] },
    { title: ['Decisions and actions from notes', 'Решения и поручения из заметок'], text: [
      `From these notes, extract three lists: Decisions (with the exact wording agreed), Actions (Action | Owner | Due date | Source line), Open questions. If an owner or date is not stated, write "not stated" — do not assign one. <notes>[text]</notes>`,
      `Из этих заметок выдели три списка: Решения (точная согласованная формулировка), Поручения (Поручение | Ответственный | Срок | Строка-источник), Открытые вопросы. Если ответственный или срок не указан — пиши «не указан», не назначай сам. <notes>[текст]</notes>`] },
  ],
  practiceCase: {
    title: ['fictional RIDGE meeting', 'вымышленная встреча RIDGE'],
    text: [
      `Synthetic notes from a RIDGE meeting: "Anna thinks April is safer. Budget — maybe Oleg? Test data needs refresh before launch. Next check-in in two weeks." The actions prompt returned: Decision — none recorded (the launch date was discussed, not decided). Actions — "refresh test data", owner not stated, due "before launch". Open — launch date; budget owner. Instead of minutes that said "launch moved to April, Oleg owns budget", the team got an honest record and fixed both gaps in a five-minute follow-up message.`,
      `Синтетические заметки встречи RIDGE: «Анна считает, что апрель надёжнее. Бюджет — может, Олег? Тестовые данные обновить до запуска. Следующая сверка через две недели». Промпт поручений вернул: Решения — не зафиксированы (дату запуска обсуждали, но не решили). Поручения — «обновить тестовые данные», ответственный не указан, срок «до запуска». Открытые вопросы — дата запуска; ответственный за бюджет. Вместо протокола «запуск перенесён на апрель, бюджет за Олегом» команда получила честную запись и закрыла оба пробела пятиминутным письмом.`],
  },
  practice: [
    [`Use the synthetic RIDGE material above (or your own non-confidential meeting). Produce an agenda with the first prompt.`, `Используйте синтетические материалы RIDGE выше (или свою неконфиденциальную встречу). Подготовьте повестку первым промптом.`],
    [`Write 10 lines of messy notes as if from the meeting. Run the actions prompt.`, `Напишите 10 строк беспорядочных заметок как будто со встречи. Выполните промпт поручений.`],
    [`Find every "not stated" and write the follow-up message that would resolve it.`, `Найдите все «не указан» и напишите письмо, которое закроет эти пробелы.`],
  ],
  caveats: [
    [`Working from pasted notes works on the Free plan. Reading your calendar needs the Google Calendar connector; on Team and Enterprise an admin must enable it.`, `Работа со вставленными заметками доступна на бесплатном тарифе. Для чтения календаря нужен коннектор Google Calendar; на Team и Enterprise его включает администратор.`],
    [`Get consent before recording or transcribing, and follow your organisation's data rules.`, `Перед записью или расшифровкой получите согласие и соблюдайте правила организации о данных.`],
  ],
  quiz: [
    q('c8q1', [`Which meeting purpose is most useful?`, `Какая цель встречи полезнее всего?`],
      [[`"Discuss the project"`, `«Обсудить проект»`], [`"Decide the launch month and agree the budget owner"`, `«Решить месяц запуска и согласовать ответственного за бюджет»`], [`"Catch up"`, `«Пообщаться»`]], 1,
      [`Decisions as the purpose make the meeting measurable.`, `Цель в виде решений делает встречу измеримой.`]),
    q('c8q2', [`The notes say "budget — maybe Oleg?". What should the action table show?`, `В заметках «бюджет — может, Олег?». Что должно быть в таблице поручений?`],
      [[`Owner: Oleg`, `Ответственный: Олег`], [`Owner: not stated (open question)`, `Ответственный: не указан (открытый вопрос)`], [`Delete it`, `Удалить`]], 1,
      [`A guess is not an agreement; confirm with people.`, `Догадка — не договорённость; подтвердите с людьми.`]),
    q('c8q3', [`Why separate decisions, actions and open questions?`, `Зачем разделять решения, поручения и открытые вопросы?`],
      [[`It looks nicer`, `Так красивее`], [`Mixed notes are the main reason actions get lost`, `Смешанные заметки — главная причина потери задач`], [`Claude requires it`, `Этого требует Claude`]], 1,
      [`Separate lists make follow-up clear.`, `Раздельные списки делают дальнейшие шаги ясными.`]),
    q('c8q4', [`What do you need before uploading a meeting transcript?`, `Что нужно до загрузки расшифровки встречи?`],
      [[`Nothing`, `Ничего`], [`Participants' consent and compliance with your organisation's data rules`, `Согласие участников и соответствие правилам организации о данных`], [`A paid plan`, `Платный тариф`]], 1,
      [`Recording and processing other people's words involves their data.`, `Запись и обработка слов других людей затрагивает их данные.`]),
  ],
  takeaways: [
    [`Purpose = decisions; agenda = time, owner, expected output.`, `Цель — решения; повестка — время, ответственный, ожидаемый результат.`],
    [`Decisions, actions and open questions are separate lists.`, `Решения, поручения и открытые вопросы — отдельные списки.`],
    [`"Not stated" is better than a guessed owner or date.`, `«Не указан» лучше угаданного ответственного или срока.`],
  ],
  sources: [CSRC.workspace, CSRC.promptOverview],
});

export const C9 = guided({
  id: 'claude-9', minutes: 45,
  title: ['Task automation', 'Автоматизация задач'],
  situation: [
    `Every Monday someone spends two hours copying new enquiries from a shared inbox into a spreadsheet, sorting them and writing short replies. It is boring, error-prone and a perfect candidate for automation — if it is designed carefully.`,
    `Каждый понедельник кто-то два часа переносит новые запросы из общего ящика в таблицу, сортирует их и пишет короткие ответы. Это скучно, чревато ошибками и отлично подходит для автоматизации — если её грамотно спроектировать.`,
  ],
  theory: [
    [`Every automation has a trigger (what starts it: a new email, a time, a file), actions (what it does: read, classify, draft, write to a table) and an output. Write these down in plain language before choosing any tool.`,
     `У любой автоматизации есть триггер (что её запускает: новое письмо, время, файл), действия (что она делает: читает, классифицирует, готовит черновик, пишет в таблицу) и результат. Запишите их простыми словами до выбора инструмента.`],
    [`Anthropic's engineering guidance recommends starting with the simplest thing that works: a fixed workflow where each step is defined, rather than an autonomous agent that decides its own steps. Add autonomy only when simple steps are not enough.`,
     `Инженерное руководство Anthropic советует начинать с самого простого работающего решения: фиксированного сценария, где каждый шаг определён, а не автономного агента, который сам выбирает шаги. Автономность добавляйте, только когда простых шагов не хватает.`],
    [`Put approval gates before consequential actions. Reading and drafting can run automatically; sending, paying, deleting or publishing should wait for a person. Decide in advance what happens on failure: retry, skip and log, or stop and alert someone.`,
     `Ставьте точки утверждения перед действиями с последствиями. Чтение и черновики могут выполняться автоматически; отправка, оплата, удаление и публикация должны ждать человека. Заранее решите, что происходит при сбое: повтор, пропуск с записью в журнал или остановка с уведомлением.`],
    [`Log every run: input, what the AI decided, what was done, who approved. Without a log you cannot find errors or prove what happened.`,
     `Записывайте каждый запуск: вход, что решил ИИ, что сделано, кто утвердил. Без журнала нельзя найти ошибки и доказать, что произошло.`],
  ],
  terms: [
    term('Trigger', 'триггер', 'триггер, событие запуска', [`The event that starts an automation.`, `Событие, запускающее автоматизацию.`]),
    term('Action', 'экшн', 'действие', [`One step the automation performs.`, `Один шаг, который выполняет автоматизация.`]),
    term('Workflow', 'уоркфлоу', 'рабочий процесс, сценарий', [`A fixed sequence of steps from trigger to output.`, `Фиксированная последовательность шагов от триггера до результата.`]),
    term('Approval gate', 'эпрувал гейт', 'точка утверждения', [`A step where a person must approve before the automation continues.`, `Шаг, на котором человек должен утвердить продолжение.`]),
    term('Failure handling', 'фэйлюр хэндлинг', 'обработка сбоев', [`What the automation does when a step fails.`, `Что делает автоматизация, если шаг не удался.`]),
    term('Idempotent', 'айдэмпоутэнт', 'идемпотентный', [`Safe to run twice: a repeat does not create duplicates.`, `Безопасный при повторе: второй запуск не создаёт дубликатов.`]),
  ],
  steps: [
    [`Describe the manual process as it is today, step by step, with time spent.`, `Опишите ручной процесс как есть сейчас, по шагам, с затратами времени.`],
    [`Mark each step: automatic, AI-assisted with review, or human only.`, `Отметьте каждый шаг: автоматически, с ИИ и проверкой или только человек.`],
    [`Define the trigger, actions, outputs and the approval gates.`, `Определите триггер, действия, результаты и точки утверждения.`],
    [`For each step write what happens on failure.`, `Для каждого шага запишите, что происходит при сбое.`],
    [`Run it by hand with Claude on five real examples before connecting any tool.`, `Прогоните вручную с Claude на пяти реальных примерах, прежде чем подключать инструменты.`],
    [`Only then build it in your tool of choice, with a log.`, `Только потом стройте в выбранном инструменте, с журналом.`],
  ],
  compare: [
    `Weak: "Automate my inbox."\n→ An agent with access to send email, no rules and no log.\n\nStrong: "Design a workflow. Trigger: a new email in enquiries@ (example address). Actions: classify into Quote / Complaint / Other; extract name, topic, deadline; add a row to the tracking table; draft a reply. Approval gate: a person reviews and sends every reply. On failure: leave the email unread, log the error, notify the inbox owner. Log every run."`,
    `Слабо: «Автоматизируй мою почту».\n→ Агент с правом отправки писем, без правил и без журнала.\n\nСильно: «Спроектируй сценарий. Триггер: новое письмо в enquiries@ (пример адреса). Действия: классифицировать как Расчёт / Жалоба / Другое; извлечь имя, тему, срок; добавить строку в таблицу учёта; подготовить черновик ответа. Точка утверждения: каждый ответ человек проверяет и отправляет. При сбое: оставить письмо непрочитанным, записать ошибку, уведомить владельца ящика. Журналировать каждый запуск».`,
  ],
  prompts: [
    { title: ['Workflow design', 'Проектирование сценария'], text: [
      `Here is a manual process: [steps]. Design an automation for it. Return a table: Step | Trigger or input | Action | Automatic / AI + review / Human | Output | On failure. Put an approval gate before anything that sends, pays, deletes or publishes. Then list risks and what to log per run.`,
      `Вот ручной процесс: [шаги]. Спроектируй для него автоматизацию. Верни таблицу: Шаг | Триггер или вход | Действие | Автоматически / ИИ + проверка / Человек | Результат | При сбое. Перед всем, что отправляет, оплачивает, удаляет или публикует, поставь точку утверждения. Затем перечисли риски и что записывать в журнал при каждом запуске.`] },
    { title: ['Dry run on examples', 'Пробный прогон на примерах'], text: [
      `Act as step [N] of this workflow: [description]. Process these 5 inputs one by one. For each, show the output and say whether a person needs to review it and why. Do not take any real action. <inputs>[examples]</inputs>`,
      `Выполни роль шага [N] этого сценария: [описание]. Обработай эти 5 входов по одному. Для каждого покажи результат и скажи, нужна ли проверка человеком и почему. Никаких реальных действий. <inputs>[примеры]</inputs>`] },
  ],
  practiceCase: {
    title: ['GeoAI data refresh workflow', 'сценарий обновления данных GeoAI'],
    text: [
      `A GeoAI layer used an open dataset updated monthly. The team designed a workflow: trigger — first working day of the month; actions — download the new file, run the same validation rules as last month, compare row counts and key statistics, draft a change note; approval gate — an analyst reviews the note before the map is updated; on failure — keep last month's layer and alert the analyst. The dry run on three past months showed one month where 20% of rows disappeared: the workflow stopped and asked, instead of publishing a broken map.`,
      `Слой GeoAI использовал открытый набор данных, обновляемый ежемесячно. Команда спроектировала сценарий: триггер — первый рабочий день месяца; действия — скачать новый файл, применить те же правила проверки, что в прошлом месяце, сравнить число строк и ключевые показатели, подготовить заметку об изменениях; точка утверждения — аналитик проверяет заметку до обновления карты; при сбое — оставить прошлый слой и уведомить аналитика. Пробный прогон на трёх прошлых месяцах выявил месяц, где пропало 20% строк: сценарий остановился и спросил, а не опубликовал сломанную карту.`],
  },
  practice: [
    [`Pick a repetitive task from your work (at least weekly). Describe it as it is now.`, `Выберите повторяющуюся задачу из работы (не реже раза в неделю). Опишите её как есть.`],
    [`Run the workflow design prompt. Check that every consequential action has an approval gate.`, `Выполните промпт проектирования. Убедитесь, что перед каждым действием с последствиями есть точка утверждения.`],
    [`Do a dry run on five examples. Record how many outputs you would have changed.`, `Сделайте пробный прогон на пяти примерах. Запишите, сколько результатов вы бы исправили.`],
  ],
  caveats: [
    [`Designing and dry-running works on the Free plan. Running automations needs a tool: connectors in Claude, Claude Code or GitHub Actions (paid Claude plan or API key), or a third-party automation service. Each has its own permissions and costs.`, `Проектирование и пробный прогон работают на бесплатном тарифе. Для запуска нужен инструмент: коннекторы в Claude, Claude Code или GitHub Actions (платный тариф Claude или ключ API) либо сторонний сервис автоматизации. У каждого свои разрешения и стоимость.`],
    [`Automations that act on people (hiring, credit, health) carry legal duties. Keep a human decision in them.`, `Автоматизации, влияющие на людей (найм, кредиты, здоровье), несут юридические обязанности. Решение в них принимает человек.`],
  ],
  quiz: [
    q('c9q1', [`What starts an automation?`, `Что запускает автоматизацию?`],
      [[`An action`, `Действие`], [`A trigger`, `Триггер`], [`A log`, `Журнал`]], 1,
      [`The trigger is the event; actions follow.`, `Триггер — это событие; действия идут после него.`]),
    q('c9q2', [`Where should an approval gate go?`, `Где нужна точка утверждения?`],
      [[`Before reading an email`, `Перед чтением письма`], [`Before sending, paying, deleting or publishing`, `Перед отправкой, оплатой, удалением или публикацией`], [`Nowhere; it slows things down`, `Нигде, она замедляет`]], 1,
      [`Consequential, hard-to-undo actions need a person.`, `Действия с последствиями, которые трудно отменить, требуют человека.`]),
    q('c9q3', [`What does Anthropic's agent guidance recommend as a starting point?`, `С чего советует начинать руководство Anthropic по агентам?`],
      [[`The most autonomous agent possible`, `С максимально автономного агента`], [`The simplest fixed workflow that works`, `С простейшего работающего фиксированного сценария`], [`No AI at all`, `Вообще без ИИ`]], 1,
      [`Add complexity only when simple steps are not enough.`, `Сложность добавляют, только когда простых шагов не хватает.`]),
    q('c9q4', [`A step fails because the table is unavailable. What is good failure handling?`, `Шаг не выполнен — таблица недоступна. Какая обработка сбоя правильная?`],
      [[`Silently skip the email`, `Молча пропустить письмо`], [`Leave the email unprocessed, log the error and notify the owner`, `Оставить письмо необработанным, записать ошибку и уведомить владельца`], [`Retry forever`, `Повторять бесконечно`]], 1,
      [`Failures must be visible and recoverable.`, `Сбои должны быть видны и исправимы.`]),
  ],
  takeaways: [
    [`Trigger, actions, output: write them in plain words first.`, `Триггер, действия, результат — сначала простыми словами.`],
    [`Approval gates before anything consequential; failure plan for every step.`, `Точка утверждения перед всем важным; план на случай сбоя для каждого шага.`],
    [`Simple workflow first, dry run, then a tool — with a log.`, `Сначала простой сценарий и пробный прогон, потом инструмент — с журналом.`],
  ],
  sources: [CSRC.agents, CSRC.chains, CSRC.workspace],
});

export const C10 = guided({
  id: 'claude-10', minutes: 45,
  title: ['Claude Artifacts', 'Claude Artifacts (артефакты)'],
  situation: [
    `Your team keeps asking you the same question: "How much will this job cost?" You have a price list and a few rules. A small calculator page would save everyone time, but you are not a programmer.`,
    `Команда постоянно спрашивает одно и то же: «Сколько будет стоить эта работа?» У вас есть прайс и несколько правил. Небольшая страница-калькулятор сэкономила бы всем время, но вы не программист.`,
  ],
  theory: [
    [`An artifact is a self-contained piece of content Claude creates beside the chat: a document, a slide deck, a design, a dashboard or a small interactive tool. You can edit it, come back to it and share it. Artifacts start private to you.`,
     `Артефакт — это самостоятельный результат, который Claude создаёт рядом с чатом: документ, презентация, дизайн, дашборд или небольшой интерактивный инструмент. Его можно редактировать, возвращаться к нему и делиться им. Артефакты изначально видны только вам.`],
    [`To build a tool, describe it like a specification: who uses it, the inputs, the rules, the output, and examples with correct answers. The examples become your tests. Then try the tool yourself with normal, edge and wrong inputs.`,
     `Чтобы сделать инструмент, опишите его как техническое задание: кто пользуется, какие входные данные, правила, результат и примеры с правильными ответами. Примеры станут вашими тестами. Затем проверьте инструмент сами на обычных, пограничных и неправильных данных.`],
    [`Testing is not optional. A calculator that gives a wrong price looks just as professional as a correct one. Check every example, try zero, negative and very large values, empty fields and text where a number is expected.`,
     `Тестирование обязательно. Калькулятор с неверной ценой выглядит так же профессионально, как правильный. Проверьте каждый пример, попробуйте ноль, отрицательные и очень большие значения, пустые поля и текст вместо числа.`],
    [`Before sharing, check what the artifact contains: no personal data, no internal prices you should not publish, and a visible note of the date and assumptions. If others use it to make decisions, someone must own and update it.`,
     `Перед тем как делиться, проверьте содержимое артефакта: никаких персональных данных и внутренних цен, которые нельзя публиковать, и видимая пометка о дате и допущениях. Если по нему принимают решения, у него должен быть ответственный, который его обновляет.`],
  ],
  terms: [
    term('Artifact', 'артифакт', 'артефакт', [`Content Claude creates beside the chat that you can edit, reuse and share.`, `Результат рядом с чатом, который можно редактировать, использовать снова и которым можно делиться.`]),
    term('Specification (spec)', 'спэсификэйшн (спэк)', 'техническое задание', [`A clear description of what a tool must do.`, `Ясное описание того, что должен делать инструмент.`]),
    term('Edge case', 'эдж кейс', 'пограничный случай', [`An unusual input at the limits: zero, empty, very large.`, `Необычный вход на границе: ноль, пусто, очень большое.`]),
    term('Test case', 'тэст кейс', 'тестовый пример', [`An input with the answer you expect.`, `Вход с ожидаемым ответом.`]),
    term('Template', 'тэмплэйт', 'шаблон', [`A starting layout, such as Docs, Slides or Design.`, `Стартовая заготовка, например Docs, Slides или Design.`]),
  ],
  steps: [
    [`Check Settings → Capabilities: "Create and edit files" (code execution and file creation) must be on.`, `Проверьте «Настройки → Возможности»: «Создание и редактирование файлов» (выполнение кода и создание файлов) должно быть включено.`],
    [`Write the spec: users, inputs, rules, output and at least five test cases with answers.`, `Напишите ТЗ: пользователи, входы, правила, результат и не менее пяти тестовых примеров с ответами.`],
    [`Ask Claude to build the tool as an artifact using the spec prompt.`, `Попросите Claude сделать инструмент как артефакт по промпту с ТЗ.`],
    [`Test every case yourself and note failures. Ask Claude to fix one problem at a time.`, `Сами проверьте каждый пример и запишите ошибки. Просите Claude исправлять по одной проблеме.`],
    [`Try edge and wrong inputs. The tool must show a clear message, not a wrong number.`, `Попробуйте пограничные и неверные данные. Инструмент должен показывать понятное сообщение, а не неверное число.`],
    [`Add the date and assumptions on the page. Share only after a final check.`, `Добавьте на страницу дату и допущения. Делитесь только после финальной проверки.`],
  ],
  compare: [
    `Weak: "Make me a price calculator."\n→ A nice page with made-up prices.\n\nStrong: "Build an interactive artifact: a quote calculator for a bike repair shop. Inputs: service (from this list with prices: …), quantity (1–10), express (yes/no, +20%). Output: total in £ with two decimals. Rules: … Show an error for quantities outside 1–10. Test cases: (Puncture, 1, no) → £12.00; (Service, 2, yes) → £108.00; … Show 'Prices as of [date]' at the bottom."`,
    `Слабо: «Сделай мне калькулятор цен».\n→ Красивая страница с выдуманными ценами.\n\nСильно: «Сделай интерактивный артефакт: калькулятор стоимости для веломастерской. Входы: услуга (из списка с ценами: …), количество (1–10), срочно (да/нет, +20%). Результат: сумма в £ с двумя знаками. Правила: … Для количества вне 1–10 показывать ошибку. Тесты: (Прокол, 1, нет) → £12.00; (ТО, 2, да) → £108.00; … Внизу: „Цены на [дата]“».`,
  ],
  prompts: [
    { title: ['Tool from a spec', 'Инструмент по ТЗ'], text: [
      `Build an interactive artifact. Purpose: [what it helps with]. Users: [who]. Inputs: [fields, allowed values]. Rules: [calculations or logic]. Output: [what is shown]. Validation: show a clear message for [invalid cases]. Test cases (must all pass): [input → expected output]. Show "[assumptions], as of [date]" on the page. Keep it simple and accessible: labels on every field, works on a phone.`,
      `Сделай интерактивный артефакт. Назначение: [с чем помогает]. Пользователи: [кто]. Входы: [поля, допустимые значения]. Правила: [расчёты или логика]. Результат: [что показывается]. Проверка: для [недопустимые случаи] — понятное сообщение. Тестовые примеры (все должны проходить): [вход → ожидаемый результат]. На странице: «[допущения], на [дата]». Просто и доступно: подписи у всех полей, работает на телефоне.`] },
    { title: ['Test report', 'Отчёт о тестировании'], text: [
      `Here are my test results for the artifact: [case → what I saw]. For each failing case, explain the likely cause and fix only that. After fixing, list which cases I should re-test.`,
      `Вот мои результаты тестирования артефакта: [пример → что я увидел]. Для каждого непройденного примера объясни вероятную причину и исправь только её. После исправления перечисли, какие примеры мне нужно проверить заново.`] },
  ],
  practiceCase: {
    title: ['GeoAI coordinate checker', 'проверка координат для GeoAI'],
    text: [
      `A GeoAI analyst built an artifact that checks whether a latitude/longitude pair is in the expected region and warns when the two numbers look swapped. Spec test cases included London (51.51, −0.13) → OK and (−0.13, 51.51) → "possibly swapped". The first version accepted latitude 151 without warning; the test report caught it and the fix added a range check (−90 to 90). The analyst kept the artifact private and shared it only with the team after the final test pass.`,
      `Аналитик GeoAI сделал артефакт, который проверяет, попадает ли пара широта/долгота в нужный регион, и предупреждает, если числа, похоже, перепутаны. Среди тестов ТЗ: Лондон (51.51, −0.13) → OK и (−0.13, 51.51) → «возможно, перепутаны». Первая версия принимала широту 151 без предупреждения; отчёт о тестировании это выявил, а исправление добавило проверку диапазона (от −90 до 90). Аналитик держал артефакт закрытым и поделился им с командой только после финальной проверки.`],
  },
  practice: [
    [`Choose a small calculator or checklist tool useful at your work or home. Write a spec with five test cases.`, `Выберите небольшой калькулятор или чек-лист, полезный на работе или дома. Напишите ТЗ с пятью тестовыми примерами.`],
    [`Build it as an artifact. Test every case and three edge cases; write a test report.`, `Сделайте его артефактом. Проверьте все примеры и три пограничных случая; напишите отчёт о тестировании.`],
    [`Fix failures one at a time until all cases pass. Add the date and assumptions.`, `Исправляйте ошибки по одной, пока все примеры не пройдут. Добавьте дату и допущения.`],
  ],
  caveats: [
    [`Checked 9 December 2026: artifacts are available on Free, Pro, Max, Ultra, Team and Enterprise. Free users can start from the Docs, Slides and Design templates; Data, Sheets and Whiteboards templates need Pro or higher. Artifacts need "Create and edit files" switched on.`, `Проверено 9 декабря 2026: артефакты доступны на Free, Pro, Max, Ultra, Team и Enterprise. На бесплатном тарифе можно начинать с шаблонов Docs, Slides и Design; шаблоны Data, Sheets и Whiteboards требуют Pro и выше. Для артефактов нужно включить «Создание и редактирование файлов».`],
    [`Artifacts start private. When you share one, others may see its content; artifacts that call Claude use each viewer's own plan limits.`, `Артефакты изначально закрыты. Когда вы делитесь, другие могут видеть содержимое; артефакты, которые обращаются к Claude, расходуют лимиты тарифа каждого пользователя.`],
  ],
  quiz: [
    q('c10q1', [`What turns your examples into a quality check for an artifact?`, `Что превращает ваши примеры в проверку качества артефакта?`],
      [[`Writing them as test cases with expected answers and checking each`, `Записать их как тесты с ожидаемыми ответами и проверить каждый`], [`Asking Claude if it works`, `Спросить Claude, работает ли`], [`A nice design`, `Красивый дизайн`]], 0,
      [`Expected answers make correctness measurable.`, `Ожидаемые ответы делают правильность измеримой.`]),
    q('c10q2', [`Which is an edge case for a quantity field limited to 1–10?`, `Что является пограничным случаем для поля «количество» с диапазоном 1–10?`],
      [[`5`, `5`], [`0 or 11`, `0 или 11`], [`3`, `3`]], 1,
      [`Values just outside the limits test the validation.`, `Значения сразу за границами проверяют валидацию.`]),
    q('c10q3', [`Who can see a new artifact by default?`, `Кто по умолчанию видит новый артефакт?`],
      [[`Everyone on the internet`, `Весь интернет`], [`Only you, until you share it`, `Только вы, пока не поделитесь`], [`Your whole organisation`, `Вся организация`]], 1,
      [`Artifacts start private to their creator.`, `Артефакты изначально видны только создателю.`]),
    q('c10q4', [`Which artifact template needs Pro or higher (December 2026)?`, `Какой шаблон артефактов требует Pro и выше (декабрь 2026)?`],
      [[`Docs`, `Docs`], [`Slides`, `Slides`], [`Data`, `Data`]], 2,
      [`Docs, Slides and Design are on Free; Data, Sheets and Whiteboards need Pro or higher.`, `Docs, Slides и Design есть на бесплатном тарифе; Data, Sheets и Whiteboards требуют Pro и выше.`]),
  ],
  takeaways: [
    [`Describe a tool like a spec, with test cases.`, `Описывайте инструмент как ТЗ, с тестовыми примерами.`],
    [`Test normal, edge and wrong inputs before sharing.`, `Проверяйте обычные, пограничные и неверные входы до того, как делиться.`],
    [`Artifacts start private; show date and assumptions on the page.`, `Артефакты изначально закрыты; указывайте на странице дату и допущения.`],
  ],
  sources: [CSRC.artifacts, CSRC.files, CSRC.tests],
});
