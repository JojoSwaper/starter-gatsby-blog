import React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import NewsletterSignup from '../components/NewsletterSignup'
import { workbook, testimonials } from '../data/products'
import * as styles from './workbook.module.css'

export default function WorkbookPage() {
  return (
    <Layout>
      {/* ─── Hero ─── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <span className="section-label">Phase 2 — Educational Product</span>
              <div className={styles.heroSubtitle}>{workbook.subtitle}</div>
              <h1 className={styles.heroTitle}>{workbook.name}</h1>
              <p className={styles.heroDesc}>{workbook.description}</p>

              <div className={styles.heroMeta}>
                <div className={styles.heroMetaItem}>
                  <span className={styles.heroMetaValue}>160</span>
                  <span className={styles.heroMetaLabel}>Pages</span>
                </div>
                <div className={styles.heroMetaItem}>
                  <span className={styles.heroMetaValue}>21</span>
                  <span className={styles.heroMetaLabel}>Days</span>
                </div>
                <div className={styles.heroMetaItem}>
                  <span className={styles.heroMetaValue}>3</span>
                  <span className={styles.heroMetaLabel}>Phases</span>
                </div>
              </div>

              <div className={styles.heroCtas}>
                <div className={styles.priceRow}>
                  <span className={styles.price}>${workbook.price}</span>
                  <span className={styles.priceNote}>
                    Or get it free with the Complete Bundle
                  </span>
                </div>
                <button className="btn btn-accent btn-lg">
                  Buy the Workbook →
                </button>
                <Link to="/bundles" className="btn btn-outline">
                  See Bundles
                </Link>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.workbookMockup}>
                <div className={styles.mockupBook}>
                  <span className={styles.mockupEmoji}>{workbook.emoji}</span>
                  <div className={styles.mockupTitle}>{workbook.name}</div>
                  <div className={styles.mockupSubtitle}>{workbook.subtitle}</div>
                  <div className={styles.mockupDivider} />
                  <div className={styles.mockupStats}>
                    <span>160 pages</span>
                    <span>·</span>
                    <span>21 days</span>
                    <span>·</span>
                    <span>PDF + print</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What's Inside ─── */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionIntro}>
            <span className="section-label">Inside the Workbook</span>
            <h2>21 days. Three phases. Zero fluff.</h2>
            <p>
              Each day has a teaching section followed by an action section with
              exercises. No theory without practice.
            </p>
          </div>

          <div className={styles.weekGrid}>
            {workbook.weeks.map((week) => (
              <div key={week.week} className={styles.weekCard}>
                <div className={styles.weekHeader}>
                  <span className={styles.weekNumber}>Week {week.week}</span>
                  <h3 className={styles.weekTitle}>{week.title}</h3>
                </div>
                <ul className={styles.dayList}>
                  {week.days.map((day) => (
                    <li key={day} className={styles.dayItem}>
                      <span className={styles.dayDot} />
                      {day}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── What's Included ─── */}
      <section className={`section ${styles.includesSection}`}>
        <div className="container">
          <div className={styles.includesGrid}>
            <div>
              <span className="section-label">What's Included</span>
              <h2 style={{ marginTop: 'var(--s-3)', marginBottom: 'var(--s-6)' }}>
                Everything you need to build your business
              </h2>
              <ul className={styles.includesList}>
                {workbook.includes.map((item) => (
                  <li key={item} className={styles.includesItem}>
                    <span className={styles.includesCheck}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.buyCta}>
              <div className={styles.buyBox}>
                <span className={styles.buyEmoji}>{workbook.emoji}</span>
                <h3>{workbook.name}</h3>
                <p>{workbook.subtitle}</p>
                <div className={styles.buyPrice}>
                  <span className={styles.buyPriceValue}>${workbook.price}</span>
                  <span className={styles.buyPriceNote}>One-time payment</span>
                </div>
                <button className="btn btn-accent btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                  Buy Now →
                </button>
                <p className={styles.buyGuarantee}>
                  14-day money-back guarantee. No questions asked.
                </p>
                <div className={styles.buyOr}>
                  <span>Or</span>
                </div>
                <Link
                  to="/bundles"
                  className="btn btn-outline"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Get it free in the Complete Bundle
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonial ─── */}
      <section className="section-sm">
        <div className="container-narrow">
          <blockquote className={styles.featuredQuote}>
            <p className={styles.featuredQuoteText}>
              "{testimonials[3].quote}"
            </p>
            <footer>
              <strong>{testimonials[3].name}</strong> ·{' '}
              {testimonials[3].role} · {testimonials[3].location}
            </footer>
          </blockquote>
        </div>
      </section>

      {/* ─── Newsletter ─── */}
      <section className="section-sm">
        <div className="container">
          <NewsletterSignup />
        </div>
      </section>
    </Layout>
  )
}

export function Head() {
  return (
    <Seo
      title="Build Your Creative Business — 21-Day Workbook"
      description="A 160-page, action-first workbook for building your creative business from scratch. 21 days, three phases, zero fluff."
    />
  )
}
