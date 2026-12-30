// Produce un HTML autónomo para revisión local, con archivos de dist y sin el generador.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { extname, join, relative, sep } from 'node:path'

const load = file => readFileSync(join('dist', file), 'utf8')
const mime = {
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.avif': 'image/avif', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf',
}
function data(file) {
  const type = mime[extname(file).toLowerCase()]
  if (!type) throw new Error('Formato desconocido en ' + file)
  return 'data:' + type + ';base64,' + readFileSync(join('dist', file)).toString('base64')
}

const media = {}
function addFiles(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    if (statSync(path).isDirectory()) addFiles(path)
    else if (mime[extname(path).toLowerCase()]) {
      const key = relative('dist', path).split(sep).join('/')
      media[key] = data(key)
    }
  }
}
addFiles('dist/images')
addFiles('dist/audio')
const original = load('index.html')
const cssFile = original.match(/href="\.\/(assets\/[^"]+\.css)"/)[1]
const jsFile = original.match(/src="\.\/(assets\/[^"]+\.js)"/)[1]
const js = load(jsFile).replaceAll('</script', '<\\/script')
const css = load(cssFile).replace(/url\(["']?([^"')]+)["']?\)/g, (match, url) => {
  if (url.startsWith('data:')) return match
  const path = new URL(url, 'https://local.invalid/' + cssFile).pathname.slice(1)
  return 'url("' + data(path) + '")'
})
const credits = load('licencias.txt').replaceAll('*/', '* /')
const page = original
  .replace(/\s*<meta property="og:[^>]+>/g, '')
  .replace(/\s*<meta name="twitter:[^>]+>/g, '')
  .replace(/\s*<link rel="preload"[^>]+>/g, '')
  .replace('href="./favicon.svg"', () => 'href="' + data('favicon.svg') + '"')
  .replace(/url\("\.\/(fonts\/[^"]+)"\)/g, (_, file) => 'url("' + data(file) + '")')
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>/*' + credits + '*/\n' + css + '</style>')
  .replace('</body>', () => '<script>globalThis.__XV_ASSETS__=' + JSON.stringify(media) +
    ';globalThis.__XV_PASES__=' + load('pases-v2.json') +
    '</script>\n<script type="module">' + js + '\n</script>\n</body>')

writeFileSync('../Megan-y-Michelle.html', page)
console.log('Vista previa guardada en ../Megan-y-Michelle.html')
