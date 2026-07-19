import { motion } from 'motion/react'

import { ArrowIcon } from '../components/Icons'
import { links } from '../config/links'
import { impactItems } from '../data/portfolio'
import { easeOut, sectionGroupVariants, sectionItemVariants } from '../lib/motion'

export function Impact() {
  return (
    <>
      <section className="impact-intro" aria-labelledby="impact-intro-title">
        <motion.p
          className="section-index"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.5 }}
        >
          Overview / Selected impact
        </motion.p>
        <motion.h2
          id="impact-intro-title"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.72, ease: easeOut }}
        >
          Complex products move when people understand{' '}
          <span>why they can trust them.</span>
        </motion.h2>
        <motion.a
          href={links.linkedIn}
          target="_blank"
          rel="noreferrer"
          className="text-link"
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.52, delay: 0.14, ease: easeOut }}
        >
          Follow the thinking <ArrowIcon />
        </motion.a>
      </section>

      <section className="impact-field" aria-labelledby="impact-title">
        <motion.div
          className="impact-field__heading"
          variants={sectionGroupVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.55 }}
        >
          <motion.p className="section-index" variants={sectionItemVariants}>
            At work / Current focus
          </motion.p>
          <motion.h2 id="impact-title" variants={sectionItemVariants}>
            Trust translated into momentum.
          </motion.h2>
        </motion.div>

        <div className="impact-list">
          {impactItems.map((item) => (
            <motion.article
              className="impact-row"
              key={item.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 0.62, ease: easeOut }}
            >
              <span className="impact-row__number">{item.number}</span>
              <p className="impact-row__label">{item.label}</p>
              <h3>{item.title}</h3>
              <p className="impact-row__description">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  )
}
