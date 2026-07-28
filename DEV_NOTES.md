# DEV_NOTES — AI-расширение Prompt Academy

## Итерация 1: RAG (поиск по контенту)

**Решение:** клиентский индекс без отдельного бэкенда.

- Контент разбит на **chunks**: абзацы статей (`content/articles.js`), тексты упражнений (`content/exercises.js`), сохранённые journey из `localStorage`.
- Поиск: упрощённый **BM25-подобный** скoring по токенам (`rag/search.js`).
- Ответ: при наличии `VITE_OPENAI_API_KEY` — chat completion с системным промптом «только по контексту»; иначе — **локальный fallback** (цитаты top-3 chunks + подсказка про API).
- Индекс кэшируется в `localStorage`; инвалидируется при завершении journey (`invalidateContentIndex`).

**Проблема:** embedding-RAG без сервера тяжёлый для MVP → выбран lexical RAG + опциональный LLM для синтеза.

## Итерация 2: AI-действия (не чат)

Реализовано **5 действий** в `/ai`:

1. Спросить платформу (RAG)
2. Объяснить простыми словами (RAG + тот же pipeline)
3. Связать две темы
4. **Анализ прогресса** — JSON summary + LLM или локальный отчёт
5. **Рекомендации** — слабые теги из ошибок + статьи

На Journey: **AI brief from platform** — outline по теме с учётом RAG-hits (`ai/actions.generateJourneyBrief`).

## Итерация 3: Персональный контекст

`context/userContext.js` → `localStorage`:

- попытки inline-упражнений (id, articleId, topicTags, isCorrect)
- результаты финального теста
- завершённые journey (score, xp, полный объект для индекса)

В промпты попадает **короткий snippet** (`buildPersonalContextSnippet`), не весь лог.

**Privacy:** чекбокс «использовать персонализацию», кнопка «очистить мои данные».

## Итерация 4: Интеграция UI

- `react-router-dom`: Home, Articles, Journey, AI Assistant
- Sticky nav + floating **AI** button
- Ctrl+K — фокус на поле вопроса в AI Hub
- Knowledge Journey встроен в тот же репозиторий (`src/journey/*`)

## Итерация 5: Модули 1–2

- Модуль 1: `pages/ArticlesPage.jsx` (бывший `App.jsx`) + компоненты упражнений
- Модуль 2: journey player, timer, final report — перенесены из knowledge-journey

## Открытые улучшения

- Server-side embeddings / vector DB для больших корпусов
- Сохранение сгенерированных AI journey как отдельный тип контента
- Semantic grading для free-text в journey

## Как проверить локально

```bash
cd C:\Cursor\1\prompt-academy
npm install
# optional: copy .env.example → .env and set VITE_OPENAI_API_KEY
npm run dev
```

1. `/ai` → вопрос про hallucinations → источники `[article]`, `[exercise]`
2. Пройти упражнение с ошибкой → `/ai` → «Анализ прогресса» видит слабую тему
3. `/journey` → topic → complete → повторный RAG находит journey chunks
