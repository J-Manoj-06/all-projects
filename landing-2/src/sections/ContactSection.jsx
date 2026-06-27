import { motion as Motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import Container from '../components/ui/Container'
import { contactItems, socialLinks } from '../data/portfolioData'
import { fadeUp } from '../utils/animations'

const icons = [Mail, Phone, MapPin]

export default function ContactSection() {
  return (
    <section id="contact" className="pb-24 pt-10 sm:pb-28">
      <Container>
        <Motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 shadow-[0_28px_90px_rgba(0,0,0,0.45)] sm:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Have an idea? Let’s build it into something clients remember.
              </h2>
              <p className="mt-4 max-w-xl text-slate-300">
                Tell me about your project goals, timeline, and vision. I will respond with a practical plan and next steps.
              </p>

              <div className="mt-8 space-y-4">
                {contactItems.map((item, index) => {
                  const Icon = icons[index % icons.length]
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3"
                    >
                      <Icon size={16} className="text-accent" />
                      <div>
                        <p className="text-xs text-slate-400">{item.label}</p>
                        <p className="text-sm text-white">{item.value}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 flex items-center gap-5 text-sm">
                {socialLinks.map((link) => (
                  <a key={link.label} href={link.href} className="text-slate-300 hover:text-accent">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <form className="rounded-2xl border border-white/10 bg-black/30 p-5 sm:p-6">
              <div className="grid gap-4">
                <label className="text-sm text-slate-300">
                  Name
                  <input
                    type="text"
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-accent/60"
                  />
                </label>

                <label className="text-sm text-slate-300">
                  Email
                  <input
                    type="email"
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-accent/60"
                  />
                </label>

                <label className="text-sm text-slate-300">
                  Project Type
                  <input
                    type="text"
                    placeholder="Website, Mobile App, Landing Page..."
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-accent/60"
                  />
                </label>

                <label className="text-sm text-slate-300">
                  Message
                  <textarea
                    rows={4}
                    placeholder="Tell me what you want to build..."
                    className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-accent/60"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-2 rounded-xl border border-accent/60 bg-accent/20 px-5 py-3 text-sm font-medium text-white shadow-[0_0_30px_rgba(245,158,11,0.3)] transition hover:bg-accent/30"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </Motion.div>
      </Container>
    </section>
  )
}
