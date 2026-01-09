import type { PricingTier } from '@/lib/types'
import { formatCurrency } from '@/lib/utils'

interface PricingTiersProps {
  tiers: PricingTier[]
  currency?: string
}

export default function PricingTiers({ tiers, currency = 'THB' }: PricingTiersProps) {
  if (!tiers || tiers.length === 0) return null

  // Highlight middle tier if there are 3 tiers
  const highlightIndex = tiers.length === 3 ? 1 : -1

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tiers.map((tier, index) => (
        <div
          key={index}
          className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 ${
            index === highlightIndex
              ? 'ring-2 ring-primary scale-105 relative'
              : 'hover:shadow-lg'
          }`}
        >
          {/* Recommended Badge */}
          {index === highlightIndex && (
            <div className="bg-primary text-white text-center py-2 text-sm font-medium">
              Most Popular
            </div>
          )}

          {/* Image */}
          {tier.image && (
            <div className="h-40 overflow-hidden">
              <img
                src={tier.image}
                alt={tier.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Content */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-2">{tier.name}</h3>

            {/* Price */}
            <div className="mb-4">
              <div className="text-3xl font-bold text-primary">
                {formatCurrency(tier.price)}
              </div>
              <div className="text-sm text-slate-500">{tier.unit?.replace('_', ' ') || 'per service'}</div>
            </div>

            {/* Description */}
            {tier.description && (
              <p className="text-slate-600 text-sm mb-4">
                {tier.description}
              </p>
            )}

            {/* Select Button */}
            <button className="w-full bg-primary text-white py-3 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Select Plan
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

