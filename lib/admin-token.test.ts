import { afterEach, describe, expect, it } from 'vitest'

import {
  checkAdminPassword,
  createAdminToken,
  verifyAdminToken,
} from '@/lib/admin-token'

const originalPassword = process.env.ADMIN_PASSWORD
const originalSecret = process.env.ADMIN_SESSION_SECRET

afterEach(() => {
  if (originalPassword === undefined) delete process.env.ADMIN_PASSWORD
  else process.env.ADMIN_PASSWORD = originalPassword

  if (originalSecret === undefined) delete process.env.ADMIN_SESSION_SECRET
  else process.env.ADMIN_SESSION_SECRET = originalSecret
})

describe('admin password', () => {
  it('accepts only the configured password', () => {
    process.env.ADMIN_PASSWORD = 'correct horse battery staple'
    expect(checkAdminPassword('correct horse battery staple')).toBe(true)
    expect(checkAdminPassword('wrong')).toBe(false)
  })

  it('fails safely when no password is configured', () => {
    delete process.env.ADMIN_PASSWORD
    expect(checkAdminPassword('anything')).toBe(false)
  })
})

describe('admin session token', () => {
  it('accepts a fresh token and rejects a tampered one', () => {
    process.env.ADMIN_SESSION_SECRET = 'a long test secret'
    const token = createAdminToken(1_000_000)
    expect(token).toBeTruthy()
    expect(verifyAdminToken(token!, 1_000_001)).toBe(true)
    expect(verifyAdminToken(`${token}x`, 1_000_001)).toBe(false)
  })

  it('rejects an expired token', () => {
    process.env.ADMIN_SESSION_SECRET = 'a long test secret'
    const token = createAdminToken(1_000_000)
    expect(verifyAdminToken(token!, 1_000_000 + 9 * 60 * 60 * 1000)).toBe(false)
  })

  it('rejects malformed tokens and missing configuration', () => {
    process.env.ADMIN_SESSION_SECRET = 'a long test secret'
    expect(verifyAdminToken('not-a-token')).toBe(false)

    delete process.env.ADMIN_SESSION_SECRET
    delete process.env.ADMIN_PASSWORD
    expect(createAdminToken()).toBeNull()
    expect(verifyAdminToken('123.abc')).toBe(false)
  })
})
