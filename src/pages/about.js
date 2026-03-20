import React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import NewsletterSignup from '../components/NewsletterSignup'
import * as styles from './about.module.css'

const principles = [
  {
    number: '01',
    title: 'Productize your process, not your output.',
    body: 'You are not selling your creative work. You are selling the systems, templates, and workflows that make creative work efficient and professional.',
  },
  {
    number: '02',
    title: 'The brand IS the product demo.',
    body: 'Our website, newsletter design, and product packaging must be impeccable. If we sell professionalism, we must embody it.',
  },
  {
    number: '03',
    title: 'Zero marginal cost is the goal.',
    body: 'Every product is created once and sold infinitely. No custom work. No 1-on-1 services. No trading time for money.',
  },
  {
    number: '04',
    title: 'Social proof compounds.',
    body: 'Aggressively collect and display testimonials, download counts, and subscriber numbers. Social proof is the #1 conversion driver for digital products.',
  },
  {
    number: '05',
    title: 'Consistency beats intensity.',
    body: 'Publishing one newsletter every week for 52 weeks beats publishing daily for 3 months then burning out. Set a sustainable pace and never break the streak.',
  },
  {
    number: '06',
    title: 'Free must be genuinely good.',
    body: 'If free content is mediocre, nobody will trust the paid products. Free content is not a loss leader — it is a demonstration of competence.',
  },
  {
    number: '07',
    title: 'Bundle and re-package relentlessly.',
    body: 'The same templates can be sold individually, in bundles, included in the OS, and referenced in the workbook. One asset, four revenue streams.',
  },
  {
    number: '08',
    title: 'Personal email support scales better than you think.',
    body: 'At sub-10,000 customers, personal email support builds enormous loyalty. Almost no one actually emails — and the ones who do become advocates.',
  },
]

const stack = [
  { function: 'Storefront', tool: 'Shopify', cost: '$39/mo' },
  { function: 'Newsletter', tool: 'Beehiiv', cost: '$0–$99/mo' },
  { function: 'OS Platform', tool: 'Notion', cost: '$0' },
  { function: 'Design', tool: 'Canva Pro + Adobe CC', cost: '$13–$60/mo' },
  { function: 'Analytics', tool: 'Shopify Analytics', cost: '$0' },
  { function: 'Social', tool: 'Buffer', cost: '$0–$15/mo' },
]

export default function AboutPage() {
  return (
    <Layout>
      {/* ─── Hero ─── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className="section-label">About</span>
            <h1>
              A productized knowledge business for creative professionals.
            </h1>
            <p className={styles.heroSub}>
              Studio Stack is built on one core thesis: creative professionals
              are chronically underselling themselves, not because they lack
              talent, but because they lack the systems, templates, and
              frameworks that make running a business actually manageable.
            </p>
            <p className={styles.heroSub}>
              This is not a services business. It is a productized knowledge
              business — built to run with near-zero marginal cost per sale, and
              designed to scale with consistent content and a compounding email
              list.
            </p>
          </div>
        </div>
      </section>

      {/* ─── The Model ─── */}
      <section className="section">
        <div className="container">
          <span className="section-label">The Model</span>
          <h2 style={{ marginTop: 'var(--s-3)', marginBottom: 'var(--s-4)' }}>
            A six-layer revenue funnel
          </h2>
          <p style={{ maxWidth: 560, marginBottom: 'var(--s-8)' }}>
            Every free piece of content leads toward a paid product. Every paid
            product creates demand for the next tier. This is how digital
            product businesses compound over time.
          </p>

          <div className={styles.funnelTable}>
            <div className={styles.funnelHeader}>
              <span>Layer</span>
              <span>Product</span>
              <span>Purpose</span>
              <span>Price</span>
              <span>Margin</span>
            </div>
            {[
              {
                layer: '1',
                product: 'Newsletter',
                purpose: 'Audience & trust',
                price: '$0',
                margin: 'N/A',
              },
              {
                layer: '2',
                product: 'Free Lead Magnet',
                purpose: 'Email list building',
                price: '$0',
                margin: 'N/A',
              },
              {
                layer: '3',
                product: 'Individual Templates',
                purpose: 'First purchase',
                price: '$15–$60',
                margin: '~95%',
              },
              {
                layer: '4',
                product: 'Template Bundles',
                purpose: 'Higher basket size',
                price: '$80–$200',
                margin: '~95%',
              },
              {
                layer: '5',
                product: 'Educational Workbook',
                purpose: 'Deep engagement',
                price: '$0–$50',
                margin: '~98%',
              },
              {
                layer: '6',
                product: 'Flagship OS',
                purpose: 'Premium revenue',
                price: '$150–$400+',
                margin: '~98%',
              },
            ].map((row) => (
              <div key={row.layer} className={styles.funnelRow}>
                <span className={styles.funnelLayer}>{row.layer}</span>
                <span className={styles.funnelProduct}>{row.product}</span>
                <span>{row.purpose}</span>
                <span className={styles.funnelPrice}>{row.price}</span>
                <span>{row.margin}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Operating Principles ─── */}
      <section className={`section ${styles.principlesSection}`}>
        <div className="container">
          <span className="section-label">Operating Principles</span>
          <h2 style={{ marginTop: 'var(--s-3)', marginBottom: 'var(--s-10)' }}>
            How we run this business
          </h2>
          <div className={styles.principlesGrid}>
            {principles.map((p) => (
              <div key={p.number} className={styles.principle}>
                <span className={styles.principleNumber}>{p.number}</span>
                <h3 className={styles.principleTitle}>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Tech Stack ─── */}
      <section className="section">
        <div className="container">
          <span className="section-label">Technology</span>
          <h2 style={{ marginTop: 'var(--s-3)', marginBottom: 'var(--s-4)' }}>
            The entire business runs on 6 tools
          </h2>
          <p style={{ maxWidth: 520, marginBottom: 'var(--s-8)' }}>
            Every additional tool is maintenance overhead. Total monthly
            overhead: $50–$240. That's the entire cost of running the business.
          </p>
          <div className={styles.stackTable}>
            <div className={styles.stackHeader}>
              <span>Function</span>
              <span>Tool</span>
              <span>Monthly Cost</span>
            </div>
            {stack.map((row) => (
              <div key={row.function} className={styles.stackRow}>
                <span className={styles.stackFunction}>{row.function}</span>
                <span>{row.tool}</span>
                <span className={styles.stackCost}>{row.cost}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Model Reference ─── */}
      <section className="section-sm">
        <div className="container-narrow">
          <div className={styles.referenceBox}>
            <span className="section-label">Model Reference</span>
            <h3 style={{ marginTop: 'var(--s-3)', marginBottom: 'var(--s-3)' }}>
              Inspired by Boring Studios
            </h3>
            <p>
              Studio Stack is built on a proven model pioneered by{' '}
              <a
                href="https://boringstudios.com.au"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Boring Studios
              </a>{' '}
              — a digital product business for creative professionals generating
              six-figure revenue from templates, systems, and educational content.
              The model is based on compounding free content, low-cost entry
              products, and a premium flagship system.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Newsletter CTA ─── */}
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
      title="About"
      description="Studio Stack is a productized digital product business for creative professionals. Learn about our model, principles, and tech stack."
    />
  )
}
