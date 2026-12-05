import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

export const ADMIN_COOKIE = 'ofure_admin'
export const SESSION_SECONDS = 8 * 60 * 60

function sessionSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    process.env.ADMIN_PASSWORD?.trim() ||
    ''
  )
}

function sign(value: string, secret: string) {
  return createHmac('sha256', secret).update(value).digest('hex')
}

function sameText(left: string, right: string) {
  const a = createHash('sha256').update(left).digest()
  const b = createHash('sha256').update(right).digest()
  return timingSafeEqual(a, b)
}

export function adminPasswordIsSet() {
  return Boolean(process.env.ADMIN_PASSWORD?.trim())
}

export function checkAdminPassword(value: string) {
  const expected = process.env.ADMIN_PASSWORD?.trim()
  if (!expected) return false
  return sameText(value, expected)
}

export function createAdminToken(now = Date.now()): string | null {
  const secret = sessionSecret()
  if (!secret) return null

  const expires = now + SESSION_SECONDS * 1000
  const payload = String(expires)
  return `${payload}.${sign(payload, secret)}`
}

export function verifyAdminToken(
  token: string | undefined,
  now = Date.now(),
): boolean {
  if (!token) return false

  const secret = sessionSecret()
  if (!secret) return false

  const [payload, signature] = token.split('.')
  if (!payload || !signature) return false

  const expires = Number(payload)
  if (!Number.isFinite(expires) || expires <= now) return false

  return sameText(signature, sign(payload, secret))
}
