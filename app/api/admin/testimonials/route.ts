import { NextResponse } from 'next/server'

import { isAdminAuthenticated } from '@/lib/admin-auth'
import {
  ContentStoreError,
  contentStoreMode,
  readTextFile,
  writeTextFile,
} from '@/lib/content-store'
import {
  validateTestimonials,
  type Testimonial,
} from '@/lib/testimonials'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function failure(error: unknown) {
  if (error instanceof ContentStoreError) {
    return NextResponse.json({ error: error.message }, { status: error.status })
  }
  console.error(error)
  return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Sign in first.' }, { status: 401 })
  }

  try {
    const text = await readTextFile('data/testimonials.json')
    if (!text) {
      return NextResponse.json({ testimonials: [], mode: contentStoreMode() })
    }

    const parsed: unknown = JSON.parse(text)
    const checked = validateTestimonials(parsed)
    if (!checked.ok) {
      return NextResponse.json(
        { error: `The saved testimonials file is invalid: ${checked.error}` },
        { status: 500 },
      )
    }

    return NextResponse.json({
      testimonials: checked.testimonials,
      mode: contentStoreMode(),
    })
  } catch (error) {
    return failure(error)
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Sign in first.' }, { status: 401 })
  }

  let body: { testimonials?: unknown }
  try {
    body = (await request.json()) as { testimonials?: unknown }
  } catch {
    return NextResponse.json(
      { error: 'Send the testimonial list.' },
      { status: 400 },
    )
  }

  const checked = validateTestimonials(body.testimonials)
  if (!checked.ok) {
    return NextResponse.json({ error: checked.error }, { status: 400 })
  }

  try {
    const testimonials: Testimonial[] = checked.testimonials
    await writeTextFile(
      'data/testimonials.json',
      `${JSON.stringify(testimonials, null, 2)}\n`,
      'Admin: update customer testimonials',
    )
    return NextResponse.json({
      ok: true,
      testimonials,
      mode: contentStoreMode(),
    })
  } catch (error) {
    return failure(error)
  }
}
