import { motion } from 'motion/react'

import { ArrowIcon } from '../components/Icons'
import { links } from '../config/links'
import { easeOut } from '../lib/motion'

export function Perspective() {
  return (
    <section className="perspective" id="perspective" aria-labelledby="perspective-title">
      <motion.p
        className="section-index"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.5 }}
      >
        Perspective / Point of view
      </motion.p>
      <motion.h2
        id="perspective-title"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.76, ease: easeOut }}
      >
        Compliance is not friction.
        <span>It is infrastructure.</span>
      </motion.h2>

      <div className="perspective__lower">
        <motion.div
          className="trust-orbit"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.82, rotate: -8 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <span>Trust</span>
          <i />
        </motion.div>
        <motion.div
          className="perspective__copy"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.68, delay: 0.1, ease: easeOut }}
        >
          <p>
            The strongest growth strategies do not work around compliance. They
            use it to create confidence, shorten uncertainty, and make expansion
            sustainable.
          </p>
          <a href={links.linkedIn} target="_blank" rel="noreferrer" className="text-link">
            Read Sonia&apos;s perspective <ArrowIcon />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
