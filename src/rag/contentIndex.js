import { articles } from './articles'
import { finalTestQuestions } from './exercises'
import { loadUserContext } from '../context/userContext'

const INDEX_VERSION = 1
const INDEX_STORAGE_KEY = 'prompt-academy-content-index-v1'

function tokenize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1)
}

function exerciseToText(exercise) {
  const parts = [exercise.question, exercise.explanation]
  if (exercise.options) parts.push(...exercise.options)
  if (exercise.pairs) {
    exercise.pairs.forEach((p) => parts.push(p.left, p.right))
  }
  return parts.filter(Boolean).join(' ')
}

function journeyToChunks(journey) {
  const chunks = []
  const baseMeta = {
    sourceType: 'journey',
    topic: journey.topic,
    aiGenerated: Boolean(journey.aiGenerated),
  }

  chunks.push({
    id: `journey-${journey.id}-title`,
    title: journey.title,
    text: `${journey.title}. Topic: ${journey.topic}`,
    ...baseMeta,
  })

  journey.checkpoints?.forEach((cp) => {
    chunks.push({
      id: `journey-${journey.id}-cp-${cp.id}`,
      title: `${journey.topic} — ${cp.title}`,
      text: [cp.title, cp.goal, cp.explanation].filter(Boolean).join(' '),
      checkpoint: cp.title,
      ...baseMeta,
    })

    cp.activities?.forEach((act) => {
      chunks.push({
        id: `journey-${journey.id}-act-${act.id}`,
        title: `${cp.title}: ${act.type}`,
        text: [
          act.question,
          act.explanation,
          act.hint,
          ...(act.options || []),
        ]
          .filter(Boolean)
          .join(' '),
        checkpoint: cp.title,
        activityType: act.type,
        ...baseMeta,
      })
    })
  })

  return chunks
}

export function buildContentChunks() {
  const chunks = []

  articles.forEach((article) => {
    article.paragraphs.forEach((paragraph, index) => {
      chunks.push({
        id: `${article.id}-p-${index}`,
        sourceType: 'article',
        sourceId: article.id,
        title: article.title,
        text: paragraph,
        topicTags: article.topicTags,
      })
    })
  })

  finalTestQuestions.forEach((exercise) => {
    chunks.push({
      id: `exercise-${exercise.id}`,
      sourceType: 'exercise',
      sourceId: exercise.id,
      articleId: exercise.articleId,
      title: `Exercise: ${exercise.id}`,
      text: exerciseToText(exercise),
      topicTags: exercise.topicTags || [],
    })
  })

  const ctx = loadUserContext()
  ctx.savedJourneys?.forEach((record) => {
    const journeyPayload = record.journey || record
    journeyToChunks({
      ...journeyPayload,
      id: record.id || journeyPayload.id || record.topic,
      topic: record.topic || journeyPayload.topic,
      title: record.title || journeyPayload.title,
      aiGenerated: record.aiGenerated ?? journeyPayload.aiGenerated,
    }).forEach((c) => chunks.push(c))
  })

  return chunks
}

export function getOrBuildIndex() {
  const stored = localStorage.getItem(INDEX_STORAGE_KEY)
  const ctx = loadUserContext()
  const journeyCount = ctx.savedJourneys?.length ?? 0

  if (stored) {
    try {
      const parsed = JSON.parse(stored)
      if (
        parsed.version === INDEX_VERSION &&
        parsed.journeyCount === journeyCount
      ) {
        return parsed.chunks
      }
    } catch {
      /* rebuild */
    }
  }

  const chunks = buildContentChunks()
  localStorage.setItem(
    INDEX_STORAGE_KEY,
    JSON.stringify({
      version: INDEX_VERSION,
      journeyCount,
      builtAt: new Date().toISOString(),
      chunks,
    })
  )
  return chunks
}

export function invalidateContentIndex() {
  localStorage.removeItem(INDEX_STORAGE_KEY)
}

export { tokenize }
