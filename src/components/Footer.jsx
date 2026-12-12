import { GitHub, Logo } from './icons.jsx'
import './Footer.css'

const links = [
  { label: 'Explore apps', href: '/explore' },
  { label: 'Then & Now', href: '/then-and-now' },
  { label: 'Influencers', href: '/influencers' },
  { label: 'Top 25', href: '/top-25' },
]

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__top">
        <div className="foot__brand">
          <a className="foot__logo" href="/">
            <Logo className="foot__logo-mark" />
            <span>Fluxora</span>
          </a>
          <p className="foot__tag">
            Explore the technology shaping <em>tomorrow</em>.
          </p>
        </div>

        <nav className="foot__cols" aria-label="Footer">
          <div className="foot__col">
            <h3>Discover</h3>
            <ul>{links.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
          </div>
        </nav>
      </div>

      <div className="foot__bottom">
        <span>© {new Date().getFullYear()} Fluxora. All rights reserved.</span>
        <div className="foot__social">
          <a href="https://github.com/ameer-maro/FLUXORA" target="_blank" rel="noreferrer" aria-label="Fluxora on GitHub">
            <GitHub />
          </a>
          <a href="#main" aria-label="Back to top">↑ Top</a>
        </div>
      </div>
    </footer>
  )
}
