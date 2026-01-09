import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ServiceCTAProps {
  text: string
  url: string
}

export default function ServiceCTA({ text, url }: ServiceCTAProps) {
  // Check if URL is external
  const isExternal = url.startsWith('http://') || url.startsWith('https://')

  const buttonClass = "inline-flex items-center justify-center px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"

  return (
    <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-8 text-center">
      <h3 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h3>
      <p className="text-white/90 mb-6 text-lg">
        {text || 'Contact us today to learn more about this service'}
      </p>

      {isExternal ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass}
        >
          Get Started
          <ArrowRight className="ml-2 h-5 w-5" />
        </a>
      ) : (
        <Link href={url} className={buttonClass}>
          Get Started
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      )}
    </div>
  )
}

