import React, { useState } from 'react'
import { Link } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { os, testimonials } from '../data/products'
import * as styles from './os.module.css'

export default function OSPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleWaitlist(e) {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <Layout>
      {/* ─── Pre-launch Banner ─── */}
      <div className={styles.launchBanner}>
        <span className="tag">Phase 3 — Coming Month 7–12</span>
        <span>Now in pre-launch. Join the waitlist for early-bird pricing.</span>
      </div>

      {/* ─── Hero ─── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <span className="section-label">Flagship Product — Layer 6</span>
              <div className={styles.osLabel}>{os.emoji} Creative OS</div>
              <h1 className={styles.heroTitle}>{os.subtitle}</h1>
              <p className={styles.heroDesc}>{os.tagline}</p>

              <div className={styles.priceComparison}>
                <div className={styles.priceBlock}>
                  <span className={styles.priceLabel}>Launch Price</span>
                  <span className={styles.launchPrice}>${os.launchPrice}</span>
                  <span className={styles.priceSave}>
                    Save ${os.price - os.launchPrice} (waitlist only)
                  </span>
                </div>
                <div className={styles.priceBlock}>
                  <span className={styles.priceLabel}>Standard Price</span>
                  <span className={styles.standardPrice}>${os.price}</span>
                  <span className={styles.priceNote}>After launch window</span>
                </div>
              </div>

              {submitted ? (
                <div className={styles.waitlistSuccess}>
                  <span className={styles.successIcon}>✓</span>
                  <div>
                    <h3>You're on the list.</h3>
                    <p>
                      We'll email you at <strong>{email}</strong> when the OS
                      launches with your early-bird pricing link.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleWaitlist} className={styles.waitlistForm}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className={styles.waitlistInput}
                    aria-label="Email address"
                  />
                  <button type="submit" className="btn btn-accent btn-lg">
                    Join Waitlist — Get Early-Bird Price →
                  </button>
                  <p className={styles.waitlistNote}>
                    {os.guarantee} · No payment required to join.
                  </p>
                </form>
              )}
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.osMockup}>
                <div className={styles.mockupHeader}>
                  <div className={styles.mockupDots}>
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className={styles.mockupTitle}>Creative OS</span>
                </div>
                <div className={styles.mockupSidebar}>
                  {os.modules.map((m) => (
                    <div key={m.name} className={styles.mockupSidebarItem}>
                      <span>{m.icon}</span>
                      <span>{m.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Modules ─── */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionIntro}>
            <span className="section-label">7 Core Modules</span>
            <h2>Everything your creative business needs, in one workspace</h2>
            <p>
              Creative OS is built in Notion and covers every dimension of
              running a creative business — from daily planning to client
              management to content strategy.
            </p>
          </div>

          <div className={styles.modulesGrid}>
            {os.modules.map((module, index) => (
              <div
                key={module.name}
                className={`${styles.moduleCard} ${
                  index === 0 ? styles.moduleCardFeatured : ''
                }`}
              >
                <span className={styles.moduleIcon}>{module.icon}</span>
                <h3 className={styles.moduleName}>{module.name}</h3>
                <p className={styles.moduleDesc}>{module.description}</p>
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
                One purchase. Complete infrastructure.
              </h2>
              <ul className={styles.includesList}>
                {os.includes.map((item) => (
                  <li key={item} className={styles.includesItem}>
                    <span className={styles.includesCheck}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.includesQuote}>
              <blockquote>
                <p className={styles.quoteText}>
                  "{testimonials[4].quote}"
                </p>
                <footer>
                  <strong>{testimonials[4].name}</strong>
                  <br />
                  {testimonials[4].role} · {testimonials[4].location}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Launch Timeline ─── */}
      <section className="section">
        <div className="container">
          <span className="section-label">Launch Timeline</span>
          <h2 style={{ marginTop: 'var(--s-3)', marginBottom: 'var(--s-8)' }}>
            How we're launching Creative OS
          </h2>
          <div className={styles.timeline}>
            {[
              {
                phase: 'Now',
                title: 'Pre-launch waitlist open',
                description:
                  'Join the waitlist to lock in early-bird pricing. We\'re sharing behind-the-scenes of building the OS in the newsletter.',
                status: 'current',
              },
              {
                phase: 'Month 9',
                title: 'Beta complete & tested',
                description:
                  'The full OS is built and validated with a small group of beta testers from the newsletter audience.',
                status: 'upcoming',
              },
              {
                phase: 'Month 10',
                title: 'Early-bird emails sent',
                description:
                  'Waitlist members receive their exclusive early-bird pricing link — 40% off the standard price.',
                status: 'upcoming',
              },
              {
                phase: 'Month 11',
                title: 'Public launch',
                description:
                  'Creative OS goes live for everyone. 5-day launch event with a limited-time launch price.',
                status: 'upcoming',
              },
              {
                phase: 'Month 12+',
                title: 'Evergreen + updates',
                description:
                  'Standard pricing, ongoing module updates, and a growing Creative OS community.',
                status: 'upcoming',
              },
            ].map((step) => (
              <div
                key={step.phase}
                className={`${styles.timelineStep} ${
                  step.status === 'current' ? styles.timelineStepCurrent : ''
                }`}
              >
                <div className={styles.timelineDot} />
                <div className={styles.timelineContent}>
                  <span className={styles.timelinePhase}>{step.phase}</span>
                  <h3 className={styles.timelineTitle}>{step.title}</h3>
                  <p className={styles.timelineDesc}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why not a subscription ─── */}
      <section className="section-sm">
        <div className="container-narrow">
          <div className={styles.pricingNote}>
            <h3>One-time purchase. No subscription.</h3>
            <p>
              Creative OS is a one-time payment of ${os.price} (${os.launchPrice} for
              waitlist members). You own it forever. All future module updates and
              improvements are included. We chose one-time pricing because we
              believe you shouldn't pay a recurring fee for something you already
              own.
            </p>
            <p>
              {os.guarantee}
            </p>
          </div>
        </div>
      </section>

      {/* ─── Final Waitlist CTA ─── */}
      {!submitted && (
        <section className={styles.finalCta}>
          <div className="container">
            <div className={styles.finalCtaInner}>
              <h2>Don't pay full price.</h2>
              <p>
                Join the waitlist now and get Creative OS for ${os.launchPrice} when it
                launches — ${os.price - os.launchPrice} off the standard price. Only available
                to waitlist members during the launch window.
              </p>
              <form onSubmit={handleWaitlist} className={styles.finalForm}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className={styles.waitlistInput}
                  aria-label="Email address"
                />
                <button type="submit" className="btn btn-accent btn-lg">
                  Join Waitlist →
                </button>
              </form>
              <p className={styles.waitlistNote}>{os.guarantee}</p>
            </div>
          </div>
        </section>
      )}
    </Layout>
  )
}

export function Head() {
  return (
    <Seo
      title="Creative OS — Flagship Product"
      description="The complete Notion operating system for creative professionals. 7 modules, all Studio Stack templates included, one-time purchase. Join the waitlist."
    />
  )
}
