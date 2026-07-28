import { useState } from 'react'

function MatchPairs({ exercise, mode = 'inline', onAnswer }) {
  const [matches, setMatches] = useState({})
  const [checked, setChecked] = useState(false)

  const handleChange = (left, right) => {
    if (checked) return

    setMatches((prev) => ({
      ...prev,
      [left]: right,
    }))
  }

  const isPairCorrect = (left, right) => {
    const correctPair = exercise.pairs.find((pair) => pair.left === left)
    return correctPair.right === right
  }

  const correctCount = exercise.pairs.filter((pair) =>
    isPairCorrect(pair.left, matches[pair.left])
  ).length

  const isAnswerCorrect = () => {
    return correctCount === exercise.pairs.length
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
    setMatches({})
    setChecked(false)
  }

  const allAnswered = exercise.pairs.every((pair) => matches[pair.left])

  return (
    <div className="exercise">
      <p className="exerciseType">Match Pairs</p>
      <h3>{exercise.question}</h3>

      <div className="matchGrid">
        {exercise.pairs.map((pair) => {
          const selectedValue = matches[pair.left] || ''
          const isCorrect = checked && isPairCorrect(pair.left, selectedValue)
          const isWrong = checked && selectedValue && !isCorrect

          let selectClass = 'matchSelect'

          if (isCorrect) selectClass += ' correctInput'
          if (isWrong) selectClass += ' wrongInput'

          return (
            <div className="matchRow" key={pair.left}>
              <div className="matchTerm">{pair.left}</div>

              <select
                className={selectClass}
                value={selectedValue}
                disabled={checked}
                onChange={(event) =>
                  handleChange(pair.left, event.target.value)
                }
              >
                <option value="">Choose definition...</option>

                {exercise.definitions.map((definition) => (
                  <option key={definition} value={definition}>
                    {definition}
                  </option>
                ))}
              </select>
            </div>
          )
        })}
      </div>

      {!checked && (
        <button
          className="checkButton"
          onClick={checkAnswer}
          disabled={!allAnswered}
        >
          Check answer
        </button>
      )}

      {checked && (
        <>
          <div className="feedback">
            <strong>
              {isAnswerCorrect()
                ? 'Correct!'
                : `Not quite. You matched ${correctCount} of ${exercise.pairs.length} correctly.`}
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

export default MatchPairs