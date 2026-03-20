import React, { useState } from 'react'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { leadMagnet } from '../data/products'
import * as styles from './free.module.css'

const steps = [
  {
    step: '1',
    title: 'First contact',
    actions: [
      'Receive enquiry via website, referral, or social',
      'Reply within 24 hours with a qualifying response',
      'Book a discovery call (30 min)',
    ],
  },
  {
    step: '2',
    title: 'Discovery',
    actions: [
      'Run the discovery call using a structured agenda',
      'Ask about goals, timeline, budget, and decision process',
      'Send a follow-up email with meeting notes same day',
    ],
  },
  {
    step: '3',
    title: 'Proposal',
    actions: [
      'Send a professional proposal within 48 hours',
      'Include scope, deliverables, timeline, and pricing',
      'Follow up if no response after 5 business days',
    ],
  },
  {
    step: '4',
    title: 'Onboarding',
    actions: [
      'Send onboarding questionnaire + welcome email',
      'Run a project kick-off call',
      'Confirm scope, access, and communication preferences',
    ],
  },
  {
    step: '5',
    title: 'Project delivery',
    actions: [
      'Deliver work in structured rounds (not continuous)',
      'Use a feedback template for every revision round',
      'Track scope and address changes formally',
    ],
  },
  {
    step: '6',
    title: 'Offboarding',
    actions: [
      'Deliver final assets in an organised handover package',
      'Request a testimonial with a structured ask',
      'Make a referral ask within the offboarding email',
    ],
  },
]

export default function FreePage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <Layout>
      <div className="container">
        <div className={styles.page}>
          {/* Left: Preview */}
          <div className={styles.preview}>
            <div className={styles.previewCard}>
              <div className={styles.previewHeader}>
                <span className={styles.previewEmoji}>{leadMagnet.emoji}</span>
                <span className="tag">Free Download</span>
              </div>
              <h2 className={styles.previewTitle}>{leadMagnet.name}</h2>
              <p className={styles.previewDesc}>{leadMagnet.tagline}</p>

              <div className={styles.previewSteps}>
                {steps.map((s) => (
                  <div key={s.step} className={styles.previewStep}>
                    <div className={styles.stepNumber}>{s.step}</div>
                    <div className={styles.stepContent}>
                      <h4 className={styles.stepTitle}>{s.title}</h4>
                      <ul className={styles.stepActions}>
                        {s.actions.map((action) => (
                          <li key={action}>{action}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.previewBlur}>
                <span>Full cheat sheet delivered to your inbox</span>
              </div>
            </div>
          </div>

          {/* Right: Signup form */}
          <div className={styles.form}>
            <span className="section-label">Free Resource</span>
            <h1 className={styles.formTitle}>{leadMagnet.name}</h1>
            <p className={styles.formDesc}>{leadMagnet.description}</p>

            <div className={styles.includes}>
              <h4>What's inside</h4>
              <ul>
                <li>✓ The complete 6-stage client process at a glance</li>
                <li>✓ Key actions for each stage</li>
                <li>✓ The most common mistakes at each touchpoint</li>
                <li>✓ Links to relevant templates for each stage</li>
                <li>✓ Printable A4 PDF + digital version</li>
              </ul>
            </div>

            {submitted ? (
              <div className={styles.success}>
                <span className={styles.successIcon}>✓</span>
                <h3>Check your inbox.</h3>
                <p>
                  The cheat sheet is on its way to <strong>{email}</strong>.
                  Check your spam folder if it doesn't arrive within 5 minutes.
                </p>
                <p className={styles.successNote}>
                  You're also now subscribed to the Studio Stack newsletter.
                  You'll receive your first issue this week.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.emailForm}>
                <label htmlFor="email" className={styles.label}>
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className={styles.input}
                />
                <button type="submit" className="btn btn-accent btn-lg">
                  Send Me the Cheat Sheet →
                </button>
                <p className={styles.disclaimer}>
                  Free. No spam. Unsubscribe anytime. You'll also receive the
                  Studio Stack newsletter — two issues per week.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}

export function Head() {
  return (
    <Seo
      title="Free Client Process Cheat Sheet"
      description="Download the free 1-page cheat sheet covering the complete client lifecycle. Used by 2,000+ creative professionals."
    />
  )
}
