// La vista previa sin servidor incluye una copia de cada recurso.
export const asset = path => globalThis.__XV_ASSETS__?.[path] ?? './' + path

export const padNumber = value => String(value).padStart(2, '0')

export function getCountdown(iso, now = Date.now()) {
  const delta = Math.max(0, Math.ceil((Date.parse(iso) - now) / 1000))
  return {
    finished: delta === 0,
    parts: [
      [Math.floor(delta / 86400), 'Días'],
      [Math.floor(delta / 3600) % 24, 'Horas'],
      [Math.floor(delta / 60) % 60, 'Minutos'],
      [delta % 60, 'Segundos'],
    ].map(([value, unit]) => [padNumber(value), unit]),
  }
}

export function localDate({ iso, timeZone }) {
  const date = new Date(iso)
  const get = options => new Intl.DateTimeFormat('es-MX', { timeZone, ...options }).format(date)
  const day = get({ day: 'numeric' })
  const month = get({ month: 'long' })
  const year = get({ year: 'numeric' })
  const weekday = get({ weekday: 'long' })
  const hour = Number(get({ hour: 'numeric', hourCycle: 'h23' }))
  const minutes = padNumber(date.getUTCMinutes())
  return {
    day: padNumber(day), month, year, weekday, monthIndex: Number(get({ month: 'numeric' })) - 1,
    full: weekday[0].toUpperCase() + weekday.slice(1) + ' ' + day + ' de ' + month + ' de ' + year,
    time: (hour % 12 || 12) + ':' + minutes + (hour >= 12 ? ' p. m.' : ' a. m.'),
  }
}

export function mapLink({ mapUrl, placeName, address }) {
  return mapUrl || 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(placeName + ', ' + address + ', México')
}

export function adultTickets(count) {
  return count === 1 ? 'Boleto para adulto' : 'Boletos para adultos'
}

export function whatsappLink(info, ticket) {
  const event = 'los XV años de ' + info.names.join(' y ')
  let message = '¡Hola! Me gustaría confirmar mi asistencia a ' + event +
    '. ¿Me ayudan a revisar cuántos boletos para adultos tengo reservados?'
  if (ticket.status === 'valid') {
    message = '¡Hola! Confirmo mi asistencia a ' + event + '. Mi invitación incluye ' +
      ticket.count + ' ' + adultTickets(ticket.count).toLowerCase() + '.'
  } else if (ticket.status !== 'general') {
    message = '¡Hola! ¿Me ayudan a revisar mi pase para ' + event + '?'
  }
  return 'https://wa.me/' + info.attendance.whatsappNumber + '?text=' + encodeURIComponent(message)
}

// El calendario usa la fecha del lugar de la fiesta, incluso si quien lo ve vive en otra zona.
export function calendarDays({ year, monthIndex }) {
  const offset = new Date(Date.UTC(Number(year), monthIndex, 1)).getUTCDay()
  const total = new Date(Date.UTC(Number(year), monthIndex + 1, 0)).getUTCDate()
  return [...Array(offset).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]
}
