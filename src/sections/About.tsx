import { motion } from 'motion/react'

import { easeOut, sectionGroupVariants, sectionItemVariants } from '../lib/motion'

const chapters = [
  {
    label: 'The method',
    title: 'Clarity before complexity.',
    paragraphs: [
      'Sonia works where highly technical products meet real commercial decisions. Her approach begins by making the value legible—to the buyer, the partner, and the market.',
      'That means listening carefully, finding the essential story, and building a path from first conversation to lasting confidence.',
    ],
  },
  {
    label: 'The aim',
    title: 'Growth that can travel.',
    paragraphs: [
      'Global expansion asks more than a strong pitch. It asks for trust across different expectations, regulations, and relationships.',
      'Sonia brings these realities together so companies can grow with more confidence and customers can move with less uncertainty.',
    ],
  },
] as const

export function About() {
  return (
    <section className="about" aria-labelledby="about-title">
      <motion.div
        className="about__heading"
        variants={sectionGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.p className="section-index" variants={sectionItemVariants}>
          About / The approach
        </motion.p>
        <motion.h2 id="about-title" variants={sectionItemVariants}>
          Commercial instinct. Global perspective.
        </motion.h2>
      </motion.div>

      <div className="about__chapters">
        {chapters.map((chapter) => (
          <motion.article
            key={chapter.label}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.68, ease: easeOut }}
          >
            <p className="about__chapter-label">{chapter.label}</p>
            <h3>{chapter.title}</h3>
            <div>
              {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
