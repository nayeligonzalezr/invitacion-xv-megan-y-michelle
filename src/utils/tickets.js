import { publicKey } from '../config/publicKey.js'

const invalid = { status: 'invalid' }

function folio(bytes) {
  return Array.from(bytes.subarray(0, 6), b => b.toString(16).padStart(2, '0')).join('').toUpperCase()
}

async function readCatalog() {
  if (globalThis.__XV_PASES__) return globalThis.__XV_PASES__
  // En la versión web, la lista solo se descarga si la URL contiene un pase corto.
  const response = await fetch('./pases-v2.json', { referrerPolicy: 'no-referrer' })
  if (!response.ok) throw Error('No se pudo leer la lista pública de huellas.')
  return response.json()
}

async function shortPass(token) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token)))
  const hash = btoa(String.fromCharCode(...bytes))
  const groups = await readCatalog()
  for (const [count, list] of Object.entries(groups)) {
    if (list.includes(hash)) return { id: folio(bytes), count: Number(count) }
  }
  return null
}

// Compatibilidad con los enlaces firmados que se enviaron antes de esta versión.
async function originalPass(token) {
  const raw = atob(token.replaceAll('-', '+').replaceAll('_', '/') + '=')
  if (btoa(raw).replaceAll('+', '-').replaceAll('/', '_').slice(0, -1) !== token) return null
  const bytes = Uint8Array.from(raw, c => c.charCodeAt(0))
  const payload = bytes.slice(0, 7)
  const key = await crypto.subtle.importKey('jwk', publicKey,
    { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
  const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' },
    key, bytes.subarray(7), payload)
  if (!ok || payload[6] < 1 || payload[6] > 99) return null
  return { id: folio(payload), count: payload[6] }
}

export async function getTicket(url, changes = {}) {
  const params = new URL(url).searchParams
  if (!params.has('p')) return { status: 'general' }
  const token = params.get('p')
  if (params.getAll('p').length !== 1) return invalid
  try {
    let result
    if (/^[a-zA-Z0-9]{12}$/.test(token)) result = await shortPass(token)
    else if (/^[a-zA-Z0-9_-]{95}$/.test(token)) result = await originalPass(token)
    if (!result) return invalid
    const { id } = result
    const count = Object.hasOwn(changes, id) ? changes[id] : result.count
    if (count === 0) return { status: 'cancelled', id }
    if (!Number.isInteger(count) || count < 1 || count > 99) return { status: 'error', id }
    return { status: 'valid', id, count }
  } catch {
    return { status: 'error' }
  }
}
