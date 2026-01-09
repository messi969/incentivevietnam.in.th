import Link from 'next/link'
import { Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import type { SiteService } from '@/lib/types'

interface ServiceSidebarProps {
  service: SiteService
  relatedServices: SiteService[]
}

export default function ServiceSidebar({ service, relatedServices }: ServiceSidebarProps) {
  return (
    <div className="space-y-6">
      {/* Quick Info Card */}
      <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Quick Information</h3>

        {/* Price */}
        {service.price_start > 0 && (
          <div className="mb-6">
            <div className="text-sm text-slate-500 mb-1">Starting Price</div>
            <div className="text-3xl font-bold text-primary">
              {formatCurrency(service.price_start)}
            </div>
            <div className="text-sm text-slate-500 mt-1">
              {service.price_unit?.replace('_', ' ') || 'per service'}
            </div>
            {service.price_note && (
              <div className="mt-2 text-sm text-slate-600 italic">
                {service.price_note}
              </div>
            )}
          </div>
        )}

        {/* Rating */}
        {service.rating_value && service.rating_count && (
          <div className="mb-6 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="text-yellow-400 text-2xl">★</span>
              <span className="text-2xl font-bold text-slate-900">
                {service.rating_value.toFixed(1)}
              </span>
            </div>
            <div className="text-sm text-slate-500 mt-1">
              Based on {service.rating_count} reviews
            </div>
          </div>
        )}

        {/* Contact Buttons */}
        <div className="space-y-3">
          <Link
            href="/contact"
            className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Inquire Now
          </Link>

          <a
            href="tel:+66123456789"
            className="w-full flex items-center justify-center gap-2 bg-white border-2 border-slate-200 text-slate-700 py-3 px-4 rounded-lg font-medium hover:border-primary hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4" />
            Call Us
          </a>

          <a
            href="mailto:info@incentivevietnam.in.th"
            className="w-full flex items-center justify-center gap-2 bg-white border-2 border-slate-200 text-slate-700 py-3 px-4 rounded-lg font-medium hover:border-primary hover:text-primary transition-colors"
          >
            <Mail className="h-4 w-4" />
            Email Us
          </a>
        </div>
      </div>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Related Services</h3>
          <div className="space-y-3">
            {relatedServices.map(relatedService => (
              <Link
                key={relatedService.id}
                href={`/services/${relatedService.slug}`}
                className="block p-3 rounded-lg hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-start gap-3">
                  {relatedService.icon && (
                    <span className="text-2xl">{relatedService.icon}</span>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-slate-900 group-hover:text-primary transition-colors truncate">
                      {relatedService.short_name_th || relatedService.name_th}
                    </div>
                    {relatedService.price_start > 0 && (
                      <div className="text-sm text-slate-500">
                        From {formatCurrency(relatedService.price_start)}
                      </div>
                    )}
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

