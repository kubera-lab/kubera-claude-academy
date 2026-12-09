// Курс для начинающих один: c1 «Основы ИИ». Он растёт по блокам: 8 блоков по 5 уроков = 40 уроков.
// Старые адреса уроков (#/c1/c1l1 ... #/c1/c1l5) и ключ прогресса не меняются.
export const COURSES = [
  { id: 'c1', icon: '👋', open: true,
    title: { ru: 'Основы ИИ', en: 'AI fundamentals' },
    sub: { ru: 'Один курс с нуля: от первого запроса до личного ИИ-помощника. 8 блоков по 5 уроков, прогресс сохраняется', en: 'One course from zero: from your first prompt to a personal AI assistant. 8 blocks of 5 lessons, progress is saved' } },
];

// Блоки курса c1. ready: true — уроки блока уже есть; false — блок в плане.
export const BLOCKS = [
  { n: 1, ready: true, from: 1, to: 5,
    title: { ru: 'Основы ИИ', en: 'AI basics' },
    sub: { ru: 'Что такое ИИ, где ему можно доверять, первый рабочий запрос', en: 'What AI is, when to trust it, your first working prompt' } },
  { n: 2, ready: true, from: 6, to: 10,
    title: { ru: 'Работа с искусственным интеллектом', en: 'Working with AI' },
    sub: { ru: 'Ясная задача, контекст, пример и формат, уточнение, исправление ответа', en: 'A clear task, context, example and format, refining, fixing an answer' } },
  { n: 3, ready: true, from: 11, to: 15,
    title: { ru: 'ИИ в повседневной жизни', en: 'AI in everyday life' },
    sub: { ru: 'Обучение, переводы, путешествия, покупки, бытовые задачи', en: 'Learning, translation, travel, shopping, household tasks' } },
  { n: 4, ready: true, from: 16, to: 20,
    title: { ru: 'Проверка информации', en: 'Checking information' },
    sub: { ru: 'Источники, факты, цифры, галлюцинации, недостоверная информация', en: 'Sources, facts, numbers, hallucinations, unreliable information' } },
  { n: 5, ready: true, from: 21, to: 25,
    title: { ru: 'Цифровая безопасность', en: 'Digital safety' },
    sub: { ru: 'Персональные данные, мошенничество, дипфейки, конфиденциальность', en: 'Personal data, scams, deepfakes, privacy' } },
  { n: 6, ready: true, from: 26, to: 30,
    title: { ru: 'ИИ для работы', en: 'AI for work' },
    sub: { ru: 'Письма, документы, таблицы, анализ информации, рабочие задачи', en: 'Emails, documents, tables, analysing information, work tasks' } },
  { n: 7, ready: true, from: 31, to: 35,
    title: { ru: 'ИИ для творчества', en: 'AI for creative work' },
    sub: { ru: 'Тексты, изображения, идеи, презентации, создание контента', en: 'Texts, images, ideas, presentations, creating content' } },
  { n: 8, ready: true, from: 36, to: 40,
    title: { ru: 'Личный ИИ-помощник', en: 'Your personal AI assistant' },
    sub: { ru: 'Персональные инструкции, память, организация задач, свой помощник', en: 'Personal instructions, memory, organising tasks, your own assistant' } },
];

// «Лаборатория KUBERA»: отдельный раздел. Технологии на обезличенных примерах из проектов KUBERA (учебная мебельная фабрика, помощник Замбала).
// Программа раздела: docs/KUBERA-LAB.md.
export const LAB_COURSES = [
  { id: 'k1', icon: '🧪', open: true,
    title: { ru: 'Технологии мебельной фабрики', en: 'Technology at a furniture factory' },
    sub: { ru: 'Проверка цифр, документы, безопасность, GitHub и облако на примере учебной мебельной фабрики', en: 'Number checks, documents, security, GitHub and the cloud, using a practice furniture factory as the example' } },
  { id: 'k2', icon: '🤖', open: true,
    title: { ru: 'Локальный ИИ и агенты', en: 'Local AI and agents' },
    sub: { ru: 'Ollama, лицензии моделей, агенты, проверка источников, MCP, расписание и память на примере помощника Замбалы', en: 'Ollama, model licences, agents, source checks, MCP, scheduling and memory, using the Dzambala assistant as the example' } },
  { id: 'k3', icon: '🛠️', open: true,
    title: { ru: 'Claude: от новичка до автоматизации с ИИ', en: 'Claude: From Beginner to AI Automation' },
    sub: { ru: '15 уроков: промпты, документы, почта, исследования, данные, артефакты, Claude Code и GitHub, управление компьютером, процессы и итоговый проект. Факты сверены с официальной документацией 09.12.2026', en: '15 lessons: prompts, documents, email, research, data, artifacts, Claude Code and GitHub, computer use, processes and a capstone. Facts checked against official documentation on 9 Dec 2026' } },
];
