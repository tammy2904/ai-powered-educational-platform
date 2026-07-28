import MultipleChoice from './MultipleChoice'
import TrueFalse from './TrueFalse'
import FillTheBlank from './FillTheBlank'
import MatchPairs from './MatchPairs'
import OrderSteps from './OrderSteps'
import PromptChecklist from './PromptChecklist'

function ExerciseRenderer({ exercise, mode = 'inline', onAnswer }) {
  switch (exercise.type) {
    case 'multiple-choice':
      return (
        <MultipleChoice
          exercise={exercise}
          mode={mode}
          onAnswer={onAnswer}
        />
      )

    case 'true-false':
      return (
        <TrueFalse
          exercise={exercise}
          mode={mode}
          onAnswer={onAnswer}
        />
      )

    case 'fill-the-blank':
      return (
        <FillTheBlank
          exercise={exercise}
          mode={mode}
          onAnswer={onAnswer}
        />
      )

    case 'match-pairs':
      return (
        <MatchPairs
          exercise={exercise}
          mode={mode}
          onAnswer={onAnswer}
        />
      )

    case 'order-steps':
      return (
        <OrderSteps
          exercise={exercise}
          mode={mode}
          onAnswer={onAnswer}
        />
      )

    case 'prompt-checklist':
      return (
        <PromptChecklist
          exercise={exercise}
          mode={mode}
          onAnswer={onAnswer}
        />
      )

    default:
      return (
        <div className="exercise">
          <p>Unknown exercise type: {exercise.type}</p>
        </div>
      )
  }
}

export default ExerciseRenderer