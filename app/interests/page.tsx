import { Metadata } from 'next'
import { getInterests } from '@/lib/supabase'
import { siteConfig } from '@/data/site'
import InterestsGrid from '@/components/InterestsGrid'

export const revalidate = 3600 // Revalidate every hour

export const metadata: Metadata = {
  title: `Interests | ${siteConfig.name}`,
  description: 'Explore our range of corporate travel interests including team building, MICE, and incentive programs.',
}

export default async function InterestsPage() {
  const interests = await getInterests()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Interests
          </h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Discover specialized programs tailored to your corporate needs
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        {interests.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600">
              No interests available at the moment.
            </p>
          </div>
        ) : (
          <InterestsGrid interests={interests} />
        )}
      </div>
    </div>
  )
}
