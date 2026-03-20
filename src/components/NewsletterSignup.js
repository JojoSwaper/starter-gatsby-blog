import React, { useState } from 'react'
import * as styles from './NewsletterSignup.module.css'

export default function NewsletterSignup({
  title = 'Join 10,000+ creative professionals',
  subtitle = 'Two weekly newsletters: behind-the-scenes of running a creative business, and tactical how-to content. No spam. Unsubscribe anytime.',
  variant = 'default',
}) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={`${styles.wrap} ${styles[variant]}`}>
        <div className={styles.success}>
          <span className={styles.successIcon}>✓</span>
          <h3>You're in.</h3>
          <p>
            Welcome to Studio Stack. Your first issue will land in your inbox
            this week.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.wrap} ${styles[variant]}`}>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputRow}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className={styles.input}
            aria-label="Email address"
          />
          <button type="submit" className="btn btn-accent btn-lg">
            Subscribe
          </button>
        </div>
        <p className={styles.disclaimer}>No spam. Unsubscribe anytime.</p>
      </form>
    </div>
  )
}
