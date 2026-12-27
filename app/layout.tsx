import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, DM_Serif_Display, Caveat } from 'next/font/google'
import { Providers } from '@/components/Providers'
import { SiteSplash, splashScript } from '@/components/SiteSplash'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-caveat',
  display: 'swap',
})

export const metadata: Metadata = {
  // Resolves relative Open Graph image paths (e.g. blog covers) to the live domain
  metadataBase: new URL('https://etsfoods.co.in'),
  title: 'ETSFoods – Premium Indian Makhana',
  description: 'Premium Indian makhana sourced from trusted farms. Natural, nutritious and delicious fox nuts from ETS Foods, Patna.',
  openGraph: {
    title: 'ETSFoods – Premium Indian Makhana',
    description: 'Pure and premium makhana for everyday healthy living.',
    type: 'website',
  },
  generator: 'v0.app',
  // ETSFoods mark (leaves + "ETS") on a white tile, so it reads on light and dark tabs
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      // Opening a page starts at its top at once; in-page jumps still scroll smoothly
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${dmSerifDisplay.variable} ${caveat.variable}`}
      // The splash script sets data-splash before React hydrates
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
      </head>
      <body className="antialiased">
        <SiteSplash />
        <Providers>
          {children}
        </Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
