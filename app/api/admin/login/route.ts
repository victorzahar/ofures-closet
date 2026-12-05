import { NextResponse } from 'next/server'

import {
  ADMIN_COOKIE,
  SESSION_SECONDS,
  adminPasswordIsSet,
  checkAdminPassword,
  createAdminToken,
} from '@/lib/admin-token'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  if (!adminPasswordIsSet()) {
    return NextResponse.json(
      {
        error:
          'Admin login is not set up. Add ADMIN_PASSWORD and ADMIN_SESSION_SECRET in Vercel.',
      },
      { status: 503 },
    )
  }

  let password = ''
  try {
    const body = (await request.json()) as { password?: unknown }
    password = typeof body.password === 'string' ? body.password : ''
  } catch {
    return NextResponse.json({ error: 'Send a password.' }, { status: 400 })
  }

  if (!checkAdminPassword(password)) {
    return NextResponse.json({ error: 'That password is not correct.' }, { status: 401 })
  }

  const token = createAdminToken()
  if (!token) {
    return NextResponse.json(
      { error: 'Admin sessions are not set up. Add ADMIN_SESSION_SECRET in Vercel.' },
      { status: 503 },
    )
  }

  const response = NextResponse.json({ ok: true })
  response.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_SECONDS,
  })
  response.headers.set('Cache-Control', 'no-store')
  return response
}
