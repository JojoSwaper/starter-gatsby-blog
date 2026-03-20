import React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import ProductCard from '../components/ProductCard'
import NewsletterSignup from '../components/NewsletterSignup'
import { templates, testimonials, leadMagnet } from '../data/products'
import * as styles from './index.module.css'

const phase1Templates = templates.filter((t) => t.phase === 1)

const stats = [
  { value: '10,000+', label: 'Newsletter subscribers' },
  { value: '500+', label: 'Templates sold' },
  { value: '4.9★', label: 'Average rating' },
  { value: '$0', label: 'Cost to start' },
]

const valueProps = [
  {
    emoji: '📐',
    title: 'Professional Templates',
    body: 'Ready-to-use documents for every part of your client business. No starting from scratch, no re-inventing the wheel.',
  },
  {
    emoji: '⚙️',
    title: 'Proven Systems',
    body: 'Battle-tested workflows that cover the full client lifecycle — from first contact to final invoice and referral ask.',
  },
  {
    emoji: '🎯',
    title: 'Zero Fluff',
    body: 'No padding, no filler, no vague advice. Everything here is straight-to-the-point and immediately actionable.',
  },
]

const phases = [
  {
    phase: '01',
    title: 'Individual Templates',
    description:
      'Professional documents for every stage of the client journey. Starting at $25.',
    href: '/templates',
    cta: 'Browse Templates',
    status: 'live',
  },
  {
    phase: '02',
    title: 'Template Bundles',
    description:
      'Group templates by use case and save 30–40% over buying individually.',
    href: '/bundles',
    cta: 'See Bundles',
    status: 'live',
  },
  {
    phase: '02',
    title: 'Business Workbook',
    description:
      'A 21-day, action-first workbook for building your creative business from scratch.',
    href: '/workbook',
    cta: 'View Workbook',
    status: 'live',
  },
  {
    phase: '03',
    title: 'Creative OS',
    description:
      'The complete Notion operating system for running your entire creative business.',
    href: '/os',
    cta: 'Join Waitlist',
    status: 'coming-soon',
  },
]

export default function IndexPage() {
  return (
    <Layout>
      {/* ─── Hero ─── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className="tag tag-accent">For creative professionals</span>
            <h1 className={styles.heroHeadline}>
              The operating system
              <br />
              for your creative business.
            </h1>
            <p className={styles.heroSub}>
              Professional templates, proven systems, and no-BS education —
              everything you need to run a profitable creative business.
            </p>
            <div className={styles.heroCtas}>
              <Link to="/templates" className="btn btn-primary btn-lg">
                Shop Templates →
              </Link>
              <Link to="/free" className="btn btn-outline btn-lg">
                Get Free Resource
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats Bar ─── */}
      <section className={styles.statsBar}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Value Props ─── */}
      <section className="section">
        <div className="container">
          <div className={styles.vpHeader}>
            <span className="section-label">Why Studio Stack</span>
            <h2>Built for how creatives actually work</h2>
          </div>
          <div className="grid-3">
            {valueProps.map((vp) => (
              <div key={vp.title} className={styles.vpCard}>
                <span className={styles.vpEmoji}>{vp.emoji}</span>
                <h3 className={styles.vpTitle}>{vp.title}</h3>
                <p>{vp.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Phase 1: Featured Templates ─── */}
      <section className={`section ${styles.templatesSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className="section-label">Phase 1 — Templates</span>
              <h2>Start with the essentials</h2>
              <p>
                Three templates every creative freelancer needs. Professional,
                customisable, and delivered instantly.
              </p>
            </div>
            <Link to="/templates" className="btn btn-outline">
              View all templates →
            </Link>
          </div>
          <div className="grid-3">
            {phase1Templates.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Free Lead Magnet ─── */}
      <section className="section-sm">
        <div className="container">
          <div className={styles.leadMagnet}>
            <div className={styles.leadMagnetEmoji}>{leadMagnet.emoji}</div>
            <div className={styles.leadMagnetContent}>
              <span className="tag">Free Download</span>
              <h3>{leadMagnet.name}</h3>
              <p>{leadMagnet.tagline}</p>
            </div>
            <Link to="/free" className="btn btn-accent btn-lg">
              Get It Free →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Product Roadmap / All Phases ─── */}
      <section className="section">
        <div className="container">
          <div className={styles.vpHeader}>
            <span className="section-label">The full picture</span>
            <h2>Everything in the Studio Stack</h2>
            <p>
              A layered product ecosystem where every free resource leads to a
              paid product, and every paid product leads to the next.
            </p>
          </div>
          <div className="grid-2">
            {phases.map((p) => (
              <div key={p.title} className={styles.phaseCard}>
                <div className={styles.phaseTop}>
                  <span className={styles.phaseNumber}>Phase {p.phase}</span>
                  {p.status === 'coming-soon' && (
                    <span className="tag">Coming Soon</span>
                  )}
                  {p.status === 'live' && (
                    <span className="tag tag-accent">Live</span>
                  )}
                </div>
                <h3 className={styles.phaseTitle}>{p.title}</h3>
                <p>{p.description}</p>
                <Link
                  to={p.href}
                  className={`btn ${
                    p.status === 'coming-soon' ? 'btn-outline' : 'btn-primary'
                  }`}
                >
                  {p.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className={`section ${styles.testimonialsSection}`}>
        <div className="container">
          <div className={styles.vpHeader}>
            <span className="section-label">Social Proof</span>
            <h2>What creative professionals say</h2>
          </div>
          <div className="grid-3">
            {testimonials.slice(0, 3).map((t) => (
              <blockquote key={t.id} className={styles.testimonial}>
                <p className={styles.quote}>"{t.quote}"</p>
                <footer className={styles.testimonialFooter}>
                  <span className={styles.testimonialName}>{t.name}</span>
                  <span className={styles.testimonialRole}>
                    {t.role} · {t.location}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Newsletter CTA ─── */}
      <section className="section-sm">
        <div className="container">
          <NewsletterSignup variant="dark" />
        </div>
      </section>
    </Layout>
  )
}

export function Head() {
  return <Seo />
}
