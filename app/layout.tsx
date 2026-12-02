import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'

import { AOSProvider } from '@/components/aos-provider'
import { PicksBar } from '@/components/picks-bar'
import { PwaRegister } from '@/components/pwa-register'
import { ChatWidget } from '@/components/sections/chat-widget'
import { SiteHeader } from '@/components/sections/site-header'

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
  title: "Ofure's Closet | Clothing Boutique in Akpakpava, Benin City",
  description:
    "Stylish clothes from Ofure's Closet, a friendly clothing boutique in Akpakpava, Benin City, Nigeria.",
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
