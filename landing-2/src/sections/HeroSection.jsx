import { motion as Motion } from 'framer-motion'
import { Braces, Code2, Sparkles, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'
import Container from '../components/ui/Container'
import GlowButton from '../components/ui/GlowButton'
import { typingPhrases } from '../data/portfolioData'

export default function HeroSection() {
  const [displayText, setDisplayText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [typingForward, setTypingForward] = useState(true)

  useEffect(() => {
    const current = typingPhrases[phraseIndex]
    const speed = typingForward ? 70 : 38

    const timer = setTimeout(() => {
      if (typingForward) {
        const next = current.slice(0, displayText.length + 1)
        setDisplayText(next)
        if (next === current) {
          setTypingForward(false)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(current.slice(0, displayText.length - 1))
        } else {
          setTypingForward(true)
          setPhraseIndex((prev) => (prev + 1) % typingPhrases.length)
        }
      }
    }, displayText === current && !typingForward ? 1500 : speed)

    return () => clearTimeout(timer)
  }, [displayText, phraseIndex, typingForward])

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.16),transparent_35%),radial-gradient(circle_at_80%_25%,rgba(245,158,11,0.1),transparent_40%),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:auto,auto,100%_32px]" />
      <div className="pointer-events-none absolute -left-16 top-36 h-52 w-52 rounded-full bg-accent/25 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/20 blur-[140px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-52 w-96 -translate-x-1/2 rounded-full bg-white/8 blur-[140px]" />

      <Container className="relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-200">
              <Sparkles size={14} className="text-accent" />
              Code / Design / App Studio
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              I build websites and apps that turn visitors into clients.
            </h1>

            <p className="mt-5 h-10 text-xl font-medium text-accent sm:text-2xl">
              {displayText}
              <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-accent align-middle" />
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Freelance web and mobile developer building modern, high-impact digital
              products for businesses that care about quality, trust, and growth.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <GlowButton href="#projects">View My Work</GlowButton>
              <GlowButton href="#contact" kind="secondary">
                Contact Me
              </GlowButton>
            </div>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, scale: 0.94, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <Motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-4 shadow-[0_35px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              <div className="rounded-2xl border border-white/10 bg-[#0c0c0f] p-4">
                <div className="mb-3 flex items-center gap-2 border-b border-white/10 pb-3">
                  <span className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-500" />
                  <p className="ml-2 text-xs text-slate-400">client-dashboard.app</p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm text-slate-200">
                      <Code2 size={16} className="text-accent" />
                      Active Product Sprint
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-full rounded bg-white/10" />
                      <div className="h-2 w-4/5 rounded bg-accent/60" />
                      <div className="h-2 w-2/3 rounded bg-white/20" />
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm text-slate-200">
                      <Zap size={16} className="text-accent" />
                      Conversion Uplift
                    </div>
                    <p className="text-2xl font-semibold text-white">+38%</p>
                    <p className="text-xs text-slate-400">avg client lead improvement</p>
                  </div>

                  <div className="col-span-full rounded-xl border border-accent/40 bg-accent/10 p-4">
                    <div className="mb-2 flex items-center gap-2 text-sm text-white">
                      <Braces size={16} className="text-accent" />
                      Build Snapshot
                    </div>
                    <div className="grid gap-2 text-xs text-slate-300 sm:grid-cols-3">
                      <p>Frontend polish</p>
                      <p>Motion systems</p>
                      <p>Mobile-ready QA</p>
                    </div>
                  </div>
                </div>
              </div>
            </Motion.div>
          </Motion.div>
        </div>
      </Container>
    </section>
  )
}
