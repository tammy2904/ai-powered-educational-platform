import { useState } from 'react'

function OrderSteps({ exercise, mode = 'inline', onAnswer }) {
  const [steps, setSteps] = useState(exercise.steps)
  const [checked, setChecked] = useState(false)

  const moveStep = (index, direction) => {
    if (checked) return

    const newIndex = index + direction

    if (newIndex < 0 || newIndex >= steps.length) return

    const updatedSteps = [...steps]
    const temp = updatedSteps[index]

    updatedSteps[index] = updatedSteps[newIndex]
    updatedSteps[newIndex] = temp

    setSteps(updatedSteps)
  }

  const correctCount = steps.filter(
    (step, index) => step === exercise.correctOrder[index]
  ).length

  const isAnswerCorrect = () => {
    return correctCount === exercise.correctOrder.length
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
    setSteps(exercise.steps)
    setChecked(false)
  }

  return (
    <div className="exercise">
      <p className="exerciseType">Order Steps</p>
      <h3>{exercise.question}</h3>

      <div className="orderList">
        {steps.map((step, index) => {
          let className = 'orderItem'

          if (checked && step === exercise.correctOrder[index]) {
            className += ' correct'
          }

          if (checked && step !== exercise.correctOrder[index]) {
            className += ' wrong'
          }

          return (
            <div className={className} key={step}>
              <div className="orderNumber">{index + 1}</div>

              <div className="orderText">{step}</div>

              <div className="orderControls">
                <button
                  className="orderButton"
                  onClick={() => moveStep(index, -1)}
                  disabled={checked || index === 0}
                >
                  ↑
                </button>

                <button
                  className="orderButton"
                  onClick={() => moveStep(index, 1)}
                  disabled={checked || index === steps.length - 1}
                >
                  ↓
                </button>
              </div>
            </div>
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
            <strong>
              {isAnswerCorrect()
                ? 'Correct!'
                : `Not quite. ${correctCount} of ${exercise.correctOrder.length} steps are in the right position.`}
            </strong>

            {!isAnswerCorrect() && (
              <p>Correct order: {exercise.correctOrder.join(' → ')}</p>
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

export default OrderSteps