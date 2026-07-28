import { useState } from 'react'

function FillTheBlank({ exercise, mode = 'inline', onAnswer }) {
  const [answer, setAnswer] = useState('')
  const [checked, setChecked] = useState(false)

  const normalize = (text) => text.trim().toLowerCase()

  const isAnswerCorrect = () => {
    return exercise.acceptedAnswers
      .map(normalize)
      .includes(normalize(answer))
  }

  const checkAnswer = () => {
    const isCorrect = isAnswerCorrect()

    setChecked(true)

    if (onAnswer) {
      onAnswer({
        id: exercise.id,
        isCorrect,
        score: isCorrect ? exercise.points || 1 : 0,
      })
    }
  }

  const tryAgain = () => {
    setAnswer('')
    setChecked(false)
  }

  let inputClass = 'blankInput'

  if (checked && isAnswerCorrect()) {
    inputClass += ' correctInput'
  }

  if (checked && !isAnswerCorrect()) {
    inputClass += ' wrongInput'
  }

  return (
    <div className="exercise">
      <p className="exerciseType">Fill the Blank</p>
      <h3>{exercise.question}</h3>

      <input
        className={inputClass}
        type="text"
        value={answer}
        disabled={checked}
        placeholder="Type your answer here..."
        onChange={(event) => setAnswer(event.target.value)}
      />

      {!checked && (
        <button
          className="checkButton"
          onClick={checkAnswer}
          disabled={answer.trim() === ''}
        >
          Check answer
        </button>
      )}

      {checked && (
        <>
          <div className="feedback">
            <strong>{isAnswerCorrect() ? 'Correct!' : 'Not quite.'}</strong>

            {!isAnswerCorrect() && (
              <p>Correct answer: {exercise.acceptedAnswers[0]}</p>
            )}

            <p>{exercise.explanation}</p>
          </div>

          <button className="tryAgainButton" onClick={tryAgain}>
            Try again
          </button>
        </>
      )}
    </div>
  )
}

export default FillTheBlank