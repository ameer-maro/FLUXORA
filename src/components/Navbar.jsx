import { useEffect, useState } from 'react'
import { Close, GitHub, Logo, Menu, Star } from './icons.jsx'
import './Navbar.css'

const links = [
  { label: 'Explore', href: '/#explore' },
  { label: 'Then & Now', href: '/then-and-now' },
  { label: 'Influencers', href: '/influencers' },
  { label: 'Top 25', href: '/top-25' },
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
      <a className="nav__brand" href="/">
        <Logo className="nav__logo" />
        <span>Fluxora</span>
      </a>

      <nav className="nav__pill" aria-label="Primary">
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href}>
                {link.label}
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
        <a className="btn btn--light nav__cta" href="/#explore">Explore technology</a>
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
                <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
                GitHub
              </a>
            </li>
          </ul>
          <a className="btn btn--flame nav__sheet-cta" href="/#explore" onClick={() => setOpen(false)}>
            Explore technology
          </a>
        </div>
      )}
    </header>
  )
}
