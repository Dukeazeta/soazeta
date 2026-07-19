import { motion } from 'motion/react'

import { ArrowIcon } from '../components/Icons'
import { links } from '../config/links'
import { easeOut } from '../lib/motion'

export function Contact() {
  return (
    <section className="contact" aria-labelledby="contact-title">
      <motion.article
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: easeOut }}
      >
        <span>20</span>
        <div>
          <p className="section-index">Stay connected</p>
          <h2>Follow the perspective.</h2>
          <p>
            Ideas on compliance, fintech, go-to-market strategy, and what it
            takes to build trust across borders.
          </p>
          <a href={links.linkedIn} target="_blank" rel="noreferrer" className="text-link">
            LinkedIn <ArrowIcon />
          </a>
        </div>
      </motion.article>

      <motion.article
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, delay: 0.1, ease: easeOut }}
      >
        <span>30</span>
        <div>
          <p className="section-index">Start a conversation</p>
          <h2 id="contact-title">Let&apos;s talk.</h2>
          <p>
            Exploring a market, building a partnership, or turning a complex
            proposition into a clearer growth story?
          </p>
          <a href={links.appointment} target="_blank" rel="noreferrer" className="text-link">
            Book a call <ArrowIcon />
          </a>
        </div>
      </motion.article>
    </section>
  )
}
