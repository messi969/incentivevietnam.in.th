import type { SiteService } from '@/lib/types'

interface ServiceHeroProps {
  service: SiteService
}

export default function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <div className="relative h-[400px] flex items-center">
      {/* Background Image */}
      {service.featured_image && (
        <div className="absolute inset-0">
          <img
            src={service.featured_image}
            alt={service.name_th}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/50" />
        </div>
      )}

      {/* No Image Fallback */}
      {!service.featured_image && (
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary" />
      )}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl">
          {/* Icon */}
          {service.icon && (
            <div className="w-20 h-20 bg-white rounded-xl shadow-lg flex items-center justify-center text-4xl mb-6">
              {service.icon}
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {service.h1_title || service.name_th}
          </h1>

          {/* Tagline */}
          {service.tagline_th && (
            <p className="text-xl md:text-2xl text-white/90 mb-6">
              {service.tagline_th}
            </p>
          )}

          {/* Quick Info */}
          <div className="flex flex-wrap gap-4">
            {service.price_start > 0 && (
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 text-white">
                <div className="text-sm opacity-80">Starting from</div>
                <div className="text-2xl font-bold">
                  ฿{service.price_start.toLocaleString()}
                </div>
              </div>
            )}

            {service.rating_value && service.rating_count && (
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 text-white">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400 text-xl">★</span>
                  <span className="text-2xl font-bold">{service.rating_value.toFixed(1)}</span>
                </div>
                <div className="text-sm opacity-80">{service.rating_count} reviews</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

