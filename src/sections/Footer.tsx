import { motion } from 'motion/react'

import { BrandMark, UpArrowIcon } from '../components/Icons'
import { links } from '../config/links'
import { easeOut } from '../lib/motion'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <p>Sonia Azeta</p>
        <nav aria-label="Footer navigation">
          <a href="#expertise">Expertise</a>
          <a href="#perspective">Perspective</a>
          <a href={links.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={links.appointment} target="_blank" rel="noreferrer">Book a call</a>
        </nav>
      </div>
      <motion.p
        className="site-footer__statement"
        initial={{ opacity: 0, y: 38 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.75, ease: easeOut }}
      >
        Markets move on trust.
      </motion.p>
      <div className="site-footer__bottom">
        <BrandMark />
        <span>GTM · Compliance · Fintech</span>
        <span>Based in Nigeria · Working globally</span>
        <a className="back-to-top" href="#top">Back to top <UpArrowIcon /></a>
      </div>
    </footer>
  )
}
