import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const url = env.VITE_SITE_URL || (env.NETLIFY && env.URL) || env.CF_PAGES_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL)
  const domain = url ? new URL(url) : null
  if (domain && (domain.protocol !== 'https:' || domain.username || domain.password)) {
    throw Error('Usa la URL pública HTTPS de la invitación en VITE_SITE_URL.')
  }
  const siteUrl = domain
    ? domain.origin + domain.pathname.replace(/(index\.html)?$/, '').replace(/\/?$/, '/')
    : './'
  const image = siteUrl + 'sobre-xv.jpg'

  const font = ['RomanceDelighter.ttf', 'Moduley.otf'].find(file => existsSync('public/fonts/' + file))
  const fontStyle = font
    ? '<style>@font-face{font-family:Firma;src:url("./fonts/' + font + '");font-display:swap}:root{--signature:Firma,var(--script)}</style>'
    : ''

  return {
    base: './',
    devtools: false,
    plugins: [
      react(),
      {
        name: 'portada-para-compartir',
        transformIndexHtml(html) {
          return html
            .replaceAll('__PORTADA__', image)
            .replace('</head>', domain ? '<meta property="og:image:secure_url" content="' + image + '"/></head>' : '</head>')
            .replace('</head>', fontStyle + '</head>')
        },
      },
    ],
  }
})
