import { Metadata } from 'next'
import { getDestinations } from '@/lib/supabase'
import { siteConfig } from '@/data/site'
import DestinationsGrid from '@/components/DestinationsGrid'

export const revalidate = 3600 // Revalidate every hour

export const metadata: Metadata = {
  title: `Destinations | ${siteConfig.name}`,
  description: 'Explore our range of destinations across Vietnam including Hanoi, Ho Chi Minh City, Da Nang, and more.',
}

export default async function DestinationsPage() {
  const destinations = await getDestinations()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Destinations
          </h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Discover the beauty of Vietnam - from vibrant cities to pristine beaches
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        {destinations.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600">
              No destinations available at the moment.
            </p>
          </div>
        ) : (
          <DestinationsGrid destinations={destinations} />
        )}
      </div>
    </div>
  )
}
