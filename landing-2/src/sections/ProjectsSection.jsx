import { motion as Motion } from 'framer-motion'
import { ArrowUpRight, Monitor, Smartphone, Sparkles } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { projects } from '../data/portfolioData'
import { fadeUp, stagger } from '../utils/animations'

const previewIcons = [Monitor, Smartphone, Sparkles, Monitor]

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Featured Work"
          title="Case-study style projects with measurable outcomes"
          description="A curated selection of product builds across web and mobile, designed to show strategy, craft, and impact."
        />

        <Motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-7 lg:grid-cols-2"
        >
          {projects.map((project, index) => {
            const Icon = previewIcons[index % previewIcons.length]
            return (
              <Motion.article
                key={project.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.45)]"
              >
                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <div className="mb-4 flex items-center gap-2 text-xs text-slate-400">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                    <p className="ml-2">preview.case</p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-5">
                    <div className="mb-5 flex items-center justify-between">
                      <Icon className="text-accent" size={20} />
                      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300">
                        Featured
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-full rounded bg-white/10" />
                      <div className="h-2 w-4/5 rounded bg-accent/70" />
                      <div className="h-2 w-3/5 rounded bg-white/15" />
                    </div>
                  </div>
                </div>

                <h3 className="mt-5 text-2xl font-medium text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm font-medium text-accent">{project.outcome}</p>

                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white transition group-hover:text-accent"
                >
                  {project.cta}
                  <ArrowUpRight size={16} />
                </a>
              </Motion.article>
            )
          })}
        </Motion.div>
      </Container>
    </section>
  )
}
