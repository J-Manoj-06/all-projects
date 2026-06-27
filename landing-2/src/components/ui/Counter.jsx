import { animate, motion as Motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'

export default function Counter({ value, suffix = '', label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    if (!inView) {
      return
    }

    const controls = animate(count, value, {
      duration: 1.5,
      ease: 'easeOut',
    })

    return controls.stop
  }, [count, inView, value])

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
    >
      <div className="text-3xl font-semibold text-white sm:text-4xl">
        <Motion.span>{rounded}</Motion.span>
        {suffix}
      </div>
      <p className="mt-2 text-sm text-slate-300">{label}</p>
    </div>
  )
}
