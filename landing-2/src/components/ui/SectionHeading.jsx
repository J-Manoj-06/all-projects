import { motion as Motion } from 'framer-motion'
import { fadeUp } from '../../utils/animations'

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <Motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent/90">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
        {description}
      </p>
    </Motion.div>
  )
}
