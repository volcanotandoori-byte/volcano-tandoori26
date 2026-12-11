import { useEffect } from 'react'

// Set VITE_SITE_URL in .env.production (e.g. https://www.volcano-tandoori.com).
// It is REQUIRED for pre-rendered builds, otherwise canonical / og:url would point to localhost.
// If empty (e.g. during `npm run dev`), the current site origin is used.
const SITE_URL_OVERRIDE = import.meta.env.VITE_SITE_URL || ''

export const BRAND = 'Volcano Tandoori'
const DEFAULT_IMAGE = '/hero.jpg'

export const siteUrl = () => (SITE_URL_OVERRIDE || window.location.origin).replace(/\/$/, '')

export const absoluteUrl = (u) => {
  if (!u) return ''
  try {
    return new URL(u, `${siteUrl()}/`).href
  } catch {
    return ''
  }
}

export const truncate = (text = '', max = 155) => {
  const clean = String(text).replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!content) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!href) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function upsertJsonLd(json) {
  const id = 'seo-jsonld'
  let el = document.getElementById(id)
  if (!json) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('script')
    el.id = id
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = json
}

/**
 * Per-page SEO tags (no extra dependency needed).
 * Props:
 *  - title:        full <title> (aim for 50-60 characters)
 *  - description:  meta description (aim for 120-160 characters)
 *  - path:         canonical path, e.g. '/products' (no query string)
 *  - image:        social share image (relative or absolute)
 *  - type:         og:type ('website' | 'product' ...)
 *  - noindex:      true for admin / 404 pages
 *  - schema:       a JSON-LD object or an array of objects
 */
export default function Seo({ title, description, path, image, type = 'website', noindex = false, schema }) {
  const schemaJson = schema ? JSON.stringify(schema) : ''

  useEffect(() => {
    document.documentElement.lang = 'en'
    if (title) document.title = title

    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')

    const url = !noindex && path !== undefined ? absoluteUrl(path) : ''
    upsertLink('canonical', url)

    const shareImage = noindex ? '' : absoluteUrl(image || DEFAULT_IMAGE)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', noindex ? '' : type)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:site_name', noindex ? '' : BRAND)
    upsertMeta('property', 'og:image', shareImage)
    upsertMeta('name', 'twitter:card', noindex ? '' : 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', shareImage)

    upsertJsonLd(schemaJson)
  }, [title, description, path, image, type, noindex, schemaJson])

  return null
}
