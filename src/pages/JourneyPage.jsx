import { useState } from 'react'
import JourneyPlayer from '../journey/components/JourneyPlayer'
import { generateJourney } from '../journey/data/journeyGenerator'
import { generateJourneyBrief } from '../ai/actions'
import { recordJourneyCompletion } from '../context/userContext'
import { invalidateContentIndex } from '../rag/contentIndex'
import './JourneyPage.css'

function JourneyPage() {
  const [topic, setTopic] = useState('')
  const [message, setMessage] = useState('')
  const [journey, setJourney] = useState(null)
  const [journeyStarted, setJourneyStarted] = useState(false)
  const [brief, setBrief] = useState('')
  const [briefLoading, setBriefLoading] = useState(false)

  function handleGenerate() {
    if (topic.trim() === '') {
      setMessage('Please enter a topic first.')
      setJourney(null)
      setJourneyStarted(false)
      setBrief('')
    } else {
      const result = generateJourney(topic)
      setJourney(result)
      setJourneyStarted(false)
      setMessage('')
      setBrief('')
    }
  }

  async function handleAiBrief() {
    if (!topic.trim()) {
      setMessage('Enter a topic to generate an AI brief.')
      return
    }
    setBriefLoading(true)
    const result = await generateJourneyBrief(topic.trim())
    setBrief(result.brief)
    setBriefLoading(false)
    if (!journey) {
      setJourney({ ...generateJourney(topic), aiGenerated: true })
    } else {
      setJourney((j) => ({ ...j, aiGenerated: true }))
    }
  }

  function handleStartJourney() {
    setJourneyStarted(true)
  }

  function handleJourneyComplete(summary) {
    recordJourneyCompletion({
      topic: summary.topic,
      title: summary.title,
      score: summary.score,
      xp: summary.xp,
      aiGenerated: summary.aiGenerated,
      journey: summary.journey,
    })
    invalidateContentIndex()
  }

  return (
    <div className="journey-root">
      {!journeyStarted && (
        <main className="card">
          <header className="header">
            <h1>Knowledge Journey</h1>
            <p className="subtitle">
              Turn any topic into an active learning path — now linked to platform
              content and your progress.
            </p>
          </header>

          <section className="input-section">
            <label className="input-label" htmlFor="topic-input">
              Your topic or learning material
            </label>
            <textarea
              id="topic-input"
              className="topic-input"
              placeholder="e.g. AI hallucinations, prompt structure…"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              rows={6}
            />
            <button
              type="button"
              className="generate-btn"
              onClick={handleGenerate}
            >
              Generate Journey (template)
            </button>
            <button
              type="button"
              className="generate-btn"
              onClick={handleAiBrief}
              disabled={briefLoading}
              style={{ marginLeft: '0.5rem' }}
            >
              {briefLoading ? 'Loading…' : 'AI brief from platform (RAG)'}
            </button>
            {message && <p className="message">{message}</p>}
            {brief && (
              <div className="ai-brief">
                <h3>AI learning brief</h3>
                <pre style={{ whiteSpace: 'pre-wrap' }}>{brief}</pre>
                <p className="journey-ai-badge">
                  Journey marked as AI-assisted · activities use local templates
                </p>
              </div>
            )}
          </section>
        </main>
      )}

      {journey && !journeyStarted && (
        <section className="journey card">
          <h2 className="journey-title">{journey.title}</h2>
          <p className="journey-ready">
            {journey.checkpoints.length} checkpoints ·{' '}
            {journey.aiGenerated ? 'AI-assisted' : 'template'} generation
          </p>
          <button
            type="button"
            className="generate-btn start-journey-btn"
            onClick={handleStartJourney}
          >
            Start Journey
          </button>
        </section>
      )}

      {journey && journeyStarted && (
        <JourneyPlayer journey={journey} onComplete={handleJourneyComplete} />
      )}
    </div>
  )
}

export default JourneyPage
