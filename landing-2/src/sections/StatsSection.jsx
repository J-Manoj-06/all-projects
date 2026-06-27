import { motion as Motion } from 'framer-motion'
import Container from '../components/ui/Container'
import Counter from '../components/ui/Counter'
import { stats } from '../data/portfolioData'
import { fadeUp, stagger } from '../utils/animations'

export default function StatsSection() {
  return (
    <section id="stats" className="py-24 sm:py-28">
      <Container>
        <Motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((item) => (
            <Motion.div key={item.label} variants={fadeUp}>
              <Counter value={item.value} suffix={item.suffix} label={item.label} />
            </Motion.div>
          ))}
        </Motion.div>
      </Container>
    </section>
  )
}
