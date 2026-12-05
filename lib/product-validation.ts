import { containsBlockedShopClaim } from '@/lib/content-guard'
import {
  productColours,
  productStyles,
  productTypes,
  type ColourSlug,
  type Product,
  type StyleSlug,
  type TypeSlug,
} from '@/lib/products'

const styleSlugs = new Set(productStyles.map((option) => option.slug))
const typeSlugs = new Set(productTypes.map((option) => option.slug))
const colourSlugs = new Set(productColours.map((option) => option.slug))

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export type ProductValidationResult =
  | { ok: true; products: Product[] }
  | { ok: false; error: string }

function text(value: unknown, field: string, max: number): string {
  if (typeof value !== 'string') {
    throw new Error(`${field} must be text.`)
  }

  const trimmed = value.trim()
  if (!trimmed) throw new Error(`${field} cannot be empty.`)
  if (trimmed.length > max) {
    throw new Error(`${field} must be ${max} characters or fewer.`)
  }

  return trimmed
}

export function validateProducts(value: unknown): ProductValidationResult {
  if (!Array.isArray(value)) {
    return { ok: false, error: 'Products must be a list.' }
  }
  if (value.length > 100) {
    return { ok: false, error: 'Keep the shop to 100 pieces or fewer.' }
  }

  const products: Product[] = []
  const ids = new Set<string>()

  try {
    value.forEach((entry, index) => {
      const position = `Piece ${index + 1}`
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
        throw new Error(`${position} is not a product.`)
      }

      const item = entry as Record<string, unknown>
      const id = text(item.id, `${position} ID`, 80)
      const name = text(item.name, `${position} name`, 100)
      const description = text(item.description, `${position} description`, 400)
      const image = text(item.image, `${position} image`, 500)
      const style = text(item.style, `${position} style`, 40)
      const type = text(item.type, `${position} type`, 40)
      const colour = text(item.colour, `${position} colour`, 40)

      if (!idPattern.test(id)) {
        throw new Error(
          `${position} ID must use lowercase letters, numbers and single hyphens.`,
        )
      }
      if (ids.has(id)) throw new Error(`The ID "${id}" is used twice.`)
      ids.add(id)

      if (!image.startsWith('/images/') && !image.startsWith('https://')) {
        throw new Error(`${position} image must be under /images/ or a https link.`)
      }
      if (!styleSlugs.has(style as StyleSlug)) {
        throw new Error(`${position} has an unknown style.`)
      }
      if (!typeSlugs.has(type as TypeSlug)) {
        throw new Error(`${position} has an unknown type.`)
      }
      if (!colourSlugs.has(colour as ColourSlug)) {
        throw new Error(`${position} has an unknown colour.`)
      }
      if (containsBlockedShopClaim(`${name} ${description}`)) {
        throw new Error(
          `${position} mentions a price or stock. The never rule says the site never does that.`,
        )
      }

      products.push({
        id,
        name,
        description,
        image,
        style: style as StyleSlug,
        type: type as TypeSlug,
        colour: colour as ColourSlug,
      })
    })
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Products could not be checked.',
    }
  }

  return { ok: true, products }
}
