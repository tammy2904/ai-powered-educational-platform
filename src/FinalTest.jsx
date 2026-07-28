import { useEffect, useState } from 'react'
import ExerciseRenderer from './ExerciseRenderer'
import { recordFinalTest } from './context/userContext'

function FinalTest({ questions }) {
  const [results, setResults] = useState({})
  const [saved, setSaved] = useState(false)

  const handleAnswer = (result) => {
    setResults((prev) => ({
      ...prev,
      [result.id]: result,
    }))
  }

  const answeredCount = Object.keys(results).length
  const totalQuestions = questions.length
  const totalScore = Object.values(results).reduce(
    (sum, result) => sum + result.score,
    0
  )
  const maxScore = questions.reduce(
    (sum, question) => sum + (question.points || 1),
    0
  )

  const progress = Math.round((answeredCount / totalQuestions) * 100)
  const isFinished = answeredCount === totalQuestions

  useEffect(() => {
    if (isFinished && !saved) {
      recordFinalTest({ totalScore, maxScore, results })
      setSaved(true)
    }
  }, [isFinished, saved, totalScore, maxScore, results])

  const restartTest = () => {
    setResults({})
    window.location.reload()
  }

  const getRecommendation = () => {
    const percent = (totalScore / maxScore) * 100

    if (percent >= 80) {
      return 'Excellent result. You understand the basics of prompt engineering and can apply them in practice.'
    }

    if (percent >= 50) {
      return 'Good start. Review hallucinations, prompt structure, and answer formats to improve your result.'
    }

    return 'You should repeat the articles and focus on role, context, task, format, hallucinations, and safety.'
  }

  return (
    <section className="testSection" id="final-test">
      <p className="badge dark">Final Test</p>
      <h2>Final Prompt Engineering Test</h2>

      <p>
        Complete 10 questions of different types. The test uses the same reusable
        components as the inline exercises, but now they work in test mode and
        send results to the parent test component.
      </p>

      <div className="progressInfo">
        <span>
          Progress: {answeredCount} / {totalQuestions}
        </span>
        <span>
          Score: {totalScore} / {maxScore}
        </span>
      </div>

      <div className="progressBar">
        <div className="progressFill" style={{ width: `${progress}%` }} />
      </div>

      <div className="testQuestions">
        {questions.map((question, index) => (
          <div className="testQuestion" key={question.id}>
            <p className="questionNumber">Question {index + 1}</p>
            <ExerciseRenderer
              exercise={question}
              mode="test"
              onAnswer={handleAnswer}
            />
          </div>
        ))}
      </div>

      {isFinished && (
        <div className="finalResult">
          <h3>Your final result</h3>
          <p className="scoreBig">
            {totalScore} / {maxScore}
          </p>
          <p>{getRecommendation()}</p>

          <button className="checkButton" onClick={restartTest}>
            Restart test
          </button>
        </div>
      )}
    </section>
  )
}

export default FinalTest