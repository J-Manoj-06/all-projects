import { motion as Motion } from 'framer-motion'
import { Compass, DraftingCompass, Rocket, Send } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { processSteps } from '../data/portfolioData'
import { fadeUp, stagger } from '../utils/animations'

const icons = [Compass, DraftingCompass, Rocket, Send]

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="A simple, reliable path from idea to launch"
          description="A collaborative workflow designed to move quickly while keeping quality and communication exceptionally high."
        />

        <Motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {processSteps.map((step, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <Motion.article
                key={step.title}
                variants={fadeUp}
                className="relative rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/45 bg-accent/15 text-sm font-semibold text-accent">
                  0{idx + 1}
                </span>
                <div className="mb-4 inline-flex rounded-lg border border-white/15 bg-white/5 p-2 text-slate-200">
                  <Icon size={16} />
                </div>
                <h3 className="text-lg font-medium text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{step.description}</p>
              </Motion.article>
            )
          })}
        </Motion.div>
      </Container>
    </section>
  )
}
