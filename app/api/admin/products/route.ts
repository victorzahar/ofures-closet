import { NextResponse } from 'next/server'

import { isAdminAuthenticated } from '@/lib/admin-auth'
import {
  ContentStoreError,
  contentStoreMode,
  readTextFile,
  writeTextFile,
} from '@/lib/content-store'
import { validateProducts } from '@/lib/product-validation'
import { products } from '@/lib/products'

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
    const text = await readTextFile('data/products.json')
    if (!text) {
      return NextResponse.json({
        products,
        mode: contentStoreMode(),
      })
    }

    const parsed: unknown = JSON.parse(text)
    const checked = validateProducts(parsed)
    if (!checked.ok) {
      return NextResponse.json(
        { error: `The saved products file is invalid: ${checked.error}` },
        { status: 500 },
      )
    }

    return NextResponse.json({
      products: checked.products,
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

  let body: { products?: unknown }
  try {
    body = (await request.json()) as { products?: unknown }
  } catch {
    return NextResponse.json({ error: 'Send the product list.' }, { status: 400 })
  }

  const checked = validateProducts(body.products)
  if (!checked.ok) {
    return NextResponse.json({ error: checked.error }, { status: 400 })
  }

  try {
    await writeTextFile(
      'data/products.json',
      `${JSON.stringify(checked.products, null, 2)}\n`,
      'Admin: update shop products',
    )
    return NextResponse.json({
      ok: true,
      products: checked.products,
      mode: contentStoreMode(),
    })
  } catch (error) {
    return failure(error)
  }
}
