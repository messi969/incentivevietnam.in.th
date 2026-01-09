'use client'

import ServiceCard from '@/components/services/ServiceCard'
import type { SiteService } from '@/lib/types'

interface ServicesContentProps {
  services: SiteService[]
}

export default function ServicesContent({ services }: ServicesContentProps) {
  return (
    <>
      {/* Services Grid */}
      {services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <p className="text-slate-600 text-lg">
            No services available at the moment.
          </p>
        </div>
      )}
    </>
  )
}

