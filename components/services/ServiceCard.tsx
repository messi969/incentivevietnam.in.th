import Link from 'next/link'
import { formatCurrency } from '@/lib/utils'
import type { SiteService } from '@/lib/types'
import { ArrowRight } from 'lucide-react'

interface ServiceCardProps {
  service: SiteService
}

const SERVICE_TYPE_LABELS: Record<string, string> = {
  car_rental: 'Car Rental',
  guide: 'Tour Guide',
  visa: 'Visa Assistance',
  flight: 'Flight Booking',
  hotel: 'Hotel Booking',
  transfer: 'Airport Transfer',
  insurance: 'Travel Insurance',
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      {/* Image */}
      {service.featured_image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={service.featured_image}
            alt={service.name_th}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Icon Overlay */}
          {service.icon && (
            <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-lg shadow-md flex items-center justify-center text-2xl">
              {service.icon}
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* Service Type Badge */}
        <div className="mb-3">
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
            {SERVICE_TYPE_LABELS[service.service_type] || service.service_type}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
          {service.short_name_th || service.name_th}
        </h3>

        {/* Tagline */}
        {service.tagline_th && (
          <p className="text-slate-600 text-sm mb-4 line-clamp-2">
            {service.tagline_th}
          </p>
        )}

        {/* Price */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            <span className="text-sm text-slate-500">Starting from</span>
            <div className="text-2xl font-bold text-primary">
              {formatCurrency(service.price_start)}
            </div>
            <span className="text-xs text-slate-500">
              {service.price_unit?.replace('_', ' ') || 'per service'}
            </span>
          </div>

          <div className="flex items-center text-primary font-medium text-sm group-hover:translate-x-1 transition-transform">
            View Details
            <ArrowRight className="h-4 w-4 ml-1" />
          </div>
        </div>
      </div>
    </Link>
  )
}

