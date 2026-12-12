import { lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'

const Discover = lazy(() => import('./pages/Discover'))
const VirtuePage = lazy(() => import('./pages/VirtuePage'))
const PhilosopherPage = lazy(() => import('./pages/PhilosopherPage'))
const ConceptPage = lazy(() => import('./pages/ConceptPage'))
const Learn = lazy(() => import('./pages/Learn'))
const CoursePage = lazy(() => import('./pages/CoursePage'))
const LessonPage = lazy(() => import('./pages/LessonPage'))
const MoodIndex = lazy(() => import('./pages/MoodIndex'))
const MoodPage = lazy(() => import('./pages/MoodPage'))
const Wisdom = lazy(() => import('./pages/Wisdom'))
const Experiences = lazy(() => import('./pages/Experiences'))
const tool = (name: 'ControlGame' | 'ThePause' | 'MementoMori' | 'NegativeVisualisation' | 'Scenarios' | 'StoicTestPage' | 'Debates' | 'ViewFromAbove' | 'Premeditatio') =>
  lazy(() => import('./pages/ExperienceTools').then((m) => ({ default: m[name] })))
const ControlGame = tool('ControlGame')
const ThePause = tool('ThePause')
const MementoMori = tool('MementoMori')
const NegativeVisualisation = tool('NegativeVisualisation')
const Scenarios = tool('Scenarios')
const StoicTestPage = tool('StoicTestPage')
const Debates = tool('Debates')
const ViewFromAbove = tool('ViewFromAbove')
const Premeditatio = tool('Premeditatio')
const Journal = lazy(() => import('./pages/Journal'))
const Library = lazy(() => import('./pages/Library'))
const ArticlePage = lazy(() => import('./pages/ArticlePage'))
const Journey = lazy(() => import('./pages/Journey'))
const Settings = lazy(() => import('./pages/Settings'))
const SearchPage = lazy(() => import('./pages/SearchPage'))
const Privacy = lazy(() => import('./pages/Privacy'))
const NotFound = lazy(() => import('./pages/NotFound'))

const titles: Record<string, string> = {
  '/': 'EQUANIMITY — A quieter mind. A stronger self.',
  '/discover': 'Discover Stoicism — EQUANIMITY',
  '/learn': 'Learn — EQUANIMITY',
  '/mood': 'My Mood — EQUANIMITY',
  '/wisdom': 'Daily Wisdom — EQUANIMITY',
  '/experiences': 'Experiences — EQUANIMITY',
  '/experiences/control': 'The Dichotomy of Control — EQUANIMITY',
  '/experiences/the-pause': 'The Pause — EQUANIMITY',
  '/experiences/memento-mori': 'Memento Mori — EQUANIMITY',
  '/experiences/negative-visualisation': 'Negative Visualisation — EQUANIMITY',
  '/experiences/scenarios': 'What Would a Stoic Do? — EQUANIMITY',
  '/experiences/stoic-test': 'The Stoic Test — EQUANIMITY',
  '/experiences/debates': 'Stoic Debates — EQUANIMITY',
  '/experiences/view-from-above': 'The View From Above — EQUANIMITY',
  '/experiences/premeditatio': 'Premeditatio Malorum — EQUANIMITY',
  '/journal': 'The Quiet Page — EQUANIMITY',
  '/library': 'The Stoic Library — EQUANIMITY',
  '/journey': 'My Journey — EQUANIMITY',
  '/settings': 'Profile & Settings — EQUANIMITY',
  '/search': 'Search — EQUANIMITY',
  '/privacy': 'Privacy — EQUANIMITY',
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
          <Route path="discover/concepts/:slug" element={<ConceptPage />} />
          <Route path="learn" element={<Learn />} />
          <Route path="learn/:course" element={<CoursePage />} />
          <Route path="learn/:course/:lesson" element={<LessonPage />} />
          <Route path="mood" element={<MoodIndex />} />
          <Route path="mood/:slug" element={<MoodPage />} />
          <Route path="wisdom" element={<Wisdom />} />
          <Route path="experiences" element={<Experiences />} />
          <Route path="experiences/control" element={<ControlGame />} />
          <Route path="experiences/the-pause" element={<ThePause />} />
          <Route path="experiences/memento-mori" element={<MementoMori />} />
          <Route path="experiences/negative-visualisation" element={<NegativeVisualisation />} />
          <Route path="experiences/scenarios" element={<Scenarios />} />
          <Route path="experiences/stoic-test" element={<StoicTestPage />} />
          <Route path="experiences/debates" element={<Debates />} />
          <Route path="experiences/view-from-above" element={<ViewFromAbove />} />
          <Route path="experiences/premeditatio" element={<Premeditatio />} />
          <Route path="journal" element={<Journal />} />
          <Route path="library" element={<Library />} />
          <Route path="library/:slug" element={<ArticlePage />} />
          <Route path="journey" element={<Journey />} />
          <Route path="settings" element={<Settings />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
