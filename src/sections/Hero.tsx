import { motion, type Variants } from 'motion/react'

import { BrandMark } from '../components/Icons'
import { links } from '../config/links'
import { easeOut } from '../lib/motion'

const contentVariants: Variants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.58, staggerChildren: 0.13 },
  },
}

const contentItemVariants: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: easeOut },
  },
}

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <motion.img
        className="hero__portrait"
        src="/sonia-hero-v3.png"
        alt="Sonia Azeta in a navy pinstripe suit"
        width="1664"
        height="939"
        fetchPriority="high"
        initial={{ opacity: 0, clipPath: 'inset(0 0 18% 0)' }}
        animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 1.15, delay: 0.12, ease: easeOut }}
      />

      <motion.header
        className="site-header"
        initial={{ opacity: 0, filter: 'blur(8px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.72, delay: 0.08, ease: easeOut }}
      >
        <a className="brand-mark" href="#top" aria-label="Sonia Azeta, home">
          <BrandMark />
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#expertise">Expertise</a>
          <a href="#perspective">Perspective</a>
          <a href={links.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={links.appointment} target="_blank" rel="noreferrer">Book a call</a>
        </nav>
      </motion.header>

      <motion.a
        className="hero__signal"
        href={links.appointment}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, filter: 'blur(6px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.65, delay: 0.38, ease: easeOut }}
      >
        <span>Building trust across global markets</span>
        <span className="hero__status-indicator" aria-hidden="true" />
      </motion.a>

      <motion.div
        className="hero__content"
        variants={contentVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="hero__name" variants={contentItemVariants}>Sonia Azeta</motion.p>
        <motion.h1 id="hero-title" variants={contentItemVariants}>Markets move on trust.</motion.h1>
        <motion.p className="hero__intro" variants={contentItemVariants}>
          GTM at the intersection of compliance, fintech, and global growth.
        </motion.p>
        <motion.div className="hero__disciplines" variants={contentItemVariants}>
          <span>Explore</span>
          <ul aria-label="Areas of expertise">
            <li>GTM</li>
            <li>Global compliance</li>
            <li>Fintech</li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  )
}
