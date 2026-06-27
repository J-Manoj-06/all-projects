import { motion as Motion } from 'framer-motion'

export default function GlowButton({
  href,
  children,
  kind = 'primary',
  className = '',
}) {
  const base =
    'group relative inline-flex items-center justify-center overflow-hidden rounded-xl border px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300'
  const primary =
    'border-accent/60 bg-accent/15 text-white shadow-[0_0_30px_rgba(245,158,11,0.25)] hover:border-accent hover:bg-accent/20'
  const secondary =
    'border-white/20 bg-white/5 text-slate-100 hover:border-accent/60 hover:bg-white/10'

  return (
    <Motion.a
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      href={href}
      className={`${base} ${kind === 'primary' ? primary : secondary} ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
      <span className="relative z-10">{children}</span>
    </Motion.a>
  )
}
