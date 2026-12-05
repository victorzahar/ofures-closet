import { NextResponse } from 'next/server'

import { isAdminAuthenticated } from '@/lib/admin-auth'
import {
  ContentStoreError,
  storeProductImage,
} from '@/lib/content-store'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Sign in first.' }, { status: 401 })
  }

  let fileName = ''
  let dataUrl = ''
  try {
    const body = (await request.json()) as {
      fileName?: unknown
      dataUrl?: unknown
    }
    fileName = typeof body.fileName === 'string' ? body.fileName : ''
    dataUrl = typeof body.dataUrl === 'string' ? body.dataUrl : ''
  } catch {
    return NextResponse.json({ error: 'Send an image.' }, { status: 400 })
  }

  const match = /^data:(image\/(?:webp|jpeg|png));base64,([A-Za-z0-9+/=]+)$/.exec(
    dataUrl,
  )
  if (!match) {
    return NextResponse.json(
      { error: 'Use a WebP, JPEG or PNG image.' },
      { status: 400 },
    )
  }

  try {
    const image = await storeProductImage(fileName, match[1], match[2])
    return NextResponse.json({ ok: true, image })
  } catch (error) {
    if (error instanceof ContentStoreError) {
      return NextResponse.json({ error: error.message }, { status: error.status })
    }
    console.error(error)
    return NextResponse.json(
      { error: 'The image could not be saved.' },
      { status: 500 },
    )
  }
}
