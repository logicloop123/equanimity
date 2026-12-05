import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'
import Discover from './pages/Discover'
import VirtuePage from './pages/VirtuePage'
import PhilosopherPage from './pages/PhilosopherPage'
import Learn from './pages/Learn'
import MoodIndex from './pages/MoodIndex'
import MoodPage from './pages/MoodPage'
import Wisdom from './pages/Wisdom'
import Experiences from './pages/Experiences'
import Journal from './pages/Journal'
import Library from './pages/Library'
import Journey from './pages/Journey'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'

const titles: Record<string, string> = {
  '/': 'EQUANIMITY — A quieter mind. A stronger self.',
  '/discover': 'Discover Stoicism — EQUANIMITY',
  '/learn': 'Learn — EQUANIMITY',
  '/mood': 'My Mood — EQUANIMITY',
  '/wisdom': 'Daily Wisdom — EQUANIMITY',
  '/experiences': 'Experiences — EQUANIMITY',
  '/journal': 'The Quiet Page — EQUANIMITY',
  '/library': 'The Stoic Library — EQUANIMITY',
  '/journey': 'My Journey — EQUANIMITY',
  '/settings': 'Profile & Settings — EQUANIMITY',
}

function TitleManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    const root = '/' + (pathname.split('/')[1] ?? '')
    document.title = titles[pathname] ?? titles[root] ?? 'EQUANIMITY'
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <TitleManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="discover" element={<Discover />} />
          <Route path="discover/virtues/:slug" element={<VirtuePage />} />
          <Route path="discover/philosophers/:slug" element={<PhilosopherPage />} />
          <Route path="learn" element={<Learn />} />
          <Route path="mood" element={<MoodIndex />} />
          <Route path="mood/:slug" element={<MoodPage />} />
          <Route path="wisdom" element={<Wisdom />} />
          <Route path="experiences" element={<Experiences />} />
          <Route path="journal" element={<Journal />} />
          <Route path="library" element={<Library />} />
          <Route path="journey" element={<Journey />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
