import { ArrowRight, GitHub, Logo } from './icons.jsx'
import './Footer.css'

const columns = [
  { title: 'Product', links: ['Features', 'How It Works', 'Pricing', 'Changelog'] },
  { title: 'Company', links: ['About', 'Blogs', 'Careers', 'Contact'] },
  { title: 'Resources', links: ['Docs', 'Support', 'Privacy', 'Terms'] },
]

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__top">
        <div className="foot__brand">
          <a className="foot__logo" href="#main">
            <Logo className="foot__logo-mark" />
            <span>Fluxora</span>
          </a>
          <p className="foot__tag">
            Technology crafted for all, not <em>machines</em>.
          </p>
          <form className="foot__form" onSubmit={(e) => e.preventDefault()}>
            <label className="foot__form-label" htmlFor="foot-email">Get product updates</label>
            <div className="foot__field">
              <input id="foot-email" type="email" placeholder="you@company.com" autoComplete="email" />
              <button type="submit" aria-label="Subscribe"><ArrowRight /></button>
            </div>
          </form>
        </div>

        <nav className="foot__cols" aria-label="Footer">
          {columns.map((col) => (
            <div key={col.title} className="foot__col">
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((label) => (
                  <li key={label}><a href="#main">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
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
