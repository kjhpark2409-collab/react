import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { NavLink, useNavigate } from 'react-router-dom'
import Brand from '../../../components/common/Brand'
import { navigation } from '../data/homeData'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()

  const closeMenu = () => setMenuOpen(false)

  const handleConsult = () => {
    closeMenu()
    navigate('/consult')
  }

  return (
    <motion.header
      className="header"
      initial={reduceMotion ? false : { opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Brand />
      <button
        className="menu-button"
        type="button"
        aria-label="메뉴 열기"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <motion.nav
        className={menuOpen ? 'nav nav-open' : 'nav'}
        aria-label="주요 메뉴"
        animate={{ opacity: 1 }}
        initial={false}
      >
        {navigation.map((item) => (
          <NavLink
            to={item.to}
            key={item.to}
            onClick={closeMenu}
            end={item.to === '/'}
          >
            {item.label}
          </NavLink>
        ))}
        <button type="button" className="nav-cta" onClick={handleConsult}>
          창업 상담
        </button>
      </motion.nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-status"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            aria-hidden="true"
          >
            MENU OPEN
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header
