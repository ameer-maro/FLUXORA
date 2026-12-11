import { useEffect, useState } from 'react'
import { Chevron, Close, GitHub, Logo, Menu, Star } from './icons.jsx'
import './Navbar.css'

const links = [
  { label: 'Features', hasMenu: true },
  { label: 'How It Works' },
  { label: 'About' },
  { label: 'Product' },
  { label: 'Blogs' },
]

const GITHUB_URL = 'https://github.com/ameer-maro/FLUXORA'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="nav">
      <a className="nav__brand" href="#main">
        <Logo className="nav__logo" />
        <span>Fluxora</span>
      </a>

      <nav className="nav__pill" aria-label="Primary">
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a href="#main">
                {link.label}
                {link.hasMenu && <Chevron className="nav__chev" />}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav__actions">
        <a
          className="nav__gh"
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Star Fluxora on GitHub"
        >
          <GitHub className="nav__gh-icon" />
          <span className="nav__gh-label">GitHub</span>
          <span className="nav__gh-star" aria-hidden="true">
            <Star />
            Star
          </span>
        </a>
        <a className="btn btn--light nav__cta" href="#main">Get Started</a>
        <button
          className="nav__burger"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="nav__sheet">
          <ul>
            {links.map((link) => (
              <li key={link.label}>
                <a href="#main" onClick={() => setOpen(false)}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
                GitHub
              </a>
            </li>
          </ul>
          <a className="btn btn--flame nav__sheet-cta" href="#main" onClick={() => setOpen(false)}>
            Get Started
          </a>
        </div>
      )}
    </header>
  )
}
