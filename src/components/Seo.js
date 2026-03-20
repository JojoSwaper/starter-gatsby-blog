import React from 'react'
import { useSiteMetadata } from '../hooks/useSiteMetadata'

export default function Seo({ title, description, children }) {
  const site = useSiteMetadata()

  const metaTitle = title ? `${title} — ${site.title}` : site.title
  const metaDescription = description || site.description

  return (
    <>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      {children}
    </>
  )
}
