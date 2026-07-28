import { useState } from 'react'

function PromptChecklist({ exercise, mode = 'inline', onAnswer }) {
  const [selected, setSelected] = useState([])
  const [checked, setChecked] = useState(false)

  const toggleItem = (item) => {
    if (checked) return

    setSelected((prev) =>
      prev.includes(item)
        ? prev.filter((selectedItem) => selectedItem !== item)
        : [...prev, item]
    )
  }

  const isAnswerCorrect = () => {
    return (
      selected.length === exercise.missingElements.length &&
      selected.every((item) => exercise.missingElements.includes(item))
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
      <p className="exerciseType">Custom Component: Prompt Checklist</p>
      <h3>{exercise.question}</h3>

      <div className="badPromptBox">
        <p>{exercise.promptText}</p>
      </div>

      <p className="smallInstruction">
        Select all elements that are missing from this prompt.
      </p>

      <div className="checklistGrid">
        {exercise.options.map((item) => {
          const isSelected = selected.includes(item)
          const isMissing = exercise.missingElements.includes(item)

          let className = 'checklistItem'

          if (isSelected && !checked) className += ' selected'
          if (checked && isSelected && isMissing) className += ' correct'
          if (checked && isSelected && !isMissing) className += ' wrong'
          if (checked && !isSelected && isMissing) className += ' missed'

          return (
            <button
              key={item}
              className={className}
              onClick={() => toggleItem(item)}
            >
              {item}
            </button>
          )
        })}
      </div>

      {!checked && (
        <button
          className="checkButton"
          onClick={checkAnswer}
          disabled={selected.length === 0}
        >
          Check answer
        </button>
      )}

      {checked && (
        <>
          <div className="feedback">
            <strong>{isAnswerCorrect() ? 'Correct!' : 'Not quite.'}</strong>

            {!isAnswerCorrect() && (
              <p>
                Missing elements: {exercise.missingElements.join(', ')}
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

export default PromptChecklist