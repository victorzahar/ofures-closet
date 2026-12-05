import { WHATSAPP_NUMBER } from '@/lib/shop'

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://ofure-closet.vercel.app'
).replace(/\/$/, '')

export const SITE_NAME = "Ofure's Closet"

export const SITE_DESCRIPTION =
  "Stylish clothes from Ofure's Closet, a friendly clothing boutique on Akpakpava Road, Benin City, Nigeria."

export const SITE_IMAGE = '/images/hero.jpg'

export const STORE_ADDRESS = {
  streetAddress: 'Akpakpava Road',
  addressLocality: 'Benin City',
  addressRegion: 'Edo State',
  addressCountry: 'NG',
}

export const OPENING_HOURS = {
  days: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ],
  opens: '09:00',
  closes: '18:00',
}

export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Akpakpava%20Road%20Benin%20City'

export const PHONE_URL = `tel:+${WHATSAPP_NUMBER}`
