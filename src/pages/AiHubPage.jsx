import { useEffect, useState } from 'react'
import { answerWithRag, explainSimply, connectTopics } from '../rag/ragService'
import {
  analyzeProgress,
  recommendNextSteps,
} from '../ai/actions'
import {
  clearPersonalData,
  getProgressSummary,
  setPersonalizationEnabled,
} from '../context/userContext'
import './PlatformHome.css'

const ACTIONS = [
  { id: 'rag', label: 'Спросить платформу (RAG)' },
  { id: 'explain', label: 'Объяснить простыми словами' },
  { id: 'connect', label: 'Связать две темы' },
  { id: 'analyze', label: 'Анализ прогресса' },
  { id: 'recommend', label: 'Что изучить дальше?' },
]

function AiHubPage() {
  const [query, setQuery] = useState('')
  const [topicB, setTopicB] = useState('')
  const [activeAction, setActiveAction] = useState('rag')
  const [loading, setLoading] = useState(false)
  const [answer, setAnswer] = useState('')
  const [sources, setSources] = useState([])
  const [mode, setMode] = useState('')
  const [summary, setSummary] = useState(getProgressSummary())

  useEffect(() => {
    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        document.getElementById('ai-query')?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  async function runAction() {
    setLoading(true)
    setAnswer('')
    setSources([])
    setMode('')

    try {
      if (activeAction === 'rag') {
        const res = await answerWithRag(query)
        setAnswer(res.answer)
        setSources(res.sources)
        setMode(res.mode)
      } else if (activeAction === 'explain') {
        const res = await explainSimply(query)
        setAnswer(res.answer)
        setSources(res.sources)
        setMode(res.mode)
      } else if (activeAction === 'connect') {
        const parts = query.split(',').map((s) => s.trim())
        const a = parts[0] || query
        const b = topicB || parts[1] || 'AI safety'
        const res = await connectTopics(a, b)
        setAnswer(res.answer)
        setSources(res.sources)
        setMode(res.mode)
      } else if (activeAction === 'analyze') {
        const res = await analyzeProgress('Russian')
        setAnswer(res.text)
        setMode(res.mode)
        setSummary(res.summary)
      } else if (activeAction === 'recommend') {
        const res = await recommendNextSteps('Russian')
        setAnswer(res.text)
        setMode(res.mode)
        setSummary(res.summary)
      }
    } finally {
      setLoading(false)
      setSummary(getProgressSummary())
    }
  }

  return (
    <div className="ai-hub">
      <h1>AI Assistant</h1>
      <p className="ai-kbd-hint">
        Ctrl+K — фокус на поле вопроса. Действия используют RAG и ваш локальный
        прогресс.
      </p>

      <section className="ai-panel progress-card">
        <h2>Ваш прогресс</h2>
        <dl>
          <dt>Статьи</dt>
          <dd>{summary.articlesVisited.length} visited</dd>
          <dt>Упражнения</dt>
          <dd>
            {summary.exerciseAttempts} attempts
            {summary.exerciseAccuracy != null
              ? ` · ${summary.exerciseAccuracy}%`
              : ''}
          </dd>
          <dt>Journey</dt>
          <dd>{summary.journeysCompleted} completed</dd>
          <dt>Слабые темы</dt>
          <dd>
            {summary.weakTopics.length
              ? summary.weakTopics.map((t) => t.tag).join(', ')
              : '—'}
          </dd>
        </dl>
        <div className="privacy-row">
          <label>
            <input
              type="checkbox"
              checked={summary.personalizationEnabled}
              onChange={(e) => {
                setPersonalizationEnabled(e.target.checked)
                setSummary(getProgressSummary())
              }}
            />{' '}
            Использовать персонализацию в AI
          </label>
          <button
            type="button"
            className="secondary"
            onClick={() => {
              clearPersonalData()
              setSummary(getProgressSummary())
            }}
          >
            Очистить мои данные
          </button>
        </div>
      </section>

      <section className="ai-panel">
        <h2>Действия</h2>
        <div className="ai-actions-row">
          {ACTIONS.map((action) => (
            <button
              key={action.id}
              type="button"
              className={activeAction === action.id ? '' : 'secondary'}
              onClick={() => setActiveAction(action.id)}
            >
              {action.label}
            </button>
          ))}
        </div>

        <label htmlFor="ai-query">
          {activeAction === 'connect'
            ? 'Тема A (можно «A, B» через запятую)'
            : 'Запрос / тема'}
        </label>
        <textarea
          id="ai-query"
          rows={3}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            activeAction === 'rag'
              ? 'Что я знаю о галлюцинациях?'
              : 'hallucinations'
          }
          style={{ width: '100%', marginTop: '0.5rem' }}
        />

        {activeAction === 'connect' && (
          <>
            <label htmlFor="topic-b">Тема B</label>
            <input
              id="topic-b"
              value={topicB}
              onChange={(e) => setTopicB(e.target.value)}
              placeholder="prompt structure"
              style={{ width: '100%' }}
            />
          </>
        )}

        <button type="button" onClick={runAction} disabled={loading}>
          {loading ? 'Думаю…' : 'Запустить'}
        </button>

        {answer && (
          <div style={{ marginTop: '1rem' }}>
            <h3>
              Результат
              {mode && (
                <span className="ai-mode-tag">
                  {mode === 'ai' ? 'OpenAI' : 'локальный fallback'}
                </span>
              )}
            </h3>
            <div className="ai-answer">{answer}</div>
          </div>
        )}

        {sources.length > 0 && (
          <>
            <h3>Источники</h3>
            <ul className="ai-sources">
              {sources.map((s) => (
                <li key={s.id}>
                  <strong>[{s.sourceType}]</strong> {s.label}
                  <br />
                  <span>{s.excerpt}</span>
                  {s.relevance != null && (
                    <span> · score {s.relevance}</span>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  )
}

export default AiHubPage
