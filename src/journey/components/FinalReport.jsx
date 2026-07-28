import { evaluateAnswer } from '../utils/evaluateAnswer'

const FREE_TEXT_TYPES = [
  'FreeResponse',
  'TeachBack',
  'GiveYourExample',
  'FixTheMisconception',
]

const CLOSED_TYPES = ['MultipleChoice', 'TrueFalse', 'FillTheBlank']

function getTotalActivities(journey) {
  return journey.checkpoints.reduce(
    (total, checkpoint) => total + checkpoint.activities.length,
    0
  )
}

function getScorePercentage(correctCount, totalActivities) {
  if (totalActivities === 0) {
    return 0
  }

  return Math.round((correctCount / totalActivities) * 100)
}

function getPerformanceSummary(percentage) {
  if (percentage >= 85) {
    return 'Excellent understanding'
  }

  if (percentage >= 65) {
    return 'Good progress'
  }

  if (percentage >= 40) {
    return 'Needs more practice'
  }

  return 'Start with the basics again'
}

function getCheckpointTitle(journey, checkpointId) {
  const checkpoint = journey.checkpoints.find(
    (item) => item.id === checkpointId
  )

  return checkpoint ? checkpoint.title : 'Unknown checkpoint'
}

function getFeedbackForEntry(entry, journey) {
  if (entry.feedback) {
    return entry.feedback
  }

  if (entry.timedOut) {
    return 'No answer submitted — checkpoint time ran out.'
  }

  const checkpoint = journey.checkpoints.find(
    (item) => item.id === entry.checkpointId
  )
  const activity = checkpoint?.activities.find(
    (item) => item.id === entry.activityId
  )

  if (activity && entry.userAnswer !== null) {
    return evaluateAnswer(activity, entry.userAnswer).feedback
  }

  return '—'
}

function formatUserAnswer(entry) {
  if (entry.timedOut) {
    return 'No answer (timed out)'
  }

  if (entry.userAnswer === null || entry.userAnswer === '') {
    return 'No answer'
  }

  if (typeof entry.userAnswer === 'boolean') {
    return entry.userAnswer ? 'True' : 'False'
  }

  return String(entry.userAnswer)
}

function getResultLabel(entry) {
  if (entry.timedOut) {
    return 'Timed out'
  }

  return entry.isCorrect ? 'Correct' : 'Incorrect'
}

function getResultClass(entry) {
  if (entry.timedOut) {
    return 'report-result report-result--timeout'
  }

  return entry.isCorrect
    ? 'report-result report-result--correct'
    : 'report-result report-result--incorrect'
}

function buildStrengths(answersLog) {
  const strengths = []
  const correctCount = answersLog.filter((entry) => entry.isCorrect).length
  const majorityCorrect = correctCount >= answersLog.length * 0.6

  if (majorityCorrect && answersLog.length > 0) {
    strengths.push('You handled most checkpoint challenges successfully.')
  }

  const freeTextCorrect = answersLog.some(
    (entry) => FREE_TEXT_TYPES.includes(entry.type) && entry.isCorrect
  )

  if (freeTextCorrect) {
    strengths.push('You explained concepts in your own words.')
  }

  const misconceptionCorrect = answersLog.some(
    (entry) => entry.type === 'FixTheMisconception' && entry.isCorrect
  )

  if (misconceptionCorrect) {
    strengths.push('You identified and corrected a misconception.')
  }

  if (strengths.length === 0) {
    strengths.push('You completed the full journey — that is a solid first step.')
  }

  return strengths
}

function buildImprovements(answersLog) {
  const improvements = []

  const hasTimedOut = answersLog.some((entry) => entry.timedOut)

  if (hasTimedOut) {
    improvements.push('Work on answering under time pressure.')
  }

  const freeTextIncorrect = answersLog.some(
    (entry) =>
      FREE_TEXT_TYPES.includes(entry.type) &&
      !entry.isCorrect &&
      !entry.timedOut
  )

  if (freeTextIncorrect) {
    improvements.push('Practice explaining concepts with more detail.')
  }

  const closedIncorrect = answersLog.some(
    (entry) =>
      CLOSED_TYPES.includes(entry.type) &&
      !entry.isCorrect &&
      !entry.timedOut
  )

  if (closedIncorrect) {
    improvements.push('Review key definitions and basic facts.')
  }

  if (improvements.length === 0) {
    improvements.push('Keep practicing to maintain your strong results.')
  }

  return improvements
}

function FinalReport({ journey, answersLog, score, xp, bestStreak, achievements }) {
  const totalCheckpoints = journey.checkpoints.length
  const totalActivities = getTotalActivities(journey)
  const correctAnswers = answersLog.filter((entry) => entry.isCorrect).length
  const incorrectAnswers = answersLog.filter(
    (entry) => !entry.isCorrect && !entry.timedOut
  ).length
  const scorePercentage = getScorePercentage(score, totalActivities)
  const performanceSummary = getPerformanceSummary(scorePercentage)
  const strengths = buildStrengths(answersLog)
  const improvements = buildImprovements(answersLog)
  const earnedAchievements = achievements || []

  function handlePrint() {
    window.print()
  }

  return (
    <section className="final-report card">
      <header className="report-header">
        <h2 className="report-title">Knowledge Journey Report</h2>
        <p className="report-topic">
          <strong>Topic:</strong> {journey.topic}
        </p>
        {journey.aiGenerated && (
          <p className="journey-ai-badge">AI-assisted outline · template activities</p>
        )}
      </header>

      <div className="report-summary-grid">
        <div className="report-stat">
          <span className="report-stat-label">Checkpoints</span>
          <span className="report-stat-value">{totalCheckpoints}</span>
        </div>
        <div className="report-stat">
          <span className="report-stat-label">Activities</span>
          <span className="report-stat-value">{totalActivities}</span>
        </div>
        <div className="report-stat">
          <span className="report-stat-label">Correct</span>
          <span className="report-stat-value">{correctAnswers}</span>
        </div>
        <div className="report-stat">
          <span className="report-stat-label">Incorrect</span>
          <span className="report-stat-value">{incorrectAnswers}</span>
        </div>
        <div className="report-stat report-stat--highlight">
          <span className="report-stat-label">Score</span>
          <span className="report-stat-value">{scorePercentage}%</span>
        </div>
        <div className="report-stat report-stat--highlight">
          <span className="report-stat-label">Total XP</span>
          <span className="report-stat-value">{xp}</span>
        </div>
        <div className="report-stat">
          <span className="report-stat-label">Best streak</span>
          <span className="report-stat-value">{bestStreak || 0}</span>
        </div>
      </div>

      {earnedAchievements.length > 0 && (
        <div className="report-section">
          <h3 className="report-section-title">Achievements earned</h3>
          <div className="report-achievements">
            {earnedAchievements.map((item) => (
              <div key={item.id} className="achievement-badge">
                <span className="achievement-badge-title">{item.title}</span>
                <span className="achievement-badge-desc">{item.description}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="report-performance">
        <h3 className="report-section-title">Performance summary</h3>
        <p className="report-performance-text">{performanceSummary}</p>
      </div>

      <div className="report-section">
        <h3 className="report-section-title">Strengths</h3>
        <ul className="report-list">
          {strengths.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="report-section">
        <h3 className="report-section-title">Areas to improve</h3>
        <ul className="report-list">
          {improvements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="report-section">
        <h3 className="report-section-title">Answer review</h3>
        <div className="report-answers">
          {answersLog.map((entry) => (
            <article
              key={entry.checkpointId + '-' + entry.activityId}
              className="report-answer-item"
            >
              <div className="report-answer-meta">
                <span className="report-checkpoint">
                  {getCheckpointTitle(journey, entry.checkpointId)}
                </span>
                <span className="activity-type">{entry.type}</span>
                <span className={getResultClass(entry)}>
                  {getResultLabel(entry)}
                </span>
              </div>
              <p className="report-question">{entry.question}</p>
              <p className="report-answer-line">
                <strong>Your answer:</strong> {formatUserAnswer(entry)}
              </p>
              <p className="report-feedback-line">
                <strong>Feedback:</strong>{' '}
                {getFeedbackForEntry(entry, journey)}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="report-actions">
        <button type="button" className="generate-btn" onClick={handlePrint}>
          Print / Save as PDF
        </button>
      </div>
    </section>
  )
}

export default FinalReport
