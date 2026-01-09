import * as Icons from 'lucide-react'
import type { ProcessStep } from '@/lib/types'

interface ProcessStepsProps {
  steps: ProcessStep[]
}

export default function ProcessSteps({ steps }: ProcessStepsProps) {
  if (!steps || steps.length === 0) return null

  // Render lucide-react icon dynamically
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName] || Icons.FileText
    return <IconComponent className="h-6 w-6" />
  }

  return (
    <div className="space-y-6">
      {steps.map((step, index) => (
        <div key={index} className="relative">
          {/* Connecting Line (except for last step) */}
          {index < steps.length - 1 && (
            <div className="absolute left-6 top-14 w-0.5 h-20 bg-slate-200" />
          )}

          {/* Step Card */}
          <div className="flex gap-4 bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            {/* Icon Circle */}
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary relative z-10">
                {renderIcon(step.icon)}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-sm font-medium text-primary">Step {step.step}</span>
                <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

