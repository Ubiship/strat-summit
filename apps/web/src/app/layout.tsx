import { type Metadata } from 'next'
import { Fraunces, Outfit } from 'next/font/google'

import { MotionProvider } from '@/components/MotionProvider'
import { site } from '@/lib/site'
import '@/styles/tailwind.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  axes: ['SOFT', 'WONK', 'opsz'],
  variable: '--font-fraunces',
})

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    template: `%s - ${site.shortName}`,
    default: `${site.shortName} - Mount Washington Vacation Rentals`,
  },
  description: site.description,
  icons: {
    icon: site.logos.icon,
    apple: site.logos.icon,
  },
  openGraph: {
    title: site.shortName,
    description: site.description,
    url: site.url,
    siteName: site.shortName,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.shortName }],
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.shortName,
    description: site.description,
    images: [site.ogImage],
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${outfit.variable} h-full bg-white text-base antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans font-medium text-warm-ink">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
