// Primera emisión o reposición excepcional. No se ejecuta en el build.
import { randomBytes, createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const output = resolve('../SOLO-PARA-LA-FAMILIA')
const generator = join(output, 'Generador-de-boletos.html')
const catalog = resolve('public/pases-v2.json')
if (existsSync(generator) || existsSync(catalog)) {
  throw new Error('La serie de pases ya existe. Usa el HTML privado que recibiste. Consulta el README para reponer la serie.')
}
const template = readFileSync('scripts/generador.template.html', 'utf8')
if (!template.includes('__RESERVAS__')) throw Error('Falta el campo de pases en la plantilla.')
const series = randomBytes(8).toString('hex')
const tokens = {}
const digests = {}
const folios = new Set()

// El primer código de cada fila se reserva para las pruebas en la computadora.
for (let n = 1; n <= 99; n++) {
  tokens[n] = []
  digests[n] = []
  const limit = n <= 12 ? 512 : 64
  while (tokens[n].length < limit + 1) {
    const token = randomBytes(9).toString('base64url')
    if (!/^[a-zA-Z0-9]{12}$/.test(token)) continue
    const hash = createHash('sha256').update(token).digest()
    const folio = hash.subarray(0, 6).toString('hex')
    if (folios.has(folio)) continue
    folios.add(folio)
    tokens[n].push(token)
    digests[n].push(hash.toString('base64'))
  }
}
mkdirSync(output, { recursive: true, mode: 0o700 })
const html = template.replace('__RESERVAS__', () => JSON.stringify({series, tokens}))
writeFileSync(generator, html, { flag: 'wx', mode: 0o600 })
writeFileSync(catalog, JSON.stringify(digests), { flag: 'wx' })
console.log('La serie de pases está lista. Resguarda el generador fuera del sitio público.')
