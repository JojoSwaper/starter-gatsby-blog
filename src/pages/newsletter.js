import React from 'react'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import NewsletterSignup from '../components/NewsletterSignup'
import * as styles from './newsletter.module.css'

const newsletters = [
  {
    name: 'The Studio Stack Letter',
    frequency: 'Every Thursday',
    tone: 'Personal · Honest · Behind-the-scenes',
    description:
      'What happened this week in my creative business. Wins, failures, lessons, and the messy reality of building something from scratch. This is the one that builds trust.',
    emoji: '📬',
    topics: [
      'Behind-the-scenes of running a creative business',
      'Honest takes on freelancing (the good and the bad)',
      'What worked, what failed, and what I learned',
      'Revenue and business updates (real numbers)',
      'Personal reflections on creative work',
    ],
  },
  {
    name: 'The Playbook',
    frequency: 'Every Sunday',
    tone: 'Tactical · Structured · Actionable',
    description:
      'Frameworks, systems, and how-to content for creative professionals. No padding, no filler. Every issue teaches you one thing you can use immediately.',
    emoji: '📐',
    topics: [
      'How-to guides for running a better creative business',
      'Client management frameworks',
      'Pricing strategies and scripts',
      'Productivity systems for creatives',
      'Case studies and real examples',
    ],
  },
]

const recentIssues = [
  {
    title: 'The proposal that landed me a $15,000 project',
    newsletter: 'The Studio Stack Letter',
    date: 'March 2026',
    tag: 'Business',
  },
  {
    title: 'How I structure every client project in 5 steps',
    newsletter: 'The Playbook',
    date: 'March 2026',
    tag: 'Systems',
  },
  {
    title: 'What nobody tells you about raising your rates',
    newsletter: 'The Studio Stack Letter',
    date: 'February 2026',
    tag: 'Pricing',
  },
  {
    title: 'The client email scripts I use every week',
    newsletter: 'The Playbook',
    date: 'February 2026',
    tag: 'Templates',
  },
]

export default function NewsletterPage() {
  return (
    <Layout>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className="section-label">Newsletter</span>
            <h1>
              Two newsletters.
              <br />
              One simple goal.
            </h1>
            <p className={styles.heroSub}>
              Help creative professionals build a better business. Published
              every week, without exception, since March 2026.
            </p>
            <div className={styles.heroCounts}>
              <div className={styles.heroCount}>
                <span className={styles.heroCountValue}>10,000+</span>
                <span className={styles.heroCountLabel}>subscribers</span>
              </div>
              <div className={styles.heroCount}>
                <span className={styles.heroCountValue}>52</span>
                <span className={styles.heroCountLabel}>issues published</span>
              </div>
              <div className={styles.heroCount}>
                <span className={styles.heroCountValue}>0</span>
                <span className={styles.heroCountLabel}>weeks missed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Newsletter Descriptions ─── */}
      <section className="section">
        <div className="container">
          <div className={styles.newsletterGrid}>
            {newsletters.map((nl) => (
              <div key={nl.name} className={styles.newsletterCard}>
                <span className={styles.nlEmoji}>{nl.emoji}</span>
                <div className={styles.nlMeta}>
                  <span className="tag">{nl.frequency}</span>
                  <span className={styles.nlTone}>{nl.tone}</span>
                </div>
                <h2 className={styles.nlName}>{nl.name}</h2>
                <p className={styles.nlDesc}>{nl.description}</p>
                <ul className={styles.nlTopics}>
                  {nl.topics.map((topic) => (
                    <li key={topic} className={styles.nlTopic}>
                      <span className={styles.nlTopicDot} />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Recent Issues ─── */}
      <section className={`section-sm ${styles.recentSection}`}>
        <div className="container">
          <span className="section-label">Recent Issues</span>
          <h2 style={{ marginBottom: 'var(--s-8)', marginTop: 'var(--s-3)' }}>
            What we've been writing
          </h2>
          <div className={styles.issueList}>
            {recentIssues.map((issue) => (
              <div key={issue.title} className={styles.issue}>
                <div className={styles.issueMeta}>
                  <span className="tag">{issue.tag}</span>
                  <span className={styles.issueNewsletter}>{issue.newsletter}</span>
                </div>
                <h3 className={styles.issueTitle}>{issue.title}</h3>
                <span className={styles.issueDate}>{issue.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Signup ─── */}
      <section className="section-sm">
        <div className="container">
          <NewsletterSignup
            title="Subscribe to both newsletters"
            subtitle="Enter your email once and you'll receive both The Studio Stack Letter (Thursdays) and The Playbook (Sundays). No spam. Unsubscribe anytime."
          />
        </div>
      </section>

      {/* ─── Principle ─── */}
      <section className="section-sm">
        <div className="container-narrow">
          <div className={styles.principleBox}>
            <span className={styles.principleEmoji}>💬</span>
            <blockquote className={styles.principle}>
              "Consistency beats intensity. Publishing one newsletter every week
              for 52 weeks beats publishing daily for 3 months then burning out.
              Set a sustainable pace and never break the streak."
            </blockquote>
            <p className={styles.principleAttrib}>
              — Studio Stack Operating Principle #5
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export function Head() {
  return (
    <Seo
      title="Newsletter"
      description="Two weekly newsletters for creative professionals. Behind-the-scenes of running a creative business, and tactical how-to content. Join 10,000+ subscribers."
    />
  )
}
