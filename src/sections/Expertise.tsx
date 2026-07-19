import { motion, type Variants } from 'motion/react'

import { ExpertiseIcon } from '../components/Icons'
import { expertiseItems } from '../data/portfolio'
import { easeOut } from '../lib/motion'

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 44 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: easeOut },
  },
}

export function Expertise() {
  return (
    <section className="expertise" id="expertise" aria-labelledby="expertise-title">
      <motion.h2
        id="expertise-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.72, ease: easeOut }}
      >
        I turn complex markets into clear paths to growth.
      </motion.h2>

      <motion.div
        className="expertise__grid"
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {expertiseItems.map((item) => (
          <motion.article
            className={`expertise-card expertise-card--${item.icon}`}
            key={item.title}
            variants={cardVariants}
          >
            <div className="expertise-card__wash" aria-hidden="true" />
            <div className="expertise-card__content">
              <div className="expertise-card__icon"><ExpertiseIcon type={item.icon} /></div>
              <h3>{item.title}</h3>
              <div className="expertise-card__footer">
                <p>{item.description}</p>
                <span>{item.number} / Core expertise</span>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}
