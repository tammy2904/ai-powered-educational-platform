import { Link } from 'react-router-dom'
import '../App.css'
import './PlatformHome.css'

function HomePage() {
  return (
    <div className="platform-home">
      <header className="hero">
        <p className="badge">Prompt Academy + Knowledge Journey</p>
        <h1>Умная обучающая платформа</h1>
        <p className="subtitle">
          Статьи, интерактивные упражнения, Knowledge Journey и AI-помощник с
          поиском по контенту (RAG), персональным прогрессом и конкретными
          действиями — не просто чат.
        </p>
        <div className="heroActions">
          <Link to="/articles">
            <button type="button">Статьи</button>
          </Link>
          <Link to="/journey">
            <button type="button" className="secondary">
              Journey
            </button>
          </Link>
          <Link to="/ai">
            <button type="button" className="secondary">
              AI Assistant
            </button>
          </Link>
        </div>
      </header>

      <main className="content platform-grid">
        <section className="card">
          <h2>RAG-поиск</h2>
          <p>
            Спросите: «что я знаю о галлюцинациях?» — ответ строится из статей,
            упражнений и сохранённых journey с указанием источников.
          </p>
        </section>
        <section className="card">
          <h2>AI-действия</h2>
          <p>
            Анализ прогресса, рекомендации «что дальше», объяснение темы простыми
            словами, связка двух понятий, brief для нового journey.
          </p>
        </section>
        <section className="card">
          <h2>Персональный контекст</h2>
          <p>
            Ошибки в упражнениях, финальный тест и завершённые journey сохраняются
            локально и попадают в промпты (можно отключить или очистить).
          </p>
        </section>
      </main>
    </div>
  )
}

export default HomePage
