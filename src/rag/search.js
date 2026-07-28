import { getOrBuildIndex, tokenize } from './contentIndex'

function termFrequency(tokens) {
  const tf = new Map()
  tokens.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1))
  return tf
}

function scoreChunk(queryTokens, chunkTokens, docLength, avgDocLength) {
  const qSet = new Set(queryTokens)
  const tf = termFrequency(chunkTokens)
  let score = 0

  qSet.forEach((term) => {
    if (!tf.has(term)) return
    const freq = tf.get(term)
    const k1 = 1.2
    const b = 0.75
    const idf = 1 + Math.log(1 + 1)
    const numerator = freq * (k1 + 1)
    const denominator =
      freq + k1 * (1 - b + (b * docLength) / Math.max(avgDocLength, 1))
    score += idf * (numerator / denominator)
  })

  return score
}

export function searchContent(query, { limit = 6 } = {}) {
  const chunks = getOrBuildIndex()
  const queryTokens = tokenize(query)

  if (queryTokens.length === 0) {
    return []
  }

  const lengths = chunks.map((c) => tokenize(c.text).length)
  const avgDocLength =
    lengths.reduce((a, b) => a + b, 0) / Math.max(lengths.length, 1)

  const scored = chunks
    .map((chunk, i) => {
      const chunkTokens = tokenize(chunk.text)
      const s = scoreChunk(queryTokens, chunkTokens, chunkTokens.length, avgDocLength)
      return { chunk, score: s }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  return scored.map(({ chunk, score }) => ({
    ...chunk,
    relevance: Math.round(score * 100) / 100,
  }))
}

export function formatSourcesForDisplay(hits) {
  return hits.map((hit) => ({
    id: hit.id,
    label: hit.title,
    sourceType: hit.sourceType,
    excerpt: hit.text.slice(0, 180) + (hit.text.length > 180 ? '…' : ''),
    relevance: hit.relevance,
  }))
}
