'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface ServiceFAQProps {
  faqs: Array<{ name: string; acceptedAnswer: { text: string } }>
}

export default function ServiceFAQ({ faqs }: ServiceFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  if (!faqs || faqs.length === 0) return null

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-200"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
          >
            <span className="text-lg font-semibold text-slate-900 pr-8">
              {faq.name}
            </span>
            <ChevronDown
              className={`h-5 w-5 text-primary flex-shrink-0 transition-transform duration-200 ${
                openIndex === index ? 'rotate-180' : ''
              }`}
            />
          </button>

          {openIndex === index && (
            <div className="px-6 pb-6">
              <p className="text-slate-600 leading-relaxed">
                {faq.acceptedAnswer.text}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

