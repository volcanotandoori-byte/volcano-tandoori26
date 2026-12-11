import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from '@prerenderer/rollup-plugin'
import fs from 'node:fs'
import path from 'node:path'
import { productPath } from './src/utils/slug.js'

// Public pages to pre-render. Product pages are added automatically from the API.
// /admin is intentionally NOT listed.
const STATIC_ROUTES = ['/', '/products', '/about', '/contact']

async function getProductRoutes(apiUrl) {
  try {
    const res = await fetch(`${apiUrl}/api/products`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const products = await res.json()
    return products.map((p) => productPath(p))
  } catch (err) {
    throw new Error(
      `[prerender] Could not load products from ${apiUrl}/api/products (${err.message}). ` +
        'Start the API first, set PRERENDER_API_URL, or build without pre-rendering using PRERENDER=0.',
    )
  }
}

// Writes dist/sitemap.xml and dist/robots.txt using the real domain and the real product URLs.
function seoFilesPlugin(siteUrl, routes) {
  return {
    name: 'generate-sitemap-and-robots',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve(process.cwd(), 'dist')
      if (!fs.existsSync(dist)) return
      const priority = (r) => (r === '/' ? '1.0' : r === '/products' ? '0.9' : r.startsWith('/products/') ? '0.8' : '0.6')
      const urls = routes
        .map((r) => `  <url><loc>${siteUrl}${r === '/' ? '/' : r}</loc><priority>${priority(r)}</priority></url>`)
        .join('\n')
      fs.writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
      fs.writeFileSync(
        path.join(dist, 'robots.txt'),
        `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      )
    },
  }
}

export default defineConfig(async ({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const plugins = [react()]

  const shouldPrerender = command === 'build' && env.PRERENDER !== '0'

  if (shouldPrerender) {
    const siteUrl = (env.VITE_SITE_URL || '').replace(/\/$/, '')
    if (!siteUrl) {
      throw new Error(
        '[prerender] VITE_SITE_URL is not set. Add it to .env.production (e.g. VITE_SITE_URL=https://www.your-domain.com) ' +
          'so canonical and og:url tags do not contain localhost.',
      )
    }

    // The API the pre-rendering browser talks to during the build (must be running).
    const apiUrl = (env.PRERENDER_API_URL || 'http://localhost:5032').replace(/\/$/, '')
    const routes = [...STATIC_ROUTES, ...(await getProductRoutes(apiUrl))]

    plugins.push(
      seoFilesPlugin(siteUrl, routes),
      prerender({
        routes,
        renderer: '@prerenderer/renderer-puppeteer',
        rendererOptions: {
          maxConcurrentRoutes: 2,
          // Wait for the API data to load and render. Increase if pages come out with spinners.
          renderAfterTime: Number(env.PRERENDER_WAIT || 4000),
        },
        // Same /api proxy as the dev server, so fetch('/api/...') works while pre-rendering.
        server: {
          proxy: {
            '/api': apiUrl,
            '/uploads': apiUrl,
          },
        },
        // Safety net: never leave a localhost URL inside the generated HTML.
        postProcess(renderedRoute) {
          renderedRoute.html = renderedRoute.html.replace(/http:\/\/localhost:\d+/g, siteUrl)
        },
      }),
    )
  }

  return {
    plugins,
    server: {
      host: true,
      allowedHosts: true,
      proxy: {
        '/api': 'http://localhost:5032',
        '/uploads': 'http://localhost:5032',
      },
    },
  }
})
