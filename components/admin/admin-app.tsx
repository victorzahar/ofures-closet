'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'

import {
  productColours,
  productStyles,
  productTypes,
  type ColourSlug,
  type Product,
  type StyleSlug,
  type TypeSlug,
} from '@/lib/products'
import type { Testimonial } from '@/lib/testimonials'
import { cn } from '@/lib/utils'

import { prepareImage } from './image-file'

type Mode = 'github' | 'local' | 'unconfigured'
type Status = { kind: 'success' | 'error' | 'info'; text: string } | null

const inputClass =
  'w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

const buttonClass =
  'inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60'

const primaryButton = cn(
  buttonClass,
  'bg-primary text-primary-foreground hover:bg-primary/80',
)
const secondaryButton = cn(
  buttonClass,
  'border border-foreground bg-background text-foreground hover:bg-muted',
)

async function responseJson(response: Response) {
  const data = (await response.json().catch(() => ({}))) as {
    error?: string
    [key: string]: unknown
  }
  if (!response.ok) throw new Error(data.error || 'Something went wrong.')
  return data
}

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {hint ? (
        <span className="mt-0.5 block text-xs text-muted-foreground">{hint}</span>
      ) : null}
      <span className="mt-2 block">{children}</span>
    </label>
  )
}

function ModeNotice({ mode }: { mode: Mode }) {
  if (mode === 'github') {
    return (
      <p className="mt-4 rounded-2xl bg-muted px-4 py-3 text-sm leading-relaxed text-muted-foreground">
        Saving writes a commit to GitHub. The live site updates when Vercel
        finishes the next deploy, usually in about a minute.
      </p>
    )
  }
  if (mode === 'local') {
    return (
      <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
        Local mode: changes save to the files in this project, not the live
        site. Add <code>GITHUB_CONTENT_TOKEN</code> in Vercel to edit the live
        shop.
      </p>
    )
  }
  return (
    <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
      Editing is not set up on this deployment yet. Add{' '}
      <code>ADMIN_PASSWORD</code>, <code>ADMIN_SESSION_SECRET</code> and{' '}
      <code>GITHUB_CONTENT_TOKEN</code> in Vercel.
    </p>
  )
}

export function AdminApp() {
  const [checking, setChecking] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [mode, setMode] = useState<Mode>('unconfigured')
  const [tab, setTab] = useState<'products' | 'testimonials'>('products')
  const [status, setStatus] = useState<Status>(null)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState<number | null>(null)
  const [previews, setPreviews] = useState<Record<string, string>>({})

  async function loadContent() {
    const [productResponse, testimonialResponse] = await Promise.all([
      fetch('/api/admin/products', { cache: 'no-store' }),
      fetch('/api/admin/testimonials', { cache: 'no-store' }),
    ])

    if (productResponse.status === 401 || testimonialResponse.status === 401) {
      setAuthenticated(false)
      return
    }

    const [productData, testimonialData] = await Promise.all([
      responseJson(productResponse),
      responseJson(testimonialResponse),
    ])

    setProducts(productData.products as Product[])
    setTestimonials(testimonialData.testimonials as Testimonial[])
    setMode((productData.mode ?? testimonialData.mode ?? 'unconfigured') as Mode)
    setPreviews({})
    setAuthenticated(true)
  }

  useEffect(() => {
    loadContent()
      .catch((error: unknown) => {
        setStatus({
          kind: 'error',
          text: error instanceof Error ? error.message : 'Could not load the shop.',
        })
      })
      .finally(() => setChecking(false))
    // Load once when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setStatus(null)

    try {
      await responseJson(
        await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password }),
        }),
      )
      setPassword('')
      await loadContent()
      setStatus({ kind: 'success', text: 'Signed in.' })
    } catch (error) {
      setStatus({
        kind: 'error',
        text: error instanceof Error ? error.message : 'Could not sign in.',
      })
    } finally {
      setSaving(false)
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    setAuthenticated(false)
    setProducts([])
    setTestimonials([])
    setStatus({ kind: 'info', text: 'Signed out.' })
  }

  async function saveProducts() {
    setSaving(true)
    setStatus(null)
    try {
      const data = await responseJson(
        await fetch('/api/admin/products', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ products }),
        }),
      )
      setProducts(data.products as Product[])
      setPreviews({})
      setStatus({
        kind: 'success',
        text:
          mode === 'github'
            ? 'Products saved. The live site will update after the next deploy.'
            : 'Products saved to the local project files.',
      })
    } catch (error) {
      setStatus({
        kind: 'error',
        text: error instanceof Error ? error.message : 'Could not save products.',
      })
    } finally {
      setSaving(false)
    }
  }

  async function saveTestimonials() {
    setSaving(true)
    setStatus(null)
    try {
      const data = await responseJson(
        await fetch('/api/admin/testimonials', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ testimonials }),
        }),
      )
      setTestimonials(data.testimonials as Testimonial[])
      setStatus({
        kind: 'success',
        text:
          mode === 'github'
            ? 'Testimonials saved. The live site will update after the next deploy.'
            : 'Testimonials saved to the local project files.',
      })
    } catch (error) {
      setStatus({
        kind: 'error',
        text:
          error instanceof Error ? error.message : 'Could not save testimonials.',
      })
    } finally {
      setSaving(false)
    }
  }

  function updateProduct(index: number, patch: Partial<Product>) {
    setProducts((current) =>
      current.map((product, position) =>
        position === index ? { ...product, ...patch } : product,
      ),
    )
  }

  function addProduct() {
    const id = `new-piece-${Date.now()}`
    setProducts((current) => [
      ...current,
      {
        id,
        name: 'New piece',
        description: '',
        image: '',
        style: 'everyday',
        type: 'dresses',
        colour: 'black',
      },
    ])
  }

  function removeProduct(index: number) {
    if (!window.confirm('Remove this piece from the shop?')) return
    setProducts((current) => current.filter((_, position) => position !== index))
  }

  async function uploadImage(index: number, file: File) {
    setUploading(index)
    setStatus(null)
    try {
      const dataUrl = await prepareImage(file)
      const data = await responseJson(
        await fetch('/api/admin/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: products[index]?.id || products[index]?.name || 'product',
            dataUrl,
          }),
        }),
      )
      const product = products[index]
      updateProduct(index, { image: data.image as string })
      if (product) {
        setPreviews((current) => ({ ...current, [product.id]: dataUrl }))
      }
      setStatus({ kind: 'success', text: 'Image uploaded. Remember to save.' })
    } catch (error) {
      setStatus({
        kind: 'error',
        text: error instanceof Error ? error.message : 'Could not upload the image.',
      })
    } finally {
      setUploading(null)
    }
  }

  function updateTestimonial(index: number, patch: Partial<Testimonial>) {
    setTestimonials((current) =>
      current.map((testimonial, position) =>
        position === index ? { ...testimonial, ...patch } : testimonial,
      ),
    )
  }

  function addTestimonial() {
    setTestimonials((current) => [
      ...current,
      {
        id: `customer-${Date.now()}`,
        quote: '',
        name: '',
        location: '',
        approved: false,
      },
    ])
  }

  function removeTestimonial(index: number) {
    if (!window.confirm('Remove this testimonial?')) return
    setTestimonials((current) =>
      current.filter((_, position) => position !== index),
    )
  }

  if (checking) {
    return (
      <main className="mx-auto w-full max-w-xl px-3 py-16 sm:px-5">
        <p className="text-sm text-muted-foreground">Checking sign-in…</p>
      </main>
    )
  }

  if (!authenticated) {
    return (
      <main className="mx-auto w-full max-w-md px-3 py-16 sm:px-5">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-muted-foreground transition hover:text-foreground"
        >
          ← Back to the shop
        </Link>
        <div className="mt-6 rounded-3xl border border-border p-6 sm:p-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Shop admin
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Sign in to edit the shop pieces and customer testimonials.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <Field label="Password">
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
                className={inputClass}
              />
            </Field>
            <button
              type="submit"
              disabled={saving}
              className={cn(primaryButton, 'w-full')}
            >
              {saving ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          {status ? (
            <p
              role="status"
              className={cn(
                'mt-4 rounded-2xl px-4 py-3 text-sm leading-relaxed',
                status.kind === 'error'
                  ? 'bg-red-50 text-red-900'
                  : 'bg-muted text-muted-foreground',
              )}
            >
              {status.text}
            </p>
          ) : null}
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-3 pb-24 pt-10 sm:px-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/"
            className="inline-flex items-center text-sm text-muted-foreground transition hover:text-foreground"
          >
            ← Back to the shop
          </Link>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Shop admin
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Edit pieces and approved customer testimonials. Nothing here adds a
            price, size or stock claim to the site.
          </p>
        </div>
        <button type="button" onClick={handleLogout} className={secondaryButton}>
          Sign out
        </button>
      </div>

      <ModeNotice mode={mode} />

      {status ? (
        <p
          role="status"
          className={cn(
            'mt-4 rounded-2xl px-4 py-3 text-sm leading-relaxed',
            status.kind === 'error'
              ? 'bg-red-50 text-red-900'
              : status.kind === 'success'
                ? 'bg-emerald-50 text-emerald-900'
                : 'bg-muted text-muted-foreground',
          )}
        >
          {status.text}
        </p>
      ) : null}

      <div className="mt-6 flex gap-2 border-b border-border">
        {(
          [
            ['products', `Pieces (${products.length})`],
            ['testimonials', `Testimonials (${testimonials.length})`],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setTab(value)
              setStatus(null)
            }}
            className={cn(
              '-mb-px border-b-2 px-3 py-3 text-sm font-medium transition-colors',
              tab === value
                ? 'border-foreground text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'products' ? (
        <section className="mt-6" aria-label="Products">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              Open a piece to edit it. New pieces need a name, description and
              image before they can be saved.
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={addProduct} className={secondaryButton}>
                Add piece
              </button>
              <button
                type="button"
                onClick={saveProducts}
                disabled={saving || mode === 'unconfigured'}
                className={primaryButton}
              >
                {saving ? 'Saving…' : 'Save pieces'}
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {products.map((product, index) => (
              <details
                key={`${index}-${product.id}`}
                className="rounded-2xl border border-border bg-background"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 p-4">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-muted">
                    {previews[product.id] || product.image ? (
                      <Image
                        src={previews[product.id] || product.image}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-[10px] text-muted-foreground">
                        No image
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-foreground">
                      {product.name || 'Untitled piece'}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {product.id} · {product.type.replaceAll('-', ' ')} ·{' '}
                      {product.style.replaceAll('-', ' ')}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground">Edit</span>
                </summary>

                <div className="grid gap-4 border-t border-border p-4 sm:grid-cols-2">
                  <Field label="Name">
                    <input
                      value={product.name}
                      onChange={(event) =>
                        updateProduct(index, { name: event.target.value })
                      }
                      className={inputClass}
                    />
                  </Field>
                  <Field label="ID" hint="Lowercase letters, numbers and hyphens.">
                    <input
                      value={product.id}
                      onChange={(event) =>
                        updateProduct(index, { id: event.target.value })
                      }
                      className={inputClass}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <Field label="Description">
                      <textarea
                        value={product.description}
                        onChange={(event) =>
                          updateProduct(index, { description: event.target.value })
                        }
                        rows={3}
                        className={inputClass}
                      />
                    </Field>
                  </div>

                  <Field label="Style">
                    <select
                      value={product.style}
                      onChange={(event) =>
                        updateProduct(index, {
                          style: event.target.value as StyleSlug,
                        })
                      }
                      className={inputClass}
                    >
                      {productStyles.map((option) => (
                        <option key={option.slug} value={option.slug}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Type">
                    <select
                      value={product.type}
                      onChange={(event) =>
                        updateProduct(index, {
                          type: event.target.value as TypeSlug,
                        })
                      }
                      className={inputClass}
                    >
                      {productTypes.map((option) => (
                        <option key={option.slug} value={option.slug}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Colour">
                    <select
                      value={product.colour}
                      onChange={(event) =>
                        updateProduct(index, {
                          colour: event.target.value as ColourSlug,
                        })
                      }
                      className={inputClass}
                    >
                      {productColours.map((option) => (
                        <option key={option.slug} value={option.slug}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Image path">
                    <input
                      value={product.image}
                      onChange={(event) =>
                        updateProduct(index, { image: event.target.value })
                      }
                      placeholder="/images/piece.webp"
                      className={inputClass}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <Field
                      label="Replace image"
                      hint="The browser resizes it to 800px wide WebP."
                    >
                      <input
                        type="file"
                        accept="image/webp,image/jpeg,image/png"
                        disabled={uploading === index}
                        onChange={(event) => {
                          const file = event.target.files?.[0]
                          event.currentTarget.value = ''
                          if (file) void uploadImage(index, file)
                        }}
                        className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-full file:border-0 file:bg-muted file:px-4 file:py-2 file:text-sm file:font-medium file:text-foreground"
                      />
                    </Field>
                    {uploading === index ? (
                      <p className="mt-2 text-sm text-muted-foreground">
                        Uploading…
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="button"
                      onClick={() => removeProduct(index)}
                      className="inline-flex min-h-10 items-center rounded-full border border-red-200 px-4 text-sm font-medium text-red-800 transition-colors hover:bg-red-50"
                    >
                      Remove piece
                    </button>
                  </div>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={saveProducts}
              disabled={saving || mode === 'unconfigured'}
              className={primaryButton}
            >
              {saving ? 'Saving…' : 'Save pieces'}
            </button>
          </div>
        </section>
      ) : (
        <section className="mt-6" aria-label="Testimonials">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Only publish a quote when the customer has given permission. The
              site never invents a testimonial: unticked entries stay hidden.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={addTestimonial}
                className={secondaryButton}
              >
                Add testimonial
              </button>
              <button
                type="button"
                onClick={saveTestimonials}
                disabled={saving || mode === 'unconfigured'}
                className={primaryButton}
              >
                {saving ? 'Saving…' : 'Save testimonials'}
              </button>
            </div>
          </div>

          {testimonials.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-border px-6 py-10 text-center">
              <p className="text-sm text-muted-foreground">
                No testimonials yet. Add one only after the customer agrees.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {testimonials.map((testimonial, index) => (
                <div
                  key={`${index}-${testimonial.id}`}
                  className="rounded-2xl border border-border p-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Field label="Quote">
                        <textarea
                          value={testimonial.quote}
                          onChange={(event) =>
                            updateTestimonial(index, {
                              quote: event.target.value,
                            })
                          }
                          rows={3}
                          className={inputClass}
                        />
                      </Field>
                    </div>
                    <Field label="Customer name">
                      <input
                        value={testimonial.name}
                        onChange={(event) =>
                          updateTestimonial(index, { name: event.target.value })
                        }
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Location">
                      <input
                        value={testimonial.location}
                        onChange={(event) =>
                          updateTestimonial(index, {
                            location: event.target.value,
                          })
                        }
                        placeholder="Benin City"
                        className={inputClass}
                      />
                    </Field>
                    <Field label="ID" hint="Lowercase letters, numbers and hyphens.">
                      <input
                        value={testimonial.id}
                        onChange={(event) =>
                          updateTestimonial(index, { id: event.target.value })
                        }
                        className={inputClass}
                      />
                    </Field>
                    <label className="flex min-h-11 items-center gap-3 self-end text-sm text-foreground">
                      <input
                        type="checkbox"
                        checked={testimonial.approved}
                        onChange={(event) =>
                          updateTestimonial(index, {
                            approved: event.target.checked,
                          })
                        }
                        className="size-5 rounded border-border"
                      />
                      Approved by the customer
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeTestimonial(index)}
                    className="mt-3 inline-flex min-h-10 items-center rounded-full border border-red-200 px-4 text-sm font-medium text-red-800 transition-colors hover:bg-red-50"
                  >
                    Remove testimonial
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={saveTestimonials}
              disabled={saving || mode === 'unconfigured'}
              className={primaryButton}
            >
              {saving ? 'Saving…' : 'Save testimonials'}
            </button>
          </div>
        </section>
      )}
    </main>
  )
}
