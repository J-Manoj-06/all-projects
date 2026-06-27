import Container from '../ui/Container'
import { socialLinks } from '../../data/portfolioData'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
          <p>Designed for ambitious brands that need premium digital experiences.</p>
          <div className="flex items-center gap-5">
            {socialLinks.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-accent">
                {item.label}
              </a>
            ))}
          </div>
          <p>© {new Date().getFullYear()} DevStudio</p>
        </div>
      </Container>
    </footer>
  )
}
