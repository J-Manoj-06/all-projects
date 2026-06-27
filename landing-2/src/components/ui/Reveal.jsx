import { motion as Motion } from 'framer-motion'

export default function Reveal({
  children,
  className = '',
  variants,
  amount = 0.2,
  delay = 0,
}) {
  return (
    <Motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={{ delay }}
    >
      {children}
    </Motion.div>
  )
}
