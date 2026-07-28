import { useEffect, useRef, useState } from 'react'
import FinalReport from './FinalReport'
import Timer from './Timer'
import { evaluateAnswer } from '../utils/evaluateAnswer'

const CHOICE_TYPES = ['MultipleChoice', 'TrueFalse']
const TEXT_TYPES = [
  'FillTheBlank',
  'FreeResponse',
  'TeachBack',
  'GiveYourExample',
  'FixTheMisconception',
]

const ACHIEVEMENT_DEFINITIONS = {
  focusedLearner: {
    id: 'focusedLearner',
    title: 'Focused Learner',
    description: 'Completed the first checkpoint',
  },
  strongStreak: {
    id: 'strongStreak',
    title: 'Strong Streak',
    description: 'Reached 3 correct answers in a row',
  },
  clearExplainer: {
    id: 'clearExplainer',
    title: 'Clear Explainer',
    description: 'Gave a correct TeachBack answer',
  },
  exampleBuilder: {
    id: 'exampleBuilder',
    title: 'Example Builder',
    description: 'Gave a correct GiveYourExample answer',
  },
  conceptRepairer: {
    id: 'conceptRepairer',
    title: 'Concept Repairer',
    description: 'Correctly completed FixTheMisconception',
  },
  journeyFinisher: {
    id: 'journeyFinisher',
    title: 'Journey Finisher',
    description: 'Completed the whole journey',
  },
}

function getJourneyTotalActivities(journey) {
  return journey.checkpoints.reduce(
    (total, checkpoint) => total + checkpoint.activities.length,
    0
  )
}

function JourneyPlayer({ journey, onComplete }) {
  const [currentCheckpointIndex, setCurrentCheckpointIndex] = useState(0)
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [textAnswer, setTextAnswer] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [answersLog, setAnswersLog] = useState([])
  const [score, setScore] = useState(0)
  const [xp, setXp] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [achievements, setAchievements] = useState([])
  const [isTimerRunning, setIsTimerRunning] = useState(true)
  const [checkpointTimedOut, setCheckpointTimedOut] = useState(false)
  const reportedComplete = useRef(false)

  const checkpoint = journey.checkpoints[currentCheckpointIndex]
  const activity = checkpoint.activities[currentActivityIndex]
  const totalCheckpoints = journey.checkpoints.length
  const checkpointActivityCount = checkpoint.activities.length
  const journeyTotalActivities = getJourneyTotalActivities(journey)
  const completedActivities = answersLog.length
  const progressPercent = Math.round(
    (completedActivities / journeyTotalActivities) * 100
  )
  const isChallengeActivity = activity.type === 'FixTheMisconception'
  const inputsDisabled = hasSubmitted || checkpointTimedOut

  useEffect(() => {
    if (!isComplete || !onComplete || reportedComplete.current) {
      return
    }
    reportedComplete.current = true
    onComplete({
      topic: journey.topic,
      title: journey.title,
      score,
      xp,
      bestStreak,
      aiGenerated: journey.aiGenerated,
      journey,
      answersLog,
    })
  }, [isComplete, onComplete, journey, score, xp, bestStreak, answersLog])

  function unlockAchievement(achievementKey) {
    const definition = ACHIEVEMENT_DEFINITIONS[achievementKey]

    setAchievements((previousAchievements) => {
      const alreadyUnlocked = previousAchievements.some(
        (item) => item.id === definition.id
      )

      if (alreadyUnlocked) {
        return previousAchievements
      }

      return [...previousAchievements, definition]
    })
  }

  function unlockActivityAchievements(activityType) {
    if (activityType === 'TeachBack') {
      unlockAchievement('clearExplainer')
    }

    if (activityType === 'GiveYourExample') {
      unlockAchievement('exampleBuilder')
    }

    if (activityType === 'FixTheMisconception') {
      unlockAchievement('conceptRepairer')
    }
  }

  function completeCheckpointAchievements(finishedCheckpointIndex) {
    if (finishedCheckpointIndex === 0) {
      unlockAchievement('focusedLearner')
    }
  }

  function finishJourney() {
    unlockAchievement('journeyFinisher')
    setIsComplete(true)
    setIsTimerRunning(false)
  }

  function getUserAnswer() {
    if (CHOICE_TYPES.includes(activity.type)) {
      return selectedAnswer
    }
    return textAnswer.trim()
  }

  function hasAnswer() {
    if (CHOICE_TYPES.includes(activity.type)) {
      return selectedAnswer !== null
    }
    return textAnswer.trim() !== ''
  }

  function buildCorrectFeedbackMessage(baseXp, streakBonus) {
    const totalXp = baseXp + streakBonus
    let message = 'Correct. +' + totalXp + ' XP.'

    if (streakBonus > 0) {
      message += ' Streak bonus: +' + streakBonus + ' XP.'
    }

    return message
  }

  function logTimedOutActivities() {
    const remainingActivities = checkpoint.activities.slice(currentActivityIndex)

    const timedOutEntries = remainingActivities.map((remainingActivity) => ({
      checkpointId: checkpoint.id,
      activityId: remainingActivity.id,
      type: remainingActivity.type,
      question: remainingActivity.question,
      userAnswer: null,
      isCorrect: false,
      earnedXp: 0,
      timedOut: true,
      feedback: 'No answer submitted — checkpoint time ran out.',
    }))

    setAnswersLog((previousLog) => [...previousLog, ...timedOutEntries])
    setStreak(0)
  }

  function moveToNextCheckpointOrFinish() {
    setCheckpointTimedOut(false)
    setFeedback(null)
    setHasSubmitted(false)
    setSelectedAnswer(null)
    setTextAnswer('')

    const isLastCheckpoint = currentCheckpointIndex >= totalCheckpoints - 1

    if (isLastCheckpoint) {
      finishJourney()
      return
    }

    completeCheckpointAchievements(currentCheckpointIndex)
    setCurrentCheckpointIndex((index) => index + 1)
    setCurrentActivityIndex(0)
    setIsTimerRunning(true)
  }

  function handleCheckpointTimeUp() {
    if (checkpointTimedOut || isComplete) {
      return
    }

    setIsTimerRunning(false)
    setCheckpointTimedOut(true)
    logTimedOutActivities()

    setFeedback({
      isCorrect: false,
      message: 'Time is up for this checkpoint. Moving to the next checkpoint.',
      explanation: null,
    })
    setHasSubmitted(true)

    setTimeout(() => {
      moveToNextCheckpointOrFinish()
    }, 2500)
  }

  function handleSubmit() {
    if (checkpointTimedOut) {
      return
    }

    if (!hasAnswer()) {
      setFeedback({
        isCorrect: false,
        message: 'Please enter or select an answer first.',
        explanation: null,
      })
      return
    }

    const userAnswer = getUserAnswer()
    const result = evaluateAnswer(activity, userAnswer)

    let feedbackMessage = result.feedback
    let streakBonus = 0

    if (result.isCorrect) {
      const newStreak = streak + 1

      if (newStreak === 3) {
        streakBonus += 5
        unlockAchievement('strongStreak')
      }

      if (newStreak === 5) {
        streakBonus += 10
      }

      setStreak(newStreak)
      setBestStreak((previousBest) => Math.max(previousBest, newStreak))
      unlockActivityAchievements(activity.type)

      feedbackMessage =
        buildCorrectFeedbackMessage(result.earnedXp, streakBonus) +
        ' ' +
        result.feedback

      setScore((previousScore) => previousScore + 1)
      setXp((previousXp) => previousXp + result.earnedXp + streakBonus)
    } else {
      setStreak(0)
    }

    setFeedback({
      isCorrect: result.isCorrect,
      message: feedbackMessage,
      explanation: activity.explanation,
    })

    setHasSubmitted(true)

    setAnswersLog((previousLog) => [
      ...previousLog,
      {
        checkpointId: checkpoint.id,
        activityId: activity.id,
        type: activity.type,
        question: activity.question,
        userAnswer,
        isCorrect: result.isCorrect,
        earnedXp: result.earnedXp + streakBonus,
        feedback: feedbackMessage,
      },
    ])
  }

  function handleNext() {
    if (checkpointTimedOut) {
      return
    }

    setFeedback(null)
    setHasSubmitted(false)
    setSelectedAnswer(null)
    setTextAnswer('')

    const isLastActivity = currentActivityIndex >= checkpointActivityCount - 1
    const isLastCheckpoint = currentCheckpointIndex >= totalCheckpoints - 1

    if (!isLastActivity) {
      setCurrentActivityIndex((index) => index + 1)
    } else if (!isLastCheckpoint) {
      completeCheckpointAchievements(currentCheckpointIndex)
      setCurrentCheckpointIndex((index) => index + 1)
      setCurrentActivityIndex(0)
      setIsTimerRunning(true)
    } else {
      finishJourney()
    }
  }

  if (isComplete) {
    return (
      <FinalReport
        journey={journey}
        answersLog={answersLog}
        score={score}
        xp={xp}
        bestStreak={bestStreak}
        achievements={achievements}
      />
    )
  }

  return (
    <section className="player card">
      <div className="player-header">
        <p className="player-progress">
          Checkpoint {currentCheckpointIndex + 1} of {totalCheckpoints} · Question{' '}
          {currentActivityIndex + 1} of {checkpointActivityCount}
        </p>
        <div className="player-scoreboard">
          <span className="streak-indicator">Streak: {streak}</span>
          <span>Score: {score}</span>
          <span>XP: {xp}</span>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: progressPercent + '%' }}
          />
        </div>
        <p className="progress-text">
          Progress: {completedActivities} / {journeyTotalActivities} activities
          completed
        </p>
      </div>

      {achievements.length > 0 && (
        <div className="achievements-panel">
          <h3 className="achievements-panel-title">Achievements</h3>
          <div className="achievements-list">
            {achievements.map((item) => (
              <div key={item.id} className="achievement-badge">
                <span className="achievement-badge-title">{item.title}</span>
                <span className="achievement-badge-desc">{item.description}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <Timer
        key={currentCheckpointIndex}
        minutes={checkpoint.estimatedMinutes}
        onTimeUp={handleCheckpointTimeUp}
        isRunning={isTimerRunning}
      />

      <div className="player-checkpoint">
        <h2 className="player-checkpoint-title">{checkpoint.title}</h2>
        <p className="player-checkpoint-goal">{checkpoint.goal}</p>
      </div>

      <div
        className={
          'player-activity' +
          (isChallengeActivity ? ' player-activity--challenge' : '')
        }
      >
        <span
          className={
            'activity-type' +
            (isChallengeActivity ? ' activity-type--challenge' : '')
          }
        >
          {activity.type}
        </span>

        {isChallengeActivity ? (
          <div className="challenge-prompt">
            <p className="challenge-label">Challenge activity</p>
            <p className="player-question player-question--challenge">
              {activity.question}
            </p>
          </div>
        ) : (
          <p className="player-question">{activity.question}</p>
        )}

        {activity.type === 'MultipleChoice' && (
          <div className="player-options">
            {activity.options.map((option) => (
              <button
                key={option}
                type="button"
                className={
                  'option-btn' +
                  (selectedAnswer === option ? ' option-btn--selected' : '')
                }
                onClick={() => setSelectedAnswer(option)}
                disabled={inputsDisabled}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {activity.type === 'TrueFalse' && (
          <div className="player-options player-options--row">
            <button
              type="button"
              className={
                'option-btn' +
                (selectedAnswer === true ? ' option-btn--selected' : '')
              }
              onClick={() => setSelectedAnswer(true)}
              disabled={inputsDisabled}
            >
              True
            </button>
            <button
              type="button"
              className={
                'option-btn' +
                (selectedAnswer === false ? ' option-btn--selected' : '')
              }
              onClick={() => setSelectedAnswer(false)}
              disabled={inputsDisabled}
            >
              False
            </button>
          </div>
        )}

        {activity.type === 'FillTheBlank' && (
          <input
            type="text"
            className="player-text-input"
            placeholder="Type your answer…"
            value={textAnswer}
            onChange={(event) => setTextAnswer(event.target.value)}
            disabled={inputsDisabled}
          />
        )}

        {TEXT_TYPES.includes(activity.type) &&
          activity.type !== 'FillTheBlank' && (
            <textarea
              className={
                'player-textarea' +
                (isChallengeActivity ? ' player-textarea--challenge' : '')
              }
              placeholder={getTextareaPlaceholder(activity.type)}
              value={textAnswer}
              onChange={(event) => setTextAnswer(event.target.value)}
              rows={isChallengeActivity ? 6 : 5}
              disabled={inputsDisabled}
            />
          )}
      </div>

      {!hasSubmitted && !checkpointTimedOut && (
        <button type="button" className="generate-btn" onClick={handleSubmit}>
          Submit Answer
        </button>
      )}

      {feedback && (
        <div
          className={
            'player-feedback' +
            (feedback.isCorrect
              ? ' player-feedback--correct'
              : ' player-feedback--incorrect')
          }
        >
          <p className="player-feedback-message">{feedback.message}</p>
          {feedback.explanation && (
            <p className="player-feedback-explanation">{feedback.explanation}</p>
          )}
        </div>
      )}

      {hasSubmitted && !checkpointTimedOut && (
        <button type="button" className="player-next-btn" onClick={handleNext}>
          Next
        </button>
      )}
    </section>
  )
}

function getTextareaPlaceholder(type) {
  if (type === 'FreeResponse') {
    return 'Write your answer here (at least 40 characters)…'
  }

  if (type === 'TeachBack') {
    return 'Explain the idea as if teaching a friend (at least 60 characters)…'
  }

  if (type === 'GiveYourExample') {
    return 'Give your own example, e.g. "For example, …" (at least 40 characters)…'
  }

  if (type === 'FixTheMisconception') {
    return 'Write a corrected statement that shows deeper understanding (at least 50 characters)…'
  }

  return 'Write your answer here…'
}

export default JourneyPlayer
