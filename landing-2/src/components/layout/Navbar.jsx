import { motion as Motion } from 'framer-motion'
import { Code2 } from 'lucide-react'
import Container from '../ui/Container'
import { navLinks } from '../../data/portfolioData'

export default function Navbar() {
  return (
    <Motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <Container className="pt-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-black/45 px-4 py-3 backdrop-blur-xl sm:px-6">
          <a href="#home" className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="rounded-lg border border-accent/60 bg-accent/20 p-1.5">
              <Code2 size={14} className="text-accent" />
            </span>
            DevStudio
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="rounded-lg border border-accent/60 bg-accent/20 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-accent/30"
          >
            Start Project
          </a>
        </div>
      </Container>
    </Motion.header>
  )
}
