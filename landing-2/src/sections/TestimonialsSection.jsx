import { motion as Motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { testimonials } from '../data/portfolioData'
import { fadeUp, stagger } from '../utils/animations'

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by founders and teams that value quality"
          description="A few words from clients who needed premium digital execution and dependable freelance partnership."
        />

        <Motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {testimonials.map((item) => (
            <Motion.article
              key={item.name}
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-white/5 p-7 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            >
              <Quote className="mb-4 text-accent" size={18} />
              <p className="text-base leading-relaxed text-slate-200">“{item.quote}”</p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-sm font-medium text-white">{item.name}</p>
                <p className="text-xs text-slate-400">{item.role}</p>
              </div>
            </Motion.article>
          ))}
        </Motion.div>
      </Container>
    </section>
  )
}
