import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'

import { AOSProvider } from '@/components/aos-provider'
import { PicksBar } from '@/components/picks-bar'
import { PwaRegister } from '@/components/pwa-register'
import { ChatWidget } from '@/components/sections/chat-widget'
import { SiteHeader } from '@/components/sections/site-header'
import { StructuredData } from '@/components/structured-data'
import {
  SITE_DESCRIPTION,
  SITE_IMAGE,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: '600',
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Clothing Boutique in Akpakpava, Benin City`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Ofure's Closet",
    'clothing boutique Benin City',
    'Akpakpava Road',
    "women's clothing Nigeria",
    'Ankara dresses Benin City',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: '/',
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Clothing Boutique in Akpakpava, Benin City`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: SITE_IMAGE,
        alt: "AI-generated illustration for Ofure's Closet",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Clothing Boutique in Akpakpava, Benin City`,
    description: SITE_DESCRIPTION,
    images: [SITE_IMAGE],
  },
  robots: { index: true, follow: true },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <StructuredData />
        <AOSProvider>
          <SiteHeader />
          <div className="pt-16">{children}</div>
        </AOSProvider>
        <PicksBar />
        <ChatWidget />
        <PwaRegister />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
