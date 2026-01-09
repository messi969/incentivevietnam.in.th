import Link from 'next/link'
import { Users, Gift, Heart, Wine, Briefcase, Calendar, Award, Star } from 'lucide-react'

interface Interest {
  id: string
  slug: string
  name_th: string
  name_en?: string
  short_name_th?: string
  tagline_th?: string
  description_th?: string
  icon?: string
  featured_image?: string
}

interface InterestsGridProps {
  interests: Interest[]
}

// Icon mapping
const iconMap: Record<string, any> = {
  users: Users,
  gift: Gift,
  heart: Heart,
  wine: Wine,
  briefcase: Briefcase,
  calendar: Calendar,
  award: Award,
  star: Star,
}

export default function InterestsGrid({ interests }: InterestsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {interests.map((interest) => {
        const IconComponent = interest.icon && iconMap[interest.icon] 
          ? iconMap[interest.icon] 
          : Briefcase

        return (
          <Link
            key={interest.id}
            href={`/interests/${interest.slug}`}
            className="group"
          >
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full border border-slate-100 hover:border-primary/30">
              {interest.featured_image ? (
                <div className="h-48 overflow-hidden">
                  <img
                    src={interest.featured_image}
                    alt={interest.name_th}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ) : (
                <div className="h-48 bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <IconComponent className="w-20 h-20 text-white/80" />
                </div>
              )}

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                  {interest.short_name_th || interest.name_th}
                </h3>

                {interest.tagline_th && (
                  <p className="text-sm text-slate-600 mb-3">
                    {interest.tagline_th}
                  </p>
                )}

                {interest.description_th && (
                  <p className="text-sm text-slate-700 line-clamp-3">
                    {interest.description_th}
                  </p>
                )}

                <div className="mt-4 flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                  <span>Learn More</span>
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
        )
      })}
    </div>
  )
}

