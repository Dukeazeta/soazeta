import type { Variants } from 'motion/react'

export const easeOut = [0.22, 1, 0.36, 1] as const

export const sectionGroupVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

export const sectionItemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: easeOut },
  },
}
