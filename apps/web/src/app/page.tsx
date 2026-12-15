import { type Metadata } from 'next'

import { BookingInvitation } from '@/components/BookingInvitation'
import { ContentHub } from '@/components/ContentHub'
import { EntrySplash } from '@/components/EntrySplash'
import { FAQ } from '@/components/FAQ'
import { HeroWithSearch } from '@/components/HeroWithSearch'
import { MeetYourHosts } from '@/components/MeetYourHosts'
import { PropertyShowcase } from '@/components/PropertyShowcase'
import { ReviewCarousel } from '@/components/ReviewCarousel'
import { RootLayout } from '@/components/RootLayout'
import { WhyBookDirect } from '@/components/WhyBookDirect'
import { site } from '@/lib/site'

// Link-preview description matches the hero (components/HeroWithSearch); title is the brand name
const description =
  'Discover Mount Washington chalets and condos, thoughtfully prepared and hosted by a local team who know and love the mountain.'
const previewTitle = `${site.shortName} - Mount Washington Vacation Rentals`

export const metadata: Metadata = {
  description,
  alternates: { canonical: '/' },
  // The homepage is the link shared for bookings, so its preview leads with stays
  openGraph: {
    title: previewTitle,
    description,
    url: '/',
    siteName: site.shortName,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.shortName }],
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: previewTitle,
    description,
    images: [site.ogImage],
  },
}

export default function Home() {
  return (
    <>
      <EntrySplash />
      <RootLayout>
        <HeroWithSearch />
        <PropertyShowcase />
        <WhyBookDirect />
        <ReviewCarousel />
        <MeetYourHosts />
        <ContentHub />
        <FAQ />
        <BookingInvitation />
      </RootLayout>
    </>
  )
}
