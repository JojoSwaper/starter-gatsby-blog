import React from 'react'
import { Link } from 'gatsby'
import * as styles from './Footer.module.css'

const footerLinks = {
  Products: [
    { label: 'All Templates', href: '/templates' },
    { label: 'Template Bundles', href: '/bundles' },
    { label: 'Workbook', href: '/workbook' },
    { label: 'Creative OS', href: '/os' },
  ],
  Free: [
    { label: 'Free Cheat Sheet', href: '/free' },
    { label: 'Newsletter', href: '/newsletter' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Instagram', href: 'https://instagram.com/studiostack', external: true },
  ],
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              Studio Stack
            </Link>
            <p className={styles.tagline}>
              Templates, systems, and no-BS education for creative professionals.
            </p>
            <Link to="/newsletter" className="btn btn-outline">
              Join the Newsletter →
            </Link>
          </div>

          <div className={styles.links}>
            {Object.entries(footerLinks).map(([group, items]) => (
              <div key={group} className={styles.linkGroup}>
                <span className={styles.groupLabel}>{group}</span>
                <ul>
                  {items.map((item) => (
                    <li key={item.href}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.link}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link to={item.href} className={styles.link}>
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} Studio Stack. All rights reserved.
          </p>
          <p className={styles.inspired}>
            Model inspired by{' '}
            <a
              href="https://boringstudios.com.au"
              target="_blank"
              rel="noopener noreferrer"
            >
              Boring Studios
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
