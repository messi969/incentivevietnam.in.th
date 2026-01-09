import { Suspense } from 'react'
import { Metadata } from 'next'
import { getServices } from '@/lib/supabase'
import ServicesContent from './ServicesContent'

export const revalidate = 3600 // Revalidate every hour

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Our Services - Incentive Vietnam',
    description: 'Explore our comprehensive range of travel services including car rental, tour guides, visa assistance, flight booking, hotel reservations, airport transfers, and travel insurance.',
    keywords: 'travel services, car rental, tour guide, visa assistance, flight booking, hotel booking, airport transfer, travel insurance, Thailand travel',
    openGraph: {
      title: 'Our Services - Incentive Vietnam',
      description: 'Comprehensive travel services for your perfect trip',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Our Services - Incentive Vietnam',
      description: 'Comprehensive travel services for your perfect trip',
    },
  }
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-primary to-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Services
            </h1>
            <p className="text-xl text-white/90">
              Discover comprehensive travel services designed to make your journey seamless and memorable
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Suspense fallback={<div className="text-center py-12">Loading services...</div>}>
            <ServicesContent services={services} />
          </Suspense>
        </div>
      </section>
    </div>
  )
}

