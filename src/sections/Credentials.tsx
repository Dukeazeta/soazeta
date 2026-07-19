import { motion } from 'motion/react'

import { credentials } from '../data/portfolio'
import { sectionGroupVariants, sectionItemVariants } from '../lib/motion'

export function Credentials() {
  return (
    <section className="credentials" aria-labelledby="credentials-title">
      <motion.div
        className="credentials__heading"
        variants={sectionGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.span variants={sectionItemVariants}>10</motion.span>
        <motion.div variants={sectionItemVariants}>
          <p className="section-index">Foundation / Continued practice</p>
          <h2 id="credentials-title">Built through learning and contribution.</h2>
        </motion.div>
      </motion.div>

      <motion.div
        className="credentials__list"
        variants={sectionGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {credentials.map((item) => (
          <motion.article key={item.number} variants={sectionItemVariants}>
            <span>{item.number}</span>
            <p>{item.label}</p>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}
