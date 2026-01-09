import { Check } from 'lucide-react'

interface FeaturesGridProps {
  features: string[]
}

export default function FeaturesGrid({ features }: FeaturesGridProps) {
  if (!features || features.length === 0) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {features.map((feature, index) => (
        <div
          key={index}
          className="flex items-start gap-3 bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
            <Check className="h-4 w-4 text-green-600" />
          </div>
          <p className="text-slate-700 leading-relaxed">{feature}</p>
        </div>
      ))}
    </div>
  )
}

