import { useState } from 'react'

function TrueFalse({ exercise, mode = 'inline', onAnswer }) {
  const [selected, setSelected] = useState(null)
  const [checked, setChecked] = useState(false)

  const checkAnswer = () => {
    const isCorrect = selected === exercise.correctAnswer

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
    setSelected(null)
    setChecked(false)
  }

  const answers = [
    { label: 'True', value: true },
    { label: 'False', value: false },
  ]

  return (
    <div className="exercise">
      <p className="exerciseType">True / False</p>
      <h3>{exercise.question}</h3>

      <div className="trueFalseButtons">
        {answers.map((answer) => {
          let className = 'option'

          if (selected === answer.value && !checked) className += ' selected'

          if (checked && answer.value === exercise.correctAnswer) {
            className += ' correct'
          }

          if (
            checked &&
            selected === answer.value &&
            answer.value !== exercise.correctAnswer
          ) {
            className += ' wrong'
          }

          return (
            <button
              key={answer.label}
              className={className}
              onClick={() => !checked && setSelected(answer.value)}
            >
              {answer.label}
            </button>
          )
        })}
      </div>

      {!checked && (
        <button
          className="checkButton"
          onClick={checkAnswer}
          disabled={selected === null}
        >
          Check answer
        </button>
      )}

      {checked && (
        <>
          <div className="feedback">
            <strong>
              {selected === exercise.correctAnswer ? 'Correct!' : 'Not quite.'}
            </strong>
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

export default TrueFalse