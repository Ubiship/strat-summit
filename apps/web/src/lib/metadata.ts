import { type Metadata } from 'next'

import { site } from '@/lib/site'

/**
 * A page's metadata with matching link-preview text. Next.js does not copy a
 * page's title or description into og:/twitter: tags, so without this every
 * page shared the layout's generic preview (and its homepage og:url).
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string
  description: string
  path: string
  image?: string
}): Metadata {
  const previewTitle = `${title} - ${site.shortName}`
  const images = image
    ? [{ url: image, alt: title }]
    : [{ url: site.ogImage, width: 1200, height: 630, alt: site.shortName }]

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: previewTitle,
      description,
      url: path,
      siteName: site.shortName,
      images,
      locale: 'en_CA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: previewTitle,
      description,
      images: images.map((i) => i.url),
    },
  }
}
