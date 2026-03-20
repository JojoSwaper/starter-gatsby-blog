import React, { useState } from 'react'
import { Link } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import ProductCard from '../components/ProductCard'
import NewsletterSignup from '../components/NewsletterSignup'
import { templates } from '../data/products'
import * as styles from './templates.module.css'

const categories = [
  { id: 'all', label: 'All Templates' },
  { id: 'client-management', label: 'Client Management' },
  { id: 'business-development', label: 'Business Development' },
  { id: 'finance', label: 'Finance' },
  { id: 'deliverables', label: 'Deliverables' },
  { id: 'strategy', label: 'Strategy' },
]

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered =
    activeCategory === 'all'
      ? templates
      : templates.filter((t) => t.category === activeCategory)

  const phase1 = filtered.filter((t) => t.phase === 1)
  const phase2 = filtered.filter((t) => t.phase === 2)

  return (
    <Layout>
      {/* ─── Page Header ─── */}
      <section className={styles.hero}>
        <div className="container">
          <span className="section-label">Template Shop</span>
          <h1>Professional templates for every stage of your business</h1>
          <p className={styles.heroSub}>
            Customisable documents covering the full client lifecycle. Available
            in Canva, Adobe InDesign, Notion, and Google Docs. Delivered
            instantly after purchase.
          </p>
          <div className={styles.heroStats}>
            <span>{templates.length} templates available</span>
            <span>·</span>
            <span>Canva + Notion + InDesign</span>
            <span>·</span>
            <span>Lifetime updates included</span>
          </div>
        </div>
      </section>

      {/* ─── Filters ─── */}
      <div className={styles.filterBar}>
        <div className="container">
          <div className={styles.filters}>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`${styles.filterBtn} ${
                  activeCategory === c.id ? styles.filterBtnActive : ''
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        {/* ─── Phase 1 Templates ─── */}
        {phase1.length > 0 && (
          <section className={styles.phaseSection}>
            <div className={styles.phaseHeader}>
              <div className={styles.phaseBadge}>Phase 1</div>
              <div>
                <h2>Starter Essentials</h2>
                <p>
                  The three most important templates for any creative freelancer.
                  Buy individually or{' '}
                  <Link to="/bundles">save with a bundle</Link>.
                </p>
              </div>
            </div>
            <div className="grid-3">
              {phase1.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* ─── Phase 2 Templates ─── */}
        {phase2.length > 0 && (
          <section className={styles.phaseSection}>
            <div className={styles.phaseHeader}>
              <div className={styles.phaseBadge}>Phase 2</div>
              <div>
                <h2>Full Client Lifecycle</h2>
                <p>
                  Templates covering every touchpoint from onboarding to
                  offboarding. Also available in the{' '}
                  <Link to="/bundles">Professional Bundle</Link> at 34% off.
                </p>
              </div>
            </div>
            <div className="grid-3">
              {phase2.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* ─── Bundle Upsell ─── */}
        <div className={styles.bundleUpsell}>
          <div className={styles.bundleUpsellContent}>
            <span className="tag tag-accent">Better value</span>
            <h3>Want them all? Get a bundle.</h3>
            <p>
              Save up to 42% by bundling templates together. The Complete Bundle
              includes every template plus exclusive bonus resources.
            </p>
          </div>
          <Link to="/bundles" className="btn btn-primary btn-lg">
            View Bundles →
          </Link>
        </div>

        {/* ─── Newsletter ─── */}
        <div style={{ paddingBottom: 'var(--s-20)', paddingTop: 'var(--s-12)' }}>
          <NewsletterSignup />
        </div>
      </div>
    </Layout>
  )
}

export function Head() {
  return (
    <Seo
      title="Templates"
      description="Professional templates for creative freelancers. Client proposals, invoices, brand guidelines, and more. Canva + Notion + InDesign formats."
    />
  )
}
