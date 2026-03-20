import React, { useState } from 'react'
import { Link } from 'gatsby'
import * as styles from './Header.module.css'

const navLinks = [
  { label: 'Templates', href: '/templates' },
  { label: 'Bundles', href: '/bundles' },
  { label: 'Workbook', href: '/workbook' },
  { label: 'The OS', href: '/os' },
  { label: 'Newsletter', href: '/newsletter' },
  { label: 'About', href: '/about' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo}>
          Studio Stack
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={styles.navLink}
              activeClassName={styles.navLinkActive}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/templates" className={`btn btn-primary ${styles.navCta}`}>
            Shop
          </Link>
        </nav>

        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`} />
        </button>
      </div>
    </header>
  )
}
