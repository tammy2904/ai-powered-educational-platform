# Prompt Academy — умная обучающая платформа (Модули 1–2 + AI)

Объединённый проект **Prompt Engineering Academy** (статьи, упражнения, финальный тест) и **Knowledge Journey** (генерация и прохождение путешествий) с AI-слоем: **RAG-поиск**, **конкретные AI-действия**, **персональный контекст**.

Репозиторий: `C:\Cursor\1\prompt-academy` (исходные модули также были в `knowledge-journey`).

---

## Технологии и зачем

| Технология | Роль |
|------------|------|
| **React 19** | Интерактивные статьи, journey player, AI Hub |
| **Vite** | Быстрый локальный dev и сборка |
| **React Router** | Единая навигация: Home / Articles / Journey / AI |
| **localStorage** | Прогресс пользователя + кэш search index |
| **Plain CSS** | Без лишних UI-библиотек |
| **OpenAI API (опционально)** | Синтез ответов RAG и AI-действий; без ключа работает lexical fallback |

**Почему не отдельный vector DB:** для учебного MVP достаточно индексации абзацев и BM25-поиска в браузере; embeddings можно добавить позже (см. `DEV_NOTES.md`).

---

## Архитектура

```mermaid
flowchart LR
  subgraph content [Content]
    A[Articles]
    E[Exercises]
    J[Saved Journeys]
  end
  subgraph rag [RAG]
    I[contentIndex]
    S[search.js]
    R[ragService]
  end
  subgraph ai [AI Actions]
    P[analyzeProgress]
    N[recommendNext]
    B[journeyBrief]
  end
  subgraph user [Personalization]
    C[userContext localStorage]
  end
  A --> I
  E --> I
  J --> I
  I --> S --> R
  C --> R
  C --> P
  C --> N
  S --> B
```

### RAG

1. `buildContentChunks()` собирает фрагменты: статья → абзац, упражнение → question+explanation, journey → checkpoint/activity.
2. `searchContent(query)` возвращает top-K с score.
3. `answerWithRag()` добавляет personal snippet и вызывает LLM **или** собирает локальный ответ.
4. В UI всегда показываются **источники** (тип, заголовок, excerpt, relevance).

### AI-функции (минимум 2+, реализовано 5)

- RAG-вопрос к платформе
- Объяснить простыми словами
- Связать две темы
- **Анализ прогресса** (слабые topicTags из ошибок)
- **Рекомендации** «что дальше»
- На Journey: **AI brief** по теме с учётом контента платформы

### Персонализация

Хранится локально (`prompt-academy-user-context-v1`):

- попытки упражнений, финальный тест, завершённые journey
- управление: отключить персонализацию / очистить данные

Snippet урезан, чтобы не переполнять контекст LLM.

### UI

- Верхнее меню + кнопка **AI** (FAB)
- `/ai` — палитра действий, прогресс, источники
- **Ctrl+K** — фокус на поле запроса

Сгенерированный контент: journey с флагом `aiGenerated` + бейдж в отчёте; активности по-прежнему из локального шаблона (честное разделение «outline AI / шаги template»).

---

## Структура проекта

```
src/
├── content/          # articles, exercises (для UI и индекса)
├── rag/              # index, search, ragService
├── ai/               # openaiClient, actions
├── context/          # userContext
├── journey/          # Knowledge Journey (модуль 2)
├── pages/            # Home, Articles, Journey, AiHub
├── components/       # AppShell
└── … exercise components (модуль 1)
DEV_NOTES.md
prompts/PROMPT_JOURNAL.md
```

---

## Запуск локально

```bash
cd prompt-academy
npm install
npm run dev
```

Откройте URL из терминала (обычно `http://localhost:5173/`).

### Опционально: полноценный AI-синтез

```bash
cp .env.example .env
# задайте VITE_OPENAI_API_KEY
npm run dev
```

Без ключа RAG и действия всё равно работают в **локальном режиме**.

Сборка:

```bash
npm run build
npm run preview
```

---

## Как попробовать (чеклист сдачи)

### RAG

1. Откройте **AI Assistant** (`/ai`).
2. Действие «Спросить платформу», запрос: `Что я знаю о галлюцинациях?`
3. Должен появиться ответ и список **источников** (`article`, `exercise`).

### AI-действия

1. Пройдите несколько inline-упражнений в **Articles** (можно намеренно ошибиться).
2. `/ai` → **Анализ прогресса** — слабые темы в тексте ответа.
3. **Что изучить дальше?** — рекомендации со ссылкой на статьи/ journey.

### Персонализация

1. Завершите **Final test** в Articles.
2. Пройдите **Knowledge Journey** до отчёта.
3. Обновите страницу `/ai` — счётчики journey и теста сохранены.
4. «Очистить мои данные» — сброс профиля.

### Journey + контент платформы

1. `/journey` → тема `prompt structure` → **AI brief from platform**.
2. Старт journey → финиш → снова RAG по теме — в источниках может появиться `journey`.

---

## Документация процесса

- **`DEV_NOTES.md`** — итерации, решения, trade-offs
- **`prompts/PROMPT_JOURNAL.md`** — системные промпты

---

## Итог

Платформа перестала быть «мёртвой библиотекой»: контент **индексируется**, на него можно **спрашивать с источниками**, AI выполняет **целевые действия**, а не только чат, и система **помнит прогресс** локально с контролем приватности. Модули 1–2 сохранены и связаны в одном приложении.
