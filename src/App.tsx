import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import ApiKeyBanner from './components/ApiKeyBanner'
import Dashboard from './pages/Dashboard'
import EpisodeGenerator from './pages/EpisodeGenerator'
import ShortsStudio from './pages/ShortsStudio'

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/generate" element={<EpisodeGenerator />} />
        <Route path="/shorts" element={<ShortsStudio />} />
      </Routes>
      <ApiKeyBanner />
    </BrowserRouter>
  )
}
