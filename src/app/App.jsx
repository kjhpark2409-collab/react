import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Footer from '../features/home/components/Footer'
import Header from '../features/home/components/Header'
import BrandPage from '../pages/BrandPage'
import ConsultPage from '../pages/ConsultPage'
import FranchisePage from '../pages/FranchisePage'
import HomePage from '../pages/HomePage'
import MenuPage from '../pages/MenuPage'
import NotFoundPage from '../pages/NotFoundPage'
import './App.css'

function AppLayout() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  return (
    <div
      className={`site-shell${location.pathname === '/' ? ' home-route' : ''}`}
    >
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="top"
          key={location.pathname}
          initial={reduceMotion ? false : { opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, x: -28 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/brand" element={<BrandPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/franchise" element={<FranchisePage />} />
            <Route path="/consult" element={<ConsultPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}

function App() {
  const routerBasename =
    import.meta.env.BASE_URL === '/'
      ? '/'
      : import.meta.env.BASE_URL.replace(/\/$/, '')

  return (
    <BrowserRouter basename={routerBasename}>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
