import Link from 'next/link'
import { MapPin } from 'lucide-react'

interface Destination {
  id: string
  slug: string
  name_th: string
  name_en?: string
  short_name_th?: string
  tagline_th?: string
  description_th?: string
  featured_image?: string
  highlights?: string[]
}

interface DestinationsGridProps {
  destinations: Destination[]
}

export default function DestinationsGrid({ destinations }: DestinationsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {destinations.map((destination) => (
          <Link
          key={destination.id}
          href={`/destinations/${destination.slug}`}
          className="group"
        >
          <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full border border-slate-100 hover:border-primary/30">
            {destination.featured_image ? (
              <div className="h-56 overflow-hidden relative">
                <img
                  src={destination.featured_image}
                  alt={destination.name_th}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-slate-800">
                    {destination.short_name_th || destination.name_th}
                  </span>
                </div>
              </div>
            ) : (
              <div className="h-56 bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <div className="text-center text-white">
                  <MapPin className="w-16 h-16 mx-auto mb-2 opacity-80" />
                  <p className="text-xl font-bold">
                    {destination.short_name_th || destination.name_th}
                  </p>
                </div>
              </div>
            )}

            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                {destination.name_th}
              </h3>

              {destination.name_en && (
                <p className="text-sm text-slate-500 mb-3">
                  {destination.name_en}
                </p>
              )}

              {destination.tagline_th && (
                <p className="text-sm text-primary font-medium mb-3">
                  {destination.tagline_th}
                </p>
              )}

              {destination.description_th && (
                <p className="text-sm text-slate-700 line-clamp-3 mb-4">
                  {destination.description_th}
                </p>
              )}

              {destination.highlights && destination.highlights.length > 0 && (
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {destination.highlights.slice(0, 3).map((highlight, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary"
                      >
                        {highlight}
                      </span>
                    ))}
                    {destination.highlights.length > 3 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                        +{destination.highlights.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                <span>Explore Destination</span>
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

