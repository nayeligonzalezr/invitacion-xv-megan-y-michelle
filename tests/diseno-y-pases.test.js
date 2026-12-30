import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash, randomBytes } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { getTicket } from '../src/utils/tickets.js'
import { calendarDays, localDate } from '../src/utils/utilsInvite.js'

const date = {iso:'2027-02-06T19:00:00-06:00', timeZone:'America/Mexico_City'}

test('La cuadrícula de febrero empieza en lunes y marca el 6 en sábado', () => {
  const days = calendarDays(localDate(date))
  assert.equal(days[0], null)
  assert.equal(days[1], 1)
  assert.equal(days[6], 6)
  assert.equal(days.at(-1), 28)
})

test('Pase corto, corrección, cancelación, parámetro adicional y datos alterados', async t => {
  // Los datos de prueba se generan en memoria y no son válidos para el evento real.
  const code = randomBytes(6).toString('hex')
  const digest = createHash('sha256').update(code).digest()
  const id = digest.subarray(0,6).toString('hex').toUpperCase()
  const url = 'https://example.org/?p=' + code
  const catalog = {4:[digest.toString('base64')]}
  t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify(catalog)))
  assert.deepEqual(await getTicket(url), {status:'valid',count:4,id})
  assert.equal((await getTicket(url+'&boletos=80')).count,4)
  assert.equal((await getTicket(url+'&p='+code)).status,'invalid')
  assert.equal((await getTicket(url.slice(0,-1)+'G')).status,'invalid')
  assert.equal((await getTicket(url,{[id]:2})).count,2)
  assert.equal((await getTicket(url,{[id]:0})).status,'cancelled')
  assert.equal((await getTicket(url,{[id]:100})).status,'error')
})

test('Las huellas públicas tienen folios únicos en las 99 cantidades', () => {
  const groups = JSON.parse(readFileSync('public/pases-v2.json','utf8'))
  assert.equal(Object.keys(groups).length,99)
  const folios = new Set()
  for (const hashes of Object.values(groups)) {
    assert.ok(hashes.length>1)
    for (const hash of hashes) {
      const digest = Buffer.from(hash,'base64')
      assert.equal(digest.length,32)
      const id = digest.subarray(0,6).toString('hex')
      assert.ok(!folios.has(id))
      folios.add(id)
    }
  }
})

test('Portada para compartir en HTML y estilos de fondos lisos', () => {
  const html = readFileSync('index.html','utf8')
  assert.match(html,/property="og:image" content="__PORTADA__"/)
  assert.match(html,/property="og:image:width" content="1200"/)
  assert.match(html,/property="og:image:height" content="630"/)
  assert.ok(readFileSync('public/sobre-xv.jpg').length < 300000)
  for (const path of ['src/index.css','src/styles/Invite.module.css','src/components/Ornaments.jsx']) {
    assert.doesNotMatch(readFileSync(path,'utf8'), /(?:linear|conic|radial)-?gradient/i)
  }
})

test('El sobre solo se usa en la tarjeta que se genera al compartir', () => {
  const attendance = readFileSync('src/components/AttendanceSection.jsx', 'utf8')
  const portable = readFileSync('scripts/portatil.mjs','utf8')
  assert.doesNotMatch(attendance,/sobre-xv|folio|ticket\.id/i)
  assert.doesNotMatch(portable,/sobre-xv/)
  assert.match(readFileSync('vite.config.js','utf8'),/sobre-xv\.jpg/)
})

test('El calendario conserva el día señalado y la recepción tiene un enlace de ubicación', () => {
  const dateSection = readFileSync('src/components/OurDate.jsx', 'utf8')
  const venue = readFileSync('src/components/WhereWhenSection.jsx', 'utf8')
  assert.doesNotMatch(dateSection, /download|<button|<a |\.ics/)
  assert.match(dateSection, /day === Number\(date.day\)/)
  assert.doesNotMatch(venue, /iframe|output=embed|mapEmbed|Ver mapa/)
  assert.equal((venue.match(/href=/g) || []).length,1)
  assert.match(venue,/Ver ubicación/)
  assert.match(venue,/vestimenta\.webp/)
  assert.ok(readFileSync('public/images/vestimenta.webp').length > 0)
})
