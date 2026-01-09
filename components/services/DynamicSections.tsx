import type { SiteService } from '@/lib/types'
import PricingTiers from './PricingTiers'
import FeaturesGrid from './FeaturesGrid'
import ContentSection from './ContentSection'
import ProcessSteps from './ProcessSteps'
import InclusionsExclusions from './InclusionsExclusions'
import ServiceFAQ from './ServiceFAQ'
import ServiceCTA from './ServiceCTA'

interface DynamicSectionsProps {
  service: SiteService
  faqs: Array<{ name: string; acceptedAnswer: { text: string } }>
}

interface Section {
  key: string
  order: number
  show: boolean
  component: React.ReactNode
}

export default function DynamicSections({ service, faqs }: DynamicSectionsProps) {
  // Create array of all sections with their order and visibility
  const sections: Section[] = [
    {
      key: 'pricing',
      order: service.order_pricing,
      show: Boolean(service.show_pricing && service.pricing_tiers && service.pricing_tiers.length > 0),
      component: (
        <div key="pricing" className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Pricing Options</h2>
          <PricingTiers 
            tiers={service.pricing_tiers || []} 
            currency={service.price_currency}
          />
        </div>
      ),
    },
    {
      key: 'features',
      order: service.order_features,
      show: Boolean(service.show_features && service.highlights && service.highlights.length > 0),
      component: (
        <div key="features" className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Key Features</h2>
          <FeaturesGrid features={service.highlights || []} />
        </div>
      ),
    },
    {
      key: 'content_1',
      order: service.order_content_1,
      show: Boolean(service.show_content_1 && service.content_1_html),
      component: (
        <ContentSection
          key="content_1"
          title={service.content_1_title || 'More Information'}
          html={service.content_1_html || ''}
        />
      ),
    },
    {
      key: 'content_2',
      order: service.order_content_2,
      show: Boolean(service.show_content_2 && service.content_2_html),
      component: (
        <ContentSection
          key="content_2"
          title={service.content_2_title || 'Additional Details'}
          html={service.content_2_html || ''}
        />
      ),
    },
    {
      key: 'process',
      order: service.order_process,
      show: Boolean(service.show_process && service.process_steps && service.process_steps.length > 0),
      component: (
        <div key="process" className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">How It Works</h2>
          <ProcessSteps steps={service.process_steps || []} />
        </div>
      ),
    },
    {
      key: 'inclusions',
      order: service.order_inclusions,
      show: Boolean(service.show_inclusions && (
        (service.inclusions && service.inclusions.length > 0) ||
        (service.exclusions && service.exclusions.length > 0)
      )),
      component: (
        <div key="inclusions" className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">What to Expect</h2>
          <InclusionsExclusions 
            inclusions={service.inclusions} 
            exclusions={service.exclusions}
          />
        </div>
      ),
    },
    {
      key: 'faq',
      order: service.order_faq,
      show: Boolean(service.show_faq && faqs.length > 0),
      component: (
        <div key="faq" className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
          <ServiceFAQ faqs={faqs} />
        </div>
      ),
    },
    {
      key: 'cta',
      order: service.order_cta,
      show: Boolean(service.show_cta && service.cta_url),
      component: (
        <ServiceCTA
          key="cta"
          text={service.cta_text || ''}
          url={service.cta_url || '/contact'}
        />
      ),
    },
  ]

  // Filter visible sections and sort by order
  const visibleSections = sections
    .filter(s => s.show)
    .sort((a, b) => a.order - b.order)

  return (
    <>
      {visibleSections.map(section => section.component)}

      {/* Fallback if no sections */}
      {visibleSections.length === 0 && (
        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <p className="text-slate-600">
            Content will be available soon. Please contact us for more information.
          </p>
        </div>
      )}
    </>
  )
}

