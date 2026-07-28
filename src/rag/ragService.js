import { searchContent, formatSourcesForDisplay } from './search'
import { chatCompletion } from '../ai/openaiClient'
import { buildPersonalContextSnippet } from '../context/userContext'

const RAG_SYSTEM = `You are the learning assistant for Prompt Engineering Academy.
Answer ONLY using the provided context chunks from articles, exercises, and saved journeys.
If the context is insufficient, say what is missing and suggest which article to read.
Always respond in the same language as the user's question.
Keep answers concise (3–6 short paragraphs max).
At the end, list source titles you relied on.`

export async function answerWithRag(userQuestion) {
  const hits = searchContent(userQuestion, { limit: 8 })
  const sources = formatSourcesForDisplay(hits)

  if (hits.length === 0) {
    return {
      answer:
        'По этому запросу в базе платформы ничего не найдено. Попробуйте другие ключевые слова (например: hallucination, tokens, prompt structure) или пройдите статьи в разделе Articles.',
      sources: [],
      mode: 'local',
    }
  }

  const contextBlock = hits
    .map(
      (h, i) =>
        `[${i + 1}] (${h.sourceType}) ${h.title}\n${h.text}`
    )
    .join('\n\n')

  const personal = buildPersonalContextSnippet()

  const apiResult = await chatCompletion({
    system: RAG_SYSTEM,
    user: `Personal learner context (optional):\n${personal}\n\nContext:\n${contextBlock}\n\nQuestion: ${userQuestion}`,
  })

  if (apiResult.ok) {
    return {
      answer: apiResult.text,
      sources,
      mode: 'ai',
    }
  }

  const localAnswer = [
    '**Ответ на основе найденных фрагментов платформы** (локальный режим — API-ключ не задан или недоступен):',
    '',
    ...hits.slice(0, 3).map((h) => `• ${h.text}`),
    '',
    '_Подключите `VITE_OPENAI_API_KEY` в `.env` для связного AI-ответа._',
  ].join('\n')

  return {
    answer: localAnswer,
    sources,
    mode: 'local',
    apiError: apiResult.error,
  }
}

export async function explainSimply(topic) {
  return answerWithRag(
    `Explain "${topic}" in simple words for a beginner learning prompt engineering. Use examples from the platform content.`
  )
}

export async function connectTopics(topicA, topicB) {
  return answerWithRag(
    `How is "${topicA}" related to "${topicB}" in prompt engineering and AI safety? Use platform content.`
  )
}
