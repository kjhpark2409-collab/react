import { motion, useReducedMotion } from 'motion/react'

function Benefit({ benefit }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className="benefit"
      initial={reduceMotion ? false : { opacity: 0, x: 32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      whileHover={reduceMotion ? undefined : { x: 8 }}
      transition={{ duration: 0.42 }}
    >
      <span>{benefit.number}</span>
      <div>
        <h3>{benefit.title}</h3>
        <p>{benefit.text}</p>
      </div>
    </motion.article>
  )
}

export default Benefit
