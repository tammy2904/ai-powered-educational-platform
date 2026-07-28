const STORAGE_KEY = 'prompt-academy-user-context-v1'

const defaultContext = () => ({
  version: 1,
  exerciseAttempts: [],
  finalTests: [],
  savedJourneys: [],
  articlesVisited: [],
  totalStudyMinutes: 0,
  privacy: { allowPersonalization: true },
})

export function loadUserContext() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultContext()
    return { ...defaultContext(), ...JSON.parse(raw) }
  } catch {
    return defaultContext()
  }
}

function save(ctx) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ctx))
}

export function recordExerciseAttempt(exercise, { isCorrect, score = 0 }) {
  const ctx = loadUserContext()
  if (!ctx.privacy.allowPersonalization) return

  ctx.exerciseAttempts.push({
    exerciseId: exercise.id,
    articleId: exercise.articleId,
    topicTags: exercise.topicTags || [],
    isCorrect,
    score,
    at: new Date().toISOString(),
  })
  save(ctx)
}

export function recordFinalTest({ totalScore, maxScore, results }) {
  const ctx = loadUserContext()
  if (!ctx.privacy.allowPersonalization) return

  ctx.finalTests.push({
    totalScore,
    maxScore,
    percent: Math.round((totalScore / maxScore) * 100),
    wrongIds: Object.values(results)
      .filter((r) => !r.isCorrect)
      .map((r) => r.id),
    at: new Date().toISOString(),
  })
  save(ctx)
}

export function recordJourneyCompletion(summary) {
  const ctx = loadUserContext()
  if (!ctx.privacy.allowPersonalization) return

  ctx.savedJourneys.push({
    ...summary,
    id: summary.id || `j-${Date.now()}`,
    completedAt: new Date().toISOString(),
  })
  save(ctx)
}

export function markArticleVisited(articleId) {
  const ctx = loadUserContext()
  if (!ctx.articlesVisited.includes(articleId)) {
    ctx.articlesVisited.push(articleId)
    save(ctx)
  }
}

export function setPersonalizationEnabled(enabled) {
  const ctx = loadUserContext()
  ctx.privacy.allowPersonalization = enabled
  save(ctx)
}

export function clearPersonalData() {
  localStorage.removeItem(STORAGE_KEY)
}

export function buildPersonalContextSnippet(maxItems = 12) {
  const ctx = loadUserContext()
  if (!ctx.privacy.allowPersonalization) {
    return 'Personalization disabled by user.'
  }

  const wrong = ctx.exerciseAttempts.filter((a) => !a.isCorrect).slice(-8)
  const weakTags = {}
  wrong.forEach((a) => {
    ;(a.topicTags || []).forEach((t) => {
      weakTags[t] = (weakTags[t] || 0) + 1
    })
  })

  const lastTest = ctx.finalTests[ctx.finalTests.length - 1]
  const journeys = ctx.savedJourneys.slice(-3)

  const lines = [
    `Articles opened: ${ctx.articlesVisited.join(', ') || 'none'}`,
    `Recent wrong exercises: ${wrong.map((w) => w.exerciseId).join(', ') || 'none'}`,
    `Weak topic tags: ${Object.entries(weakTags)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([t, c]) => `${t}(${c})`)
      .join(', ') || 'none'}`,
  ]

  if (lastTest) {
    lines.push(
      `Last final test: ${lastTest.percent}% (${lastTest.totalScore}/${lastTest.maxScore})`
    )
  }

  journeys.forEach((j) => {
    lines.push(
      `Journey "${j.topic}": score ${j.score}, xp ${j.xp}, completed ${j.completedAt?.slice(0, 10)}`
    )
  })

  return lines.slice(0, maxItems).join('\n')
}

export function getProgressSummary() {
  const ctx = loadUserContext()
  const attempts = ctx.exerciseAttempts
  const correct = attempts.filter((a) => a.isCorrect).length
  const weakTags = {}

  attempts
    .filter((a) => !a.isCorrect)
    .forEach((a) => {
      ;(a.topicTags || []).forEach((t) => {
        weakTags[t] = (weakTags[t] || 0) + 1
      })
    })

  const sortedWeak = Object.entries(weakTags)
    .sort((a, b) => b[1] - a[1])
    .map(([tag, count]) => ({ tag, count }))

  return {
    articlesVisited: ctx.articlesVisited,
    exerciseAttempts: attempts.length,
    exerciseAccuracy:
      attempts.length > 0 ? Math.round((correct / attempts.length) * 100) : null,
    finalTests: ctx.finalTests,
    journeysCompleted: ctx.savedJourneys.length,
    weakTopics: sortedWeak,
    personalizationEnabled: ctx.privacy.allowPersonalization,
  }
}
