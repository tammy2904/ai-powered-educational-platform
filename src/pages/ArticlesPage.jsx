import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'
import ExerciseRenderer from '../ExerciseRenderer'
import FinalTest from '../FinalTest'
import {
  firstExercise,
  secondExercise,
  thirdExercise,
  fourthExercise,
  fifthExercise,
  sixthExercise,
  seventhExercise,
  eighthExercise,
  ninthExercise,
  tenthExercise,
  eleventhExercise,
  finalTestQuestions,
} from '../content/exercises'
import { recordExerciseAttempt, markArticleVisited } from '../context/userContext'

function handleInlineAnswer(exercise) {
  return (result) => {
    recordExerciseAttempt(exercise, {
      isCorrect: result.isCorrect,
      score: result.score ?? (result.isCorrect ? exercise.points || 1 : 0),
    })
  }
}

function ArticlesPage() {
  useEffect(() => {
    markArticleVisited('article-1')
    markArticleVisited('article-2')
    markArticleVisited('article-3')
  }, [])

  const scrollToArticle = () => {
    document.getElementById('articles-section')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  const scrollToTest = () => {
    document.getElementById('final-test')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <div className="app">
      <header className="hero">
        <p className="badge">Prompt Engineering Academy</p>
        <h1>Learn Prompt Engineering by Practice</h1>
        <p className="subtitle">
          Read short lessons, answer interactive questions, and train yourself
          to write better prompts for AI.
        </p>

        <div className="heroActions">
          <button type="button" onClick={scrollToArticle}>
            Start learning
          </button>
          <button type="button" className="secondary" onClick={scrollToTest}>
            Take final test
          </button>
          <Link to="/ai">
            <button type="button" className="secondary">
              Ask platform (RAG)
            </button>
          </Link>
        </div>
      </header>

      <main className="content">
        <section className="card">
          <h2>Articles</h2>
          <p>
            The portal contains learning articles about LLMs, hallucinations,
            tokens, prompt structure, and AI safety — indexed for AI search.
          </p>
        </section>
      </main>

      <div className="articlesWrapper" id="articles-section">
        <section className="article">
          <p className="badge dark">Article 1</p>
          <h2>Structure of an Effective Prompt</h2>
          <p>
            A prompt is not just a question. It is an instruction that helps AI
            understand what role it should take, what context it should use, what
            task it should complete, and what format the answer should have.
          </p>
          <p>
            Weak prompt: “Write about AI.” Strong prompt includes role, audience,
            examples, and answer format.
          </p>
          <ExerciseRenderer
            exercise={firstExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(firstExercise)}
          />
          <ExerciseRenderer
            exercise={secondExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(secondExercise)}
          />
          <ExerciseRenderer
            exercise={thirdExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(thirdExercise)}
          />
          <ExerciseRenderer
            exercise={fourthExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(fourthExercise)}
          />
          <ExerciseRenderer
            exercise={fifthExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(fifthExercise)}
          />
          <ExerciseRenderer
            exercise={sixthExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(sixthExercise)}
          />
        </section>

        <section className="article">
          <p className="badge dark">Article 2</p>
          <h2>Hallucinations: When AI Sounds Right but Is Wrong</h2>
          <p>
            AI models can generate fluent but false answers — hallucinations.
            Prompt engineering and critical checking reduce the risk.
          </p>
          <ExerciseRenderer
            exercise={seventhExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(seventhExercise)}
          />
          <ExerciseRenderer
            exercise={eighthExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(eighthExercise)}
          />
          <ExerciseRenderer
            exercise={ninthExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(ninthExercise)}
          />
        </section>

        <section className="article">
          <p className="badge dark">Article 3</p>
          <h2>Tokens, Context Limits, and AI Safety</h2>
          <p>
            Tokens, context limits, and safe workflows protect quality and privacy
            when working with AI.
          </p>
          <ExerciseRenderer
            exercise={tenthExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(tenthExercise)}
          />
          <ExerciseRenderer
            exercise={eleventhExercise}
            mode="inline"
            onAnswer={handleInlineAnswer(eleventhExercise)}
          />
        </section>
      </div>

      <FinalTest questions={finalTestQuestions} />
    </div>
  )
}

export default ArticlesPage
