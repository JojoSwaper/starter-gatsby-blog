import React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/Seo'

export default function NotFoundPage() {
  return (
    <Layout>
      <div
        style={{
          padding: 'var(--s-20) var(--s-6)',
          textAlign: 'center',
          maxWidth: '520px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--s-5)',
        }}
      >
        <span style={{ fontSize: '4rem', lineHeight: 1 }}>🗂️</span>
        <h1 style={{ fontSize: '2rem', letterSpacing: '-0.03em' }}>
          Page not found
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          This page doesn't exist. It may have moved, or you may have followed
          a broken link.
        </p>
        <Link to="/" className="btn btn-primary">
          ← Back to Studio Stack
        </Link>
      </div>
    </Layout>
  )
}

export function Head() {
  return <Seo title="Page Not Found" />
}
