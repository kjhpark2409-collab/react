import { motion, useReducedMotion } from 'motion/react'

function MenuCard({ item }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className="menu-card"
      initial={reduceMotion ? false : { opacity: 0, y: 38 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={reduceMotion ? undefined : { y: -8, rotate: 0.5 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="menu-image-wrap">
        <img src={item.image} alt={item.name} />
        <span>BEST</span>
      </div>
      <div className="menu-card-copy">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <strong>{item.price}</strong>
      </div>
    </motion.article>
  )
}

export default MenuCard
