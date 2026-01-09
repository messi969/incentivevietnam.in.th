import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getServices, getServiceBySlug } from '@/lib/supabase'
import ServiceHero from '@/components/services/ServiceHero'
import ServiceIntro from '@/components/services/ServiceIntro'
import DynamicSections from '@/components/services/DynamicSections'
import ServiceSidebar from '@/components/services/ServiceSidebar'
import Breadcrumb from '@/components/ui/Breadcrumb'

export const revalidate = 3600 // Revalidate every hour

// Generate static paths
export async function generateStaticParams() {
  const services = await getServices()
  return services.map(service => ({
    slug: service.slug,
  }))
}

// Generate metadata
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = await getServiceBySlug(params.slug)

  if (!service) {
    return {
      title: 'Service Not Found',
    }
  }

  return {
    title: service.meta_title || service.name_th,
    description: service.meta_description || service.tagline_th || '',
    keywords: service.meta_keywords || '',
    openGraph: {
      title: service.og_title || service.meta_title || service.name_th,
      description: service.og_description || service.meta_description || service.tagline_th || '',
      images: service.og_image ? [service.og_image] : service.featured_image ? [service.featured_image] : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: service.og_title || service.meta_title || service.name_th,
      description: service.og_description || service.meta_description || service.tagline_th || '',
      images: service.og_image ? [service.og_image] : service.featured_image ? [service.featured_image] : [],
    },
    alternates: {
      canonical: service.canonical_url || `/services/${service.slug}`,
    },
    robots: service.robots || 'index, follow',
  }
}

export default async function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = await getServiceBySlug(params.slug)

  if (!service) {
    notFound()
  }

  // Get related services (same type, excluding current)
  const allServices = await getServices()
  const relatedServices = allServices
    .filter(s => s.service_type === service.service_type && s.id !== service.id)
    .slice(0, 5)

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'บริการ', href: '/services' },
    { label: service.short_name_th || service.name_th },
  ]

  // Parse FAQs
  let faqs: Array<{ name: string; acceptedAnswer: { text: string } }> = []
  if (service.faq_json) {
    try {
      const parsed = JSON.parse(service.faq_json)
      if (parsed.mainEntity) {
        // Format 1: JSON-LD schema
        faqs = parsed.mainEntity
      } else if (Array.isArray(parsed)) {
        // Format 2: Simple array
        faqs = parsed.map((f: any) => ({
          name: f.question || f.name,
          acceptedAnswer: {
            text: f.answer || f.acceptedAnswer?.text || '',
          },
        }))
      }
    } catch (e) {
      console.error('Error parsing FAQ JSON:', e)
    }
  }

  return (
    <>
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://incentivevietnam.in.th',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Services',
                item: 'https://incentivevietnam.in.th/services',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: service.name_th,
                item: `https://incentivevietnam.in.th/services/${service.slug}`,
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.name_th,
            description: service.tagline_th || service.intro_text || '',
            provider: {
              '@type': 'Organization',
              name: 'Incentive Vietnam',
            },
            ...(service.price_start > 0 && {
              offers: {
                '@type': 'Offer',
                price: service.price_start,
                priceCurrency: service.price_currency || 'THB',
              },
            }),
            ...(service.rating_value && service.rating_count && {
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: service.rating_value,
                reviewCount: service.rating_count,
              },
            }),
          }),
        }}
      />

      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map(faq => ({
                '@type': 'Question',
                name: faq.name,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.acceptedAnswer.text,
                },
              })),
            }),
          }}
        />
      )}

      {/* Hero Section */}
      <ServiceHero service={service} />

      {/* Main Content */}
      <div className="bg-slate-50 py-12">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <Breadcrumb items={breadcrumbItems} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - 2 columns */}
            <div className="lg:col-span-2 space-y-8">
              {/* Intro */}
              {service.intro_text && (
                <ServiceIntro text={service.intro_text} />
              )}

              {/* Dynamic Sections */}
              <DynamicSections service={service} faqs={faqs} />
            </div>

            {/* Sidebar - 1 column */}
            <div className="lg:col-span-1">
              <ServiceSidebar service={service} relatedServices={relatedServices} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

