import { useState } from 'react'

function MultipleChoice({ exercise, mode = 'inline', onAnswer }) {
  const [selected, setSelected] = useState([])
  const [checked, setChecked] = useState(false)

  const toggleOption = (option) => {
    if (checked) return

    if (exercise.multiple) {
      setSelected((prev) =>
        prev.includes(option)
          ? prev.filter((item) => item !== option)
          : [...prev, option]
      )
    } else {
      setSelected([option])
    }
  }

  const isAnswerCorrect = () => {
    const correct = exercise.correctAnswers

    return (
      selected.length === correct.length &&
      selected.every((answer) => correct.includes(answer))
    )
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
    setSelected([])
    setChecked(false)
  }

  return (
    <div className="exercise">
      <p className="exerciseType">Multiple Choice</p>
      <h3>{exercise.question}</h3>

      <div className="options">
        {exercise.options.map((option) => {
          const isSelected = selected.includes(option)
          const isCorrect = exercise.correctAnswers.includes(option)

          let className = 'option'

          if (isSelected && !checked) className += ' selected'

          if (checked && isSelected && isCorrect) className += ' correct'
          if (checked && isSelected && !isCorrect) className += ' wrong'
          if (checked && !isSelected && isCorrect) className += ' missed'

          return (
            <button
              key={option}
              className={className}
              onClick={() => toggleOption(option)}
            >
              {option}
            </button>
          )
        })}
      </div>

      {!checked && (
        <button className="checkButton" onClick={checkAnswer}>
          Check answer
        </button>
      )}

      {checked && (
        <>
          <div className="feedback">
            <strong>{isAnswerCorrect() ? 'Correct!' : 'Not quite.'}</strong>

            {!isAnswerCorrect() && (
              <p>
                Correct answers: {exercise.correctAnswers.join(', ')}
              </p>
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

export default MultipleChoice