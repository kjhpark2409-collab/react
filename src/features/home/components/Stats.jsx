import { motion, useReducedMotion } from 'motion/react'
import { stats } from '../data/homeData'

function Stats() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="stats-section" aria-label="모먼트 커피 지표">
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.08 * stats.indexOf(stat), duration: 0.42 }}
        >
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </motion.div>
      ))}
    </section>
  )
}

export default Stats
