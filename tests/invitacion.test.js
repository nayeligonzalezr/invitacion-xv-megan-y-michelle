import test from 'node:test'
import assert from 'node:assert/strict'
import { getCountdown, localDate, mapLink, whatsappLink } from '../src/utils/utilsInvite.js'
import { getTicket } from '../src/utils/tickets.js'

const iso = '2027-02-06T19:00:00-06:00'
const start = Date.parse(iso)

test('La recepción se muestra en la hora de Hidalgo', () => {
  const date = localDate({iso, timeZone:'America/Mexico_City'})
  assert.equal(date.full, 'Sábado 6 de febrero de 2027')
  assert.equal(date.time, '7:00 p. m.')
  assert.equal(date.day, '06')
  assert.equal(new Date(start).toISOString(), '2027-02-07T01:00:00.000Z')
})

test('El contador cambia al llegar la recepción y nunca muestra negativos', () => {
  const left = getCountdown(iso, start - (86400 + 7200 + 180 + 4) * 1000)
  assert.deepEqual(left.parts.map(p => p[0]), ['01','02','03','04'])
  assert.equal(getCountdown(iso, start - 1).finished, false)
  assert.equal(getCountdown(iso, start).finished, true)
  assert.ok(getCountdown(iso, start + 1000).parts.every(([v]) => v === '00'))
})

test('Un enlace sin pase no asigna lugares y los datos incompletos no son válidos', async () => {
  assert.equal((await getTicket('https://example.org/?boletos=25')).status, 'general')
  assert.equal((await getTicket('https://example.org/?p=')).status, 'invalid')
  assert.equal((await getTicket('https://example.org/?p=5')).status, 'invalid')
  assert.equal((await getTicket('https://example.org/?p=' + 'A'.repeat(95))).status, 'invalid')
})

test('Maps usa el lugar y la dirección, o el enlace que proporcione la familia', () => {
  const venue = {placeName:'Salón Hacienda Santa Cecilia', address:'Av. San Judas Tadeo, Carboneras, 42184, Hgo.'}
  assert.equal(new URL(mapLink(venue)).searchParams.get('query'), venue.placeName + ', ' + venue.address + ', México')
  assert.equal(mapLink({...venue, mapUrl:'https://example.org/salon'}), 'https://example.org/salon')
})

test('WhatsApp indica boletos para adultos y reserva los identificadores para el control privado', () => {
  const info = { names:['Megan','Michelle'],attendance:{whatsappNumber:'525578501882'} }
  const message = (status,count) => {
    const url = new URL(whatsappLink(info, {status,count,id:'F123'}))
    assert.equal(url.pathname,'/525578501882')
    const text = url.searchParams.get('text')
    assert.doesNotMatch(text,/folio|F123/i)
    return text
  }
  assert.match(message('valid',1),/1 boleto para adulto\./)
  assert.match(message('valid',4),/4 boletos para adultos\./)
  assert.match(message('general'),/boletos para adultos/)
  for (const status of ['cancelled','invalid','error']) {
    assert.doesNotMatch(message(status), /Confirmo mi asistencia/)
  }
})
