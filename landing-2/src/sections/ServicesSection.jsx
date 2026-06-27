import { motion as Motion } from 'framer-motion'
import { Globe, Layers3, LayoutTemplate, ShoppingBag, Smartphone, WandSparkles } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { services } from '../data/portfolioData'
import { fadeUp, stagger } from '../utils/animations'

const icons = [Globe, Smartphone, LayoutTemplate, ShoppingBag, Layers3, WandSparkles]

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Premium solutions built for modern businesses"
          description="Each engagement is tailored to your growth stage and goals, combining design precision with clean development."
        />

        <Motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        >
          {services.map((service, index) => {
            const Icon = icons[index % icons.length]
            return (
              <Motion.article
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.36)] transition-colors hover:border-accent/40 hover:shadow-[0_18px_70px_rgba(245,158,11,0.15)]"
              >
                <div className="mb-4 inline-flex rounded-xl border border-accent/40 bg-accent/15 p-2.5 text-accent">
                  <Icon size={18} />
                </div>
                <h3 className="text-xl font-medium text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.description}</p>
              </Motion.article>
            )
          })}
        </Motion.div>
      </Container>
    </section>
  )
}
