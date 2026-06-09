import { site } from '~/data/site'
import type { Faq } from '~/types'

interface PageSeoOptions {
  title: string
  description: string
  /** Unsplash photo id used for the social share image */
  ogImageId?: string
  path?: string
}

/**
 * Sets title, meta description and OpenGraph / Twitter card tags for a page.
 */
export function usePageSeo(options: PageSeoOptions) {
  const { title, description, ogImageId, path } = options
  const url = path ? `${site.url}${path}` : undefined

  const ogImage = ogImageId
    ? `https://images.unsplash.com/${ogImageId}?auto=format&fit=crop&w=1200&h=630&q=80`
    : undefined

  useSeoMeta({
    title,
    description,
    ogType: 'website',
    ogSiteName: site.name,
    ogTitle: `${title} | ${site.name}`,
    ogDescription: description,
    ogUrl: url,
    ogImage,
    ogLocale: 'en_IE',
    twitterCard: 'summary_large_image',
    twitterTitle: `${title} | ${site.name}`,
    twitterDescription: description,
    twitterImage: ogImage,
  })
}

/**
 * Registers LocalBusiness / HomeAndConstructionBusiness JSON-LD for the brand.
 */
export function useBusinessSchema() {
  useSchemaOrg([
    defineLocalBusiness({
      '@type': ['LocalBusiness', 'HomeAndConstructionBusiness', 'ProfessionalService'],
      name: site.name,
      description:
        'Premium bathroom renovations across Dublin — beautiful designs, transparent fixed pricing and expert installation.',
      url: site.url,
      telephone: site.phoneHref.replace('tel:', ''),
      email: site.email,
      priceRange: '€€',
      image: `https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${site.address.line1}, ${site.address.line2}`,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: 'IE',
      },
      areaServed: 'Dublin, Ireland',
      openingHours: ['Mo-Fr 08:00-18:00', 'Sa 09:00-14:00'],
    }),
  ])
}

/**
 * Registers FAQPage JSON-LD for a set of questions/answers.
 */
export function useFaqSchema(faqs: Faq[]) {
  useSchemaOrg(
    faqs.map((faq) =>
      defineQuestion({
        name: faq.question,
        acceptedAnswer: faq.answer,
      }),
    ),
  )
}

/**
 * Registers BreadcrumbList JSON-LD.
 */
export function useBreadcrumbSchema(items: { name: string; item: string }[]) {
  useSchemaOrg([
    defineBreadcrumb({
      itemListElement: items.map((c) => ({ name: c.name, item: `${site.url}${c.item}` })),
    }),
  ])
}
