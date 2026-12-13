import clsx from 'clsx'
import { type Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Band } from '@/components/Band'
import { Button } from '@/components/Button'
import { CardLinkCover, cardClasses } from '@/components/Card'
import { Container } from '@/components/Container'
import { CtaPanel } from '@/components/CtaPanel'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { RootLayout } from '@/components/RootLayout'
import { SectionHead } from '@/components/SectionHead'
import {
  categoryMetadata,
  getCategories,
  getGuidesByCategory,
  type GuideCategory,
} from '@/lib/content'
import { formatDate } from '@/lib/formatDate'
import { pageMetadata } from '@/lib/metadata'

type Props = {
  params: Promise<{ category: string }>
}

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((category) => ({
    category,
  }))
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const category = params.category as GuideCategory

  const meta = categoryMetadata[category]
  if (!meta) {
    return {
      title: 'Category Not Found',
    }
  }

  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/mount-washington/category/${category}`,
  })
}

export default async function CategoryPage(props: Props) {
  const params = await props.params
  const category = params.category as GuideCategory

  const meta = categoryMetadata[category]
  if (!meta) {
    notFound()
  }

  const guides = await getGuidesByCategory(category)

  return (
    <RootLayout>
      {/* Hero Section */}
      <Band>
        <Container>
          <FadeIn>
            <div className="mx-auto max-w-3xl">
              <Link
                href="/mount-washington"
                className="inline-flex items-center gap-2 text-[0.9375rem] font-bold text-warm-muted transition hover:text-forest-warm"
              >
                <span aria-hidden="true" className="text-base">
                  ←
                </span>
                Back to all guides
              </Link>
              <h1 className="mt-6 type-display text-[clamp(3.5rem,8vw,6rem)] text-warm-ink">
                {meta.title}
              </h1>
              <p className="mt-6 text-[1.25rem]/[1.6] text-warm-muted">
                {meta.description}
              </p>
            </div>
          </FadeIn>
        </Container>
      </Band>

      {/* Guides List */}
      <Band>
        <Container>
          {guides.length === 0 ? (
            <FadeIn className="py-12 text-center">
              <p className="text-[1.1875rem] text-warm-muted">
                No guides available in this category yet. Check back soon for
                new content!
              </p>
            </FadeIn>
          ) : (
            <>
              <SectionHead title={`${guides.length} guide${guides.length !== 1 ? 's' : ''}`}>
                <p>
                  Explore our curated collection of guides to help you make the
                  most of your Mount Washington experience.
                </p>
              </SectionHead>

              <FadeInStagger className="mt-12 grid gap-8 split:grid-cols-2">
                {guides.map((guide) => (
                  <FadeIn
                    key={guide.slug}
                    className={clsx(
                      cardClasses({ linked: true }),
                      'flex flex-col p-8 split:p-10',
                    )}
                  >
                    <div className="mb-3 flex items-center gap-3 text-sm text-warm-muted">
                      <time dateTime={guide.publishedAt}>
                        {formatDate(guide.publishedAt)}
                      </time>
                      <span>·</span>
                      <span>{guide.author}</span>
                    </div>
                    <h3 className="type-display text-[clamp(1.75rem,3vw,2.25rem)] text-warm-ink">
                      {guide.title}
                    </h3>
                    <p className="mt-4 flex-auto text-[1.0625rem]/[1.5] text-warm-muted">
                      {guide.description}
                    </p>
                    <Link
                      href={`/mount-washington/${guide.slug}`}
                      className="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-bold text-forest-warm transition hover:text-forest-deep"
                    >
                      Read guide
                      <span aria-hidden="true" className="text-base">
                        →
                      </span>
                      <CardLinkCover />
                    </Link>
                  </FadeIn>
                ))}
              </FadeInStagger>
            </>
          )}
        </Container>
      </Band>

      {/* CTA Section */}
      <CtaPanel
        title="Ready for your mountain adventure?"
        actions={
          <Button href="/stays" tone="forest" arrow>
            View Properties
          </Button>
        }
      >
        <p>
          Browse our vacation rentals and start planning your perfect Mount
          Washington getaway.
        </p>
      </CtaPanel>
    </RootLayout>
  )
}
