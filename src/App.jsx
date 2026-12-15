import { lazy, Suspense, useLayoutEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navigation from './components/Navigation.jsx'
import { lenisRef } from './lib/lenis.js'

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const DayPage = lazy(() => import('./pages/DayPage.jsx'))

function PageLoader() {
  return (
    <div
      style={{
        height: '100svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#080808',
        color: 'rgba(248,248,248,0.3)',
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: '12px',
        letterSpacing: '0.15em',
      }}
    >
      LOADING
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navigation />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/day/:slug" element={<DayPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
