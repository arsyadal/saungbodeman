import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#fasilitas', label: 'Fasilitas' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#reservasi', label: 'Reservasi' },
  { href: '#kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)

      const sections = navLinks.map(l => l.href.slice(1))
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${id}`)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setMobileOpen(false)
    setActive(href)
    const el = document.getElementById(href.slice(1))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-inner">
            <div className="navbar-logo">
              <div className="logo-icon">🌿</div>
              <div className="logo-text">
                <span className="logo-name">Saung Bodeman</span>
                <span className="logo-tagline">Karawang · Est. 2018</span>
              </div>
            </div>

            <ul className="navbar-links">
              {navLinks.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={active === l.href ? 'active' : ''}
                    onClick={(e) => { e.preventDefault(); handleNav(l.href) }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="navbar-cta">
              <a
                href="https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20reservasi%20di%20Saung%20Bodeman"
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent"
              >
                📞 Reservasi
              </a>
              <button
                className={`hamburger${mobileOpen ? ' open' : ''}`}
                onClick={() => setMobileOpen(v => !v)}
                aria-label="Toggle menu"
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`mobile-nav-overlay${mobileOpen ? ' open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />
      <nav className={`mobile-nav${mobileOpen ? ' open' : ''}`}>
        {navLinks.map(l => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => { e.preventDefault(); handleNav(l.href) }}
          >
            {l.label}
          </a>
        ))}
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noreferrer"
          style={{ color: '#25D366', fontWeight: 700, marginTop: '1rem' }}
        >
          💬 Chat WhatsApp
        </a>
      </nav>
    </>
  )
}
