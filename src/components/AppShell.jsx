import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import './PlatformHome.css'

function AppShell() {
  const navigate = useNavigate()

  return (
    <div className="app-shell">
      <nav className="app-shell-nav">
        <span className="app-shell-brand">Prompt Academy AI</span>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/articles">Articles</NavLink>
        <NavLink to="/journey">Journey</NavLink>
        <NavLink to="/ai">AI Assistant</NavLink>
      </nav>
      <Outlet />
      <button
        type="button"
        className="ai-fab"
        onClick={() => navigate('/ai')}
        title="Open AI Assistant"
      >
        AI
      </button>
    </div>
  )
}

export default AppShell
