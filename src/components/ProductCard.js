import React from 'react'
import { Link } from 'gatsby'
import * as styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  return (
    <article className={styles.card}>
      <div className={styles.emoji}>{product.emoji}</div>

      <div className={styles.meta}>
        {product.badge && (
          <span
            className={`tag ${
              product.badge === 'Bestseller'
                ? 'tag-accent'
                : product.badge === 'New'
                ? 'tag-dark'
                : ''
            }`}
          >
            {product.badge}
          </span>
        )}
        {product.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.tagline}>{product.tagline}</p>

      <div className={styles.formats}>
        {product.formats.map((f) => (
          <span key={f} className={styles.format}>
            {f}
          </span>
        ))}
      </div>

      <div className={styles.footer}>
        <span className={styles.price}>${product.price}</span>
        <Link
          to={`/templates/${product.slug}`}
          className="btn btn-primary"
        >
          Buy Now →
        </Link>
      </div>
    </article>
  )
}
