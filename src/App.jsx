import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import ArticlesPage from './pages/ArticlesPage'
import JourneyPage from './pages/JourneyPage'
import AiHubPage from './pages/AiHubPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="articles" element={<ArticlesPage />} />
          <Route path="journey" element={<JourneyPage />} />
          <Route path="ai" element={<AiHubPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
