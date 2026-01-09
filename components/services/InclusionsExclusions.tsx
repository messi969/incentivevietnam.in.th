import { Check, X } from 'lucide-react'

interface InclusionsExclusionsProps {
  inclusions?: string[]
  exclusions?: string[]
}

export default function InclusionsExclusions({ inclusions, exclusions }: InclusionsExclusionsProps) {
  const hasInclusions = inclusions && inclusions.length > 0
  const hasExclusions = exclusions && exclusions.length > 0

  if (!hasInclusions && !hasExclusions) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Inclusions */}
      {hasInclusions && (
        <div className="bg-green-50 rounded-xl p-6 border border-green-100">
          <h3 className="text-lg font-bold text-green-900 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <Check className="h-5 w-5 text-white" />
            </div>
            What&apos;s Included
          </h3>
          <ul className="space-y-3">
            {inclusions.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Exclusions */}
      {hasExclusions && (
        <div className="bg-red-50 rounded-xl p-6 border border-red-100">
          <h3 className="text-lg font-bold text-red-900 mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <X className="h-5 w-5 text-white" />
            </div>
            What&apos;s Not Included
          </h3>
          <ul className="space-y-3">
            {exclusions.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

