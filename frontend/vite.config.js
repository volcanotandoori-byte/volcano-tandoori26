import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from '@prerenderer/rollup-plugin'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { productPath } from './src/utils/slug.js'
import { products, SITE_URL } from './src/data/siteData.js'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

// Public pages to pre-render. Product pages come from the same data used by the frontend.
// /admin is intentionally NOT listed.
const STATIC_ROUTES = ['/', '/products', '/about', '/contact']

// Writes dist/sitemap.xml and dist/robots.txt using the real domain and the real product URLs.
function seoFilesPlugin(siteUrl, routes) {
  return {
    name: 'generate-sitemap-and-robots',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve(projectRoot, 'dist')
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
  const env = loadEnv(mode, projectRoot, '')
  const plugins = [react()]

  const shouldPrerender = command === 'build' && env.PRERENDER !== '0'

  if (shouldPrerender) {
    const siteUrl = (env.VITE_SITE_URL || SITE_URL).replace(/\/$/, '')
    const routes = [
      ...STATIC_ROUTES,
      ...products.filter((product) => product.isVisible !== false).map(productPath),
    ]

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
