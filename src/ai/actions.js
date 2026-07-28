import { chatCompletion } from './openaiClient'
import {
  buildPersonalContextSnippet,
  getProgressSummary,
} from '../context/userContext'
import { searchContent } from '../rag/search'
import { articles } from '../content/articles'

const ANALYZE_SYSTEM = `You are a learning coach for a prompt engineering academy.
Analyze the learner's progress data and give actionable advice: strengths, weak areas, and 3 concrete next steps.
Be encouraging and specific. Respond in the same language as the user message.`

export async function analyzeProgress(userLanguageHint = 'Russian') {
  const summary = getProgressSummary()
  const personal = buildPersonalContextSnippet()

  const localReport = buildLocalProgressReport(summary)

  const apiResult = await chatCompletion({
    system: ANALYZE_SYSTEM,
    user: `Language: ${userLanguageHint}\n\nStructured summary:\n${JSON.stringify(summary, null, 2)}\n\nDetailed log:\n${personal}`,
  })

  if (apiResult.ok) {
    return { text: apiResult.text, mode: 'ai', summary, localReport }
  }

  return {
    text: localReport,
    mode: 'local',
    summary,
    apiError: apiResult.error,
  }
}

function buildLocalProgressReport(summary) {
  const lines = [
    '## Анализ прогресса (локальный режим)',
    '',
    `- Статей посещено: **${summary.articlesVisited.length}**`,
    `- Попыток в упражнениях: **${summary.exerciseAttempts}**`,
  ]

  if (summary.exerciseAccuracy != null) {
    lines.push(`- Точность в inline-упражнениях: **${summary.exerciseAccuracy}%**`)
  }

  lines.push(`- Завершённых journey: **${summary.journeysCompleted}**`)

  if (summary.finalTests.length > 0) {
    const last = summary.finalTests[summary.finalTests.length - 1]
    lines.push(`- Последний финальный тест: **${last.percent}%**`)
  }

  if (summary.weakTopics.length > 0) {
    lines.push('', '**Слабые темы (по ошибкам):**')
    summary.weakTopics.forEach(({ tag, count }) => {
      lines.push(`- ${tag} — ${count} ошибок`)
    })
  } else {
    lines.push('', 'Пока мало данных об ошибках — пройдите упражнения в статьях и финальный тест.')
  }

  lines.push(
    '',
    '**Рекомендации:**',
    '1. Перечитайте статью по самой слабой теме.',
    '2. Пройдите Knowledge Journey по этой теме.',
    '3. Повторите финальный тест и сравните результат.'
  )

  return lines.join('\n')
}

export async function recommendNextSteps(userLanguageHint = 'Russian') {
  const summary = getProgressSummary()
  const weak = summary.weakTopics[0]?.tag

  const article =
    articles.find((a) => a.topicTags.includes(weak)) || articles[0]

  const hits = searchContent(weak || 'prompt engineering', { limit: 4 })

  const apiResult = await chatCompletion({
    system:
      'Recommend 3 next learning steps using the learner profile and content hits. Same language as user.',
    user: `Language: ${userLanguageHint}\nProfile:\n${JSON.stringify(summary)}\nSuggested article: ${article.title}\nContent hits:\n${hits.map((h) => h.title).join('\n')}`,
  })

  const local = [
    '## Что изучить дальше',
    '',
    `1. **${article.title}** — статья в разделе Articles.`,
    weak
      ? `2. **Knowledge Journey** по теме «${weak}» — закрепление практикой.`
      : '2. **Knowledge Journey** — введите интересующую тему.',
    '3. **AI-поиск (RAG)** — задайте вопрос по слабой теме и проверьте источники.',
  ].join('\n')

  if (apiResult.ok) {
    return { text: apiResult.text, mode: 'ai', summary }
  }

  return { text: local, mode: 'local', summary, apiError: apiResult.error }
}

export async function generateJourneyBrief(topic) {
  const hits = searchContent(topic, { limit: 6 })
  const context = hits.map((h) => `- ${h.title}: ${h.text.slice(0, 200)}`).join('\n')

  const apiResult = await chatCompletion({
    system:
      'Create a short learning brief (outline only) for a 4-checkpoint journey. Use platform context when relevant. Bullet points.',
    user: `Topic: ${topic}\nPlatform context:\n${context || 'No hits — use general prompt engineering knowledge.'}`,
    temperature: 0.6,
  })

  return {
    brief: apiResult.ok
      ? apiResult.text
      : `Локальный outline для «${topic}»:\n1. Core idea\n2. Key concepts\n3. Common mistakes\n4. Apply the knowledge\n\nКонтекст платформы:\n${context || '—'}`,
    sources: hits,
    mode: apiResult.ok ? 'ai' : 'local',
  }
}
