import React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import NewsletterSignup from '../components/NewsletterSignup'
import { bundles, templates, testimonials } from '../data/products'
import * as styles from './bundles.module.css'

function getTemplateById(id) {
  return templates.find((t) => t.id === id)
}

export default function BundlesPage() {
  return (
    <Layout>
      {/* ─── Hero ─── */}
      <section className={styles.hero}>
        <div className="container">
          <span className="section-label">Phase 2 — Bundles</span>
          <h1>Save up to 42% with a template bundle</h1>
          <p className={styles.heroSub}>
            Three tiers designed for where you are in your creative business
            journey. Each bundle offers 30–40% savings over buying individually,
            plus exclusive bonus resources.
          </p>
        </div>
      </section>

      {/* ─── Bundle Cards ─── */}
      <section className="section">
        <div className="container">
          <div className={styles.bundleGrid}>
            {bundles.map((bundle, index) => {
              const isFeatured = index === 1
              const includedTemplates = bundle.templateIds
                .map(getTemplateById)
                .filter(Boolean)

              return (
                <div
                  key={bundle.id}
                  className={`${styles.bundleCard} ${
                    isFeatured ? styles.bundleCardFeatured : ''
                  }`}
                >
                  {bundle.badge && (
                    <div className={styles.bundleBadge}>
                      {isFeatured ? (
                        <span className="tag tag-accent">{bundle.badge}</span>
                      ) : (
                        <span className="tag">{bundle.badge}</span>
                      )}
                    </div>
                  )}

                  <div className={styles.bundleTop}>
                    <span className={styles.bundleEmoji}>{bundle.emoji}</span>
                    <h2 className={styles.bundleName}>{bundle.name}</h2>
                    <p className={styles.bundleTagline}>{bundle.tagline}</p>
                  </div>

                  <div className={styles.bundlePricing}>
                    <div className={styles.priceRow}>
                      <span className={styles.price}>${bundle.price}</span>
                      <span className={styles.originalPrice}>
                        ${bundle.originalPrice}
                      </span>
                      <span className={styles.savings}>
                        Save {bundle.savings}
                      </span>
                    </div>
                    <Link
                      to={`/bundles/${bundle.slug}`}
                      className={`btn btn-lg ${
                        isFeatured ? 'btn-accent' : 'btn-primary'
                      }`}
                    >
                      Get This Bundle →
                    </Link>
                  </div>

                  <div className={styles.bundleTemplates}>
                    <h4 className={styles.includesLabel}>
                      Includes {includedTemplates.length} template
                      {includedTemplates.length !== 1 ? 's' : ''}
                    </h4>
                    <ul className={styles.templateList}>
                      {includedTemplates.map((t) => (
                        <li key={t.id} className={styles.templateItem}>
                          <span>{t.emoji}</span>
                          <span>{t.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {bundle.bonuses.length > 0 && (
                    <div className={styles.bundleBonuses}>
                      <h4 className={styles.includesLabel}>
                        + {bundle.bonuses.length} exclusive bonus
                        {bundle.bonuses.length !== 1 ? 'es' : ''}
                      </h4>
                      <ul className={styles.bonusList}>
                        {bundle.bonuses.map((bonus) => (
                          <li key={bonus} className={styles.bonusItem}>
                            <span className={styles.bonusCheck}>★</span>
                            {bonus}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── Comparison Note ─── */}
      <section className="section-sm">
        <div className="container">
          <div className={styles.comparisonNote}>
            <h3>Not sure which bundle is right for you?</h3>
            <div className={styles.comparisonGrid}>
              <div className={styles.comparisonItem}>
                <span className={styles.comparisonEmoji}>🚀</span>
                <h4>Starter Bundle</h4>
                <p>
                  Best if you're new to freelancing and need the three core
                  documents immediately. Proposal, invoice, and onboarding kit.
                </p>
              </div>
              <div className={styles.comparisonItem}>
                <span className={styles.comparisonEmoji}>⚡</span>
                <h4>Professional Bundle</h4>
                <p>
                  Best if you have your first clients and want to professionalise
                  your entire process — from brief to offboarding.
                </p>
              </div>
              <div className={styles.comparisonItem}>
                <span className={styles.comparisonEmoji}>🏆</span>
                <h4>Complete Bundle</h4>
                <p>
                  Best if you want everything, with no FOMO and lifetime access
                  to all future templates as the library grows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className={`section ${styles.testimonialsSection}`}>
        <div className="container">
          <span className="section-label">What customers say</span>
          <h2 style={{ marginTop: 'var(--s-3)', marginBottom: 'var(--s-8)' }}>
            Results from real creative professionals
          </h2>
          <div className="grid-3">
            {testimonials.slice(0, 3).map((t) => (
              <blockquote key={t.id} className={styles.testimonial}>
                <p className={styles.quote}>"{t.quote}"</p>
                <footer className={styles.testimonialFooter}>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.role}>
                    {t.role} · {t.location}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="section">
        <div className="container-narrow">
          <span className="section-label">FAQ</span>
          <h2 style={{ marginTop: 'var(--s-3)', marginBottom: 'var(--s-8)' }}>
            Common questions
          </h2>
          {[
            {
              q: 'What formats are the templates available in?',
              a: 'Templates are available in Canva, Adobe InDesign, Notion, Google Docs, and Microsoft Word depending on the template. Each listing specifies the available formats.',
            },
            {
              q: 'Do I get access to future templates?',
              a: 'The Complete Bundle includes lifetime access to all future templates as they are added. Individual templates and the Starter and Professional bundles include lifetime updates to the specific templates purchased.',
            },
            {
              q: 'Can I use these templates for client work?',
              a: 'Yes. You can use all Studio Stack templates for your own business and for work you deliver to clients. You may not resell or redistribute the templates themselves.',
            },
            {
              q: 'What if I\'m not happy with my purchase?',
              a: 'Contact us within 14 days of purchase for a full refund. No questions asked.',
            },
          ].map((faq) => (
            <div key={faq.q} className={styles.faq}>
              <h3 className={styles.faqQ}>{faq.q}</h3>
              <p className={styles.faqA}>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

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
      title="Template Bundles"
      description="Save up to 42% with Studio Stack template bundles. Three tiers for creative professionals at every stage. Starter, Professional, and Complete bundles."
    />
  )
}
