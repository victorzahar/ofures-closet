import {
  MAP_URL,
  OPENING_HOURS,
  SITE_DESCRIPTION,
  SITE_IMAGE,
  SITE_NAME,
  SITE_URL,
  STORE_ADDRESS,
} from '@/lib/site'
import { WHATSAPP_NUMBER } from '@/lib/shop'

export function StructuredData() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ClothingStore',
    '@id': `${SITE_URL}/#store`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}${SITE_IMAGE}`,
    description: SITE_DESCRIPTION,
    telephone: `+${WHATSAPP_NUMBER}`,
    hasMap: MAP_URL,
    address: {
      '@type': 'PostalAddress',
      ...STORE_ADDRESS,
    },
    areaServed: {
      '@type': 'City',
      name: 'Benin City',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: OPENING_HOURS.days,
        opens: OPENING_HOURS.opens,
        closes: OPENING_HOURS.closes,
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
  )
}
