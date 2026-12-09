# Источники идей

Проверено 25.11.2026. Отсюда взяты только образовательные принципы. Тексты, картинки и вопросы курса написаны заново, чужие материалы не копировались.

| Проект | Что взяли |
|---|---|
| [Правительство Токио: AI-литерация для жителей](https://www.digitalservice.metro.tokyo.lg.jp/business/ai/ai-literacy) | Короткие жизненные истории (например, рецепт от ИИ, который нельзя принимать без проверки) и объяснение ошибок |
| [Microsoft, Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) и [AI for Beginners](https://github.com/microsoft/ai-for-beginners) | Последовательные короткие уроки, тест после урока, самостоятельный темп, несколько языков |
| [Hugging Face, AI Agents Course](https://huggingface.co/learn/agents-course/en/unit0/introduction) | Интерактивные задания и подтверждение знаний (значок курса). Программирование убрали |
| [JDLA, AI for Everyone](https://www.jdla.org/certificate/everyone/) | Объяснение ИИ людям без технического образования. Наш курс остаётся бесплатным |
| [Open University, AI Fluency](https://www.open.edu/openlearn/digital-computing/ai-fluency) | Практическая польза: письма, планирование, безопасность |
| [Elements of AI](https://www.elementsofai.com/) | Курс «для всех» без кода и сложной математики |
| [生成AIパスポート (GUGA), статья @IT](https://atmarkit.itmedia.co.jp/ait/articles/2606/25/news048.html) | Короткий экзамен на базовую ИИ-грамотность с упором на риски. Идея для будущего итогового теста |
| [METI / IPA Manabi DX Quest](https://www.meti.go.jp/policy/it_policy/jinzai/MDXQuestText_Digests_2024.pdf) | Обучение через рабочие ситуации. У нас каждый урок начинается с реальной задачи |
| Дело Mata v. Avianca (США, 2023) | Реальный пример галлюцинаций в уроке 4: юристов оштрафовали на 5000 долларов за выдуманные ИИ ссылки на судебные решения |

Японский подход микрообучения: маленькие последовательные шаги, визуальные объяснения, постепенное усложнение. В уроке это пять шагов с полосой прогресса.

## Лаборатория KUBERA, курс 1 «Технологии мебельной фабрики»

Учебная мебельная фабрика — обезличенный пример. Факты уроков взяты из кода и проверенных отчётов реального проекта KUBERA на учебных данных (сверено 28.11.2026). Название проекта и его внутренние детали (адреса сайтов и сервера, номера заказов и задач, точные счётчики) в публичную школу не переносятся. Официальные страницы ниже проверены 28.11.2026: каждая открылась, и указанный факт на ней найден.

| Источник | Урок | Что сверено 28.11.2026 | Итог |
|---|---|---|---|
| [Cloudflare Workers AI: цены](https://developers.cloudflare.com/workers-ai/platform/pricing/) | 5 | 10 000 нейронов в день бесплатно; $0.011 за 1 000 нейронов сверх | PASS |
| [Cloudflare D1: цены](https://developers.cloudflare.com/d1/platform/pricing/) | 5 | 5 млн чтений и 100 тыс. записей в день, 5 ГБ на бесплатном плане | PASS |
| [Cloudflare D1: лимиты](https://developers.cloudflare.com/d1/platform/limits/) | 5 | база до 500 МБ на бесплатном плане | PASS |
| [Cloudflare D1: Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/) | 6 | 7 дней на бесплатном плане, 30 дней на платном | PASS |
| [Mozilla pdf.js](https://mozilla.github.io/pdf.js/) | 2 | лицензия Apache-2.0 | PASS |
| [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) | 2 | лицензия Apache-2.0 | PASS |
| [RFC 6238 (TOTP)](https://datatracker.ietf.org/doc/html/rfc6238) | 3 | шаг времени 30 секунд | PASS |
| [NCSC: двухэтапная проверка](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/activate-2-step-verification-on-your-email) | 3 | рекомендация включить 2SV | PASS |
| [GitHub Docs: pull requests](https://docs.github.com/en/pull-requests) | 4 | раздел документации о pull request (старая длинная ссылка вела на другую страницу и заменена) | PASS |
| [UK Government Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework) | 1 | страница открывается; перечень измерений качества дословно не сверялся | PASS (страница), NOT TESTED (измерения) |

## Лаборатория KUBERA, курс 2 «Локальный ИИ и агенты»

Факты курса взяты из контрольной проверки помощника Замбала 28.11.2026 (результаты команд и ответы на учебных задачах). Имена компьютеров, пути к файлам и учётные данные в уроки не переносятся. Официальные страницы проверены 28.11.2026.

| Источник | Урок | Что сверено 28.11.2026 | Итог |
|---|---|---|---|
| [Ollama на GitHub](https://github.com/ollama/ollama) | 1 | лицензия MIT | PASS |
| [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.md) | 1 | по умолчанию адрес 127.0.0.1, порт 11434; модель держится в памяти 5 минут | PASS |
| [Qwen/Qwen2.5-0.5B-Instruct](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct) | 1, 2 | лицензия apache-2.0, около 0,5 млрд параметров | PASS |
| [impira/layoutlm-invoices](https://huggingface.co/impira/layoutlm-invoices) | 2 | лицензия cc-by-nc-sa-4.0 | PASS |
| [Creative Commons BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) | 2 | NonCommercial: нельзя использовать в коммерческих целях | PASS |
| [Model Context Protocol](https://modelcontextprotocol.io/introduction) | 5 | определение MCP: открытый стандарт подключения ИИ-приложений к внешним системам | PASS |
| [Microsoft Learn: триггеры Планировщика заданий](https://learn.microsoft.com/windows/win32/taskschd/trigger-types) | 6 | триггеры по времени и по входу пользователя; режим «только для вошедшего пользователя» | PASS |

## Курс 3 «Claude: от новичка до автоматизации с ИИ» — официальные источники

Проверено 09.12.2026 по **содержимому страниц**: каждая страница открыта в браузере, нужный фрагмент найден в тексте и выписан ниже дословно (на английском, как в источнике). Код ответа 200 сам по себе проверкой не считается. Тарифы и возможности меняются: при обновлении курса проверить каждую строку заново. Тексты курса написаны заново, из источников взяты только факты.

| Источник | Уроки | Утверждение в курсе | Дословный фрагмент источника (09.12.2026) |
|---|---|---|---|
| [Claude plans and pricing](https://claude.com/pricing) | 1, 5, 10–12, 15 | Планы Free, Pro, Max, Ultra (Team и Enterprise — отдельная вкладка) | Таблица «Features — Free, Pro, Max, Ultra» |
| то же | 1, 10, 15 | В Free есть артефакты, веб-поиск, создание файлов с выполнением кода, до 5 проектов | «Create Artifacts — Yes»; «Web search — Yes»; «Create and edit files with code execution — Yes»; «Projects — Up to 5» (колонка Free) |
| то же | 1, 5, 11, 12 | Research, Claude Code и Claude in Chrome не входят в Free | «Research — No»; «Claude Code — No»; «Claude in Chrome — No» (колонка Free) |
| то же | 1 | Лимиты есть во всех планах, окна по 5 часов и неделя | «Every plan has usage limits.»; «Limited usage every 5 hours and every week*» |
| [Privacy Center: model improvement setting](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings) | 1 | Участие в обучении моделей отключается в настройках | «Under Help Improve our AI models, click the button to toggle it off/on»; «we will not use any new chats and coding sessions you have with Claude for future model training» |
| [Help Center: projects](https://support.claude.com/en/articles/9517075-what-are-projects) | 1, 8 | Проекты есть в Free, до 5 | «Projects are available to all users, including those with free Claude accounts. Free users can create a maximum of five projects.» |
| [Help Center: upload files](https://support.claude.com/en/articles/8241126-upload-files-to-claude) | 3, 6 | До 20 файлов в чате; PDF до 1000 страниц; визуальный анализ — до 100 страниц; XLSX требует выполнения кода | «Number of files: Up to 20 files per chat»; «PDFs are limited to 1000 pages»; «Claude analyzes both text and visual elements … in PDFs of 100 pages or fewer. For PDFs from 101 to 1000 pages, Claude processes text only»; «You must enable code execution and file creation in your account to upload XLSX files.» |
| [Help Center: Research](https://support.claude.com/en/articles/11088861-use-research-on-claude) | 5 | Research — только в платных планах | «Research is available for users with paid Claude plans (Pro, Max, Ultra, Team, or Enterprise)» |
| [Help Center: artifacts](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them) | 10 | Артефакты во всех планах; нужна возможность создания файлов; хранение данных — только платные | «Artifacts are available on Free, Pro, Max, Ultra, Team, and Enterprise plans»; «Claude needs Cloud code execution and file creation (called Create and edit files in the updated Settings layout) only to create or edit artifacts in chat»; строка «Store data in an artifact» без отметки в колонке Free |
| [Help Center: Claude in Chrome](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome) | 12 | Платные планы, только Chrome, не на мобильных; работа рискованна | «Claude in Chrome is available on paid plans (Pro, Max, Ultra, Team, and Enterprise)»; «not supported on other Chromium-based web browsers or mobile devices»; «enhanced with our safety classifiers but is still risky» |
| [Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) | 2, 4, 7, 8, 13, 14 | Приёмы: ясность и примеры, XML, роль, размышление, цепочки; начинать с критериев успеха | «All prompting techniques (from clarity and examples to XML structuring, role prompting, thinking, and prompt chaining)…»; «A clear definition of the success criteria for your use case» |
| [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) | 1–3, 5–9, 14, 15 | Разрешить «не знаю», дословные цитаты, ссылки; приёмы не устраняют галлюцинации полностью | «Allow Claude to say “I don’t know”»; «ask Claude to extract word-for-word quotes first»; «Verify with citations»; «they don’t eliminate them entirely» |
| [PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support) | 3 | (дополнительно, для разработчиков) работа с PDF через API | — используется как ссылка для углублённого чтения; правила для чата взяты из справки о загрузке файлов |
| [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) | 9, 10, 13–15 | Сначала критерии успеха, потом тесты | «starts with clearly defining your success criteria and then designing evaluations to measure performance against them» |
| [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) | 14, 15 | Ответ по JSON-схеме, исключения — отказ и обрыв по лимиту | «Structured outputs guarantee schema-compliant responses through constrained decoding»; «The output might not match your schema because the refusal message takes precedence»; «Token limit reached (stop_reason: "max_tokens")» |
| [Computer use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) | 9, 12, 14, 15 | Изолированная среда, без логинов, список сайтов, подтверждение человеком, риск внедрения инструкций | «Using a dedicated virtual machine or container with minimal privileges»; «Avoiding giving the model access to sensitive data, such as account login information»; «Limiting internet access to an allowlist of domains»; «Asking a human to confirm decisions that might result in meaningful real-world consequences»; «In some circumstances, Claude follows commands found in content even when they conflict with your instructions.» |
| [Claude Code overview](https://code.claude.com/docs/en/overview) | 11 | Агентный инструмент; нужна подписка или аккаунт Console | «Claude Code is an agentic coding tool that reads your codebase, edits files, runs commands…»; «Most surfaces require a Claude subscription or Anthropic Console account.» |
| [Claude Code security](https://code.claude.com/docs/en/security) | 11 | Ручной режим — только чтение и вопросы; автоматический — классификатор; полной защиты нет | «Manual mode: Claude Code starts with read-only permissions.»; «Auto mode: A separate classifier model reviews actions instead of you»; «no system is completely immune to all attacks» |
| [Claude Code GitHub Actions](https://code.claude.com/docs/en/github-actions) | 11 | @claude в PR/issue; /install-github-app; права администратора; секрет | «Mention @claude in a pull request or issue comment…»; «run /install-github-app from Claude Code, which sets up the authentication secret and workflow files»; «you need admin access to the repository» |
| [Ollama FAQ](https://docs.ollama.com/faq) | 15 | По умолчанию Ollama доступна только с этого компьютера | «Ollama binds 127.0.0.1 port 11434 by default.» |
