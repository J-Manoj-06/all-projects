import { motion as Motion } from 'framer-motion'
import { UserRound } from 'lucide-react'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import { skills } from '../data/portfolioData'
import { fadeUp } from '../utils/animations'

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal variants={fadeUp}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              About
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Freelance web and app developer focused on business outcomes.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              I help brands and founders launch polished websites and mobile apps
              that build trust instantly. From strategy to production-ready delivery,
              every decision is made to support user clarity, performance, and growth.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal variants={fadeUp}>
            <Motion.div
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl"
            >
              <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/50 bg-accent/20">
                  <UserRound size={34} className="text-accent" />
                </div>
                <p className="text-center text-lg font-medium text-white">Independent Digital Partner</p>
                <p className="mt-3 text-center text-sm leading-relaxed text-slate-300">
                  Specialized in premium websites and mobile applications for startups,
                  consultants, and growing businesses.
                </p>
              </div>
            </Motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
