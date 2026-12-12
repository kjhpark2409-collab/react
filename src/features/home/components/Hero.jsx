import { motion, useReducedMotion } from 'motion/react'

function Hero({ slide, onConsult }) {
  const reduceMotion = useReducedMotion()
  const enter = reduceMotion ? {} : { opacity: 0, y: 26 }

  return (
    <section className="hero-section">
      <motion.div
        className="hero-copy"
        initial={enter}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="eyebrow"
          initial={enter}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45 }}
        >
          {slide.eyebrow}
        </motion.p>
        <motion.h1
          initial={enter}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.55 }}
        >
          {slide.titleLines.map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
          <em>{slide.highlight}</em>
        </motion.h1>
        <motion.p
          className="hero-description"
          initial={enter}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.55 }}
        >
          {slide.description}
        </motion.p>
        <motion.button
          type="button"
          className="primary-button"
          onClick={onConsult}
          initial={enter}
          animate={{ opacity: 1, y: 0 }}
          whileHover={reduceMotion ? undefined : { scale: 1.06, rotate: -1 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          transition={{ delay: 0.32, duration: 0.45 }}
        >
          창업 상담 신청 <span>→</span>
        </motion.button>
      </motion.div>

      <motion.div
        className="hero-image-wrap"
        initial={reduceMotion ? false : { opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          className="hero-image"
          src={slide.image}
          alt={slide.alt}
          whileHover={reduceMotion ? undefined : { scale: 1.04 }}
          transition={{ duration: 0.45 }}
        />
        <motion.div
          className="hero-badge"
          initial={reduceMotion ? false : { opacity: 0, rotate: -8, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ delay: 0.35, type: 'spring', stiffness: 220 }}
        >
          <strong>{slide.badgeValue}</strong>
          <span>{slide.badgeLabel}</span>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
