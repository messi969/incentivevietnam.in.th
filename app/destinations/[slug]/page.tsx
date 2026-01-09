import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDestinationBySlug, getDestinations, getProgramsByDestination } from '@/lib/supabase';
import { formatCurrency } from '@/lib/utils';
import { Check, MapPin, Calendar, Home, ChevronRight, ChevronDown } from 'lucide-react';
import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export async function generateStaticParams() {
  const destinations = await getDestinations();
  return destinations.map((dest) => ({ slug: dest.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const destination = await getDestinationBySlug(params.slug);
  if (!destination) return { title: 'Destination Not Found' };

  const title = destination.meta_title || destination.name_th;
  const description = destination.meta_description || destination.tagline_th || destination.description_th || '';
  const keywords = destination.meta_keywords || `${destination.name_th}, travel, destination, corporate travel`;
  const ogImage = destination.og_image || destination.featured_image || 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200';
  const canonicalUrl = destination.canonical_url || `${siteConfig.domain}/destinations/${destination.slug}`;

  return {
    title,
    description,
    keywords,
    robots: destination.robots || 'index, follow',
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: destination.og_title || title,
      description: destination.og_description || description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: destination.name_th,
        },
      ],
      locale: 'th_TH',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: destination.og_title || title,
      description: destination.og_description || description,
      images: [ogImage],
    },
  };
}

export const revalidate = 3600;

export default async function DestinationDetailPage({ params }: { params: { slug: string } }) {
  const destination = await getDestinationBySlug(params.slug);
  if (!destination) notFound();

  const relatedPrograms = await getProgramsByDestination(params.slug);
  const allDestinations = await getDestinations();

  // Get related destinations if available
  const relatedDestinations = destination.related_destination_slugs
    ? allDestinations.filter(d => 
        d.is_enabled && 
        destination.related_destination_slugs?.includes(d.slug) && 
        d.slug !== destination.slug
      ).slice(0, 5)
    : allDestinations.filter(d => d.is_enabled && d.slug !== destination.slug).slice(0, 5);

  // Parse FAQ if available - support 2 formats
  let faqs: Array<{ name: string; acceptedAnswer: { text: string } }> = [];
  if (destination.faq_json) {
    try {
      const parsed = JSON.parse(destination.faq_json);
      
      // Format 1: FAQPage schema with mainEntity
      if (parsed.mainEntity && Array.isArray(parsed.mainEntity)) {
        faqs = parsed.mainEntity.map((item: any) => ({
          name: item.name,
          acceptedAnswer: { text: item.acceptedAnswer?.text || '' }
        }));
      }
      // Format 2: Simple array [{ question, answer }]
      else if (Array.isArray(parsed)) {
        faqs = parsed.map((item: any) => ({
          name: item.question || item.name,
          acceptedAnswer: { text: item.answer || item.acceptedAnswer?.text || '' }
        }));
      }
    } catch (e) {
      console.error('Error parsing FAQ JSON:', e);
    }
  }

  // Parse content sections if available - support { sections: [...] } format
  let contentSections: Array<{ title: string; content: string }> = [];
  if (destination.content_sections) {
    try {
      const parsed = JSON.parse(destination.content_sections);
      
      // Format 1: { sections: [...] }
      if (parsed.sections && Array.isArray(parsed.sections)) {
        contentSections = parsed.sections;
      }
      // Format 2: Direct array [...]
      else if (Array.isArray(parsed)) {
        contentSections = parsed;
      }
    } catch (e) {
      console.error('Error parsing content sections:', e);
    }
  }

  // Breadcrumb JSON-LD
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.domain,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Destinations',
        item: `${siteConfig.domain}/destinations`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: destination.breadcrumb_text || destination.short_name_th || destination.name_th,
        item: `${siteConfig.domain}/destinations/${destination.slug}`,
      },
    ],
  };

  // Place JSON-LD
  const placeSchema = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: destination.name_th,
    description: destination.description_th || destination.tagline_th || '',
    image: destination.featured_image || '',
    address: {
      '@type': 'PostalAddress',
      addressCountry: destination.name_en || '',
    },
  };

  // FAQ JSON-LD
  const faqSchema = faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.name,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.acceptedAnswer.text,
      },
    })),
  } : null;

  return (
    <>
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="min-h-screen bg-slate-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center space-x-2 text-sm">
              <Link href="/" className="text-slate-600 hover:text-primary flex items-center">
                <Home className="h-4 w-4" />
              </Link>
              <ChevronRight className="h-4 w-4 text-slate-400" />
              <Link href="/destinations" className="text-slate-600 hover:text-primary">
                Destinations
              </Link>
              <ChevronRight className="h-4 w-4 text-slate-400" />
              <span className="text-slate-900 font-medium">
                {destination.breadcrumb_text || destination.short_name_th || destination.name_th}
              </span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <div className="relative h-[400px] bg-slate-200">
          <Image 
            src={destination.featured_image || 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1920'} 
            alt={destination.short_name_th || destination.name_th} 
            fill 
            className="object-cover" 
            priority 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-5 w-5 text-white" />
                <span className="text-white/90">{destination.name_en || destination.name_th}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {destination.h1_title || destination.short_name_th || destination.name_th}
              </h1>
              {destination.tagline_th && (
                <p className="text-xl text-white/90">{destination.tagline_th}</p>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Intro Text */}
              {destination.intro_text && (
                <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-6 mb-8">
                  <p className="text-lg text-slate-800 leading-relaxed">
                    {destination.intro_text}
                  </p>
                </div>
              )}

              {/* Description */}
              {destination.description_th && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    {destination.h1_title || `เกี่ยวกับ ${destination.short_name_th || destination.name_th}`}
                  </h2>
                  <div className="text-slate-700 text-lg leading-relaxed mb-6 whitespace-pre-line">
                    {destination.description_th}
                  </div>
                  
                  {/* Highlights */}
                  {destination.highlights && destination.highlights.length > 0 && (
                    <>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">ไฮไลท์</h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {destination.highlights.map((highlight: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-slate-700">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {/* Best Time to Visit */}
                  {destination.best_time_to_visit && (
                    <div className="mt-6 p-4 bg-primary/10 rounded-lg flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-slate-900">ช่วงเวลาที่เหมาะสม</div>
                        <div className="text-slate-700">{destination.best_time_to_visit}</div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Content Sections */}
              {contentSections.length > 0 && contentSections.map((section, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">{section.title}</h2>
                  <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: section.content }} />
                </div>
              ))}

              {/* Tips */}
              {destination.tips && destination.tips.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">เคล็ดลับการเดินทาง</h2>
                  <ul className="space-y-3">
                    {destination.tips.map((tip: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {idx + 1}
                        </span>
                        <span className="text-slate-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* FAQ Accordion */}
              {faqs.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">คำถามที่พบบ่อย</h2>
                  <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                      <details key={idx} className="group border border-slate-200 rounded-lg">
                        <summary className="flex items-center justify-between cursor-pointer p-4 font-semibold text-slate-900 hover:bg-slate-50">
                          <span>{faq.name}</span>
                          <ChevronDown className="h-5 w-5 text-slate-500 group-open:rotate-180 transition-transform" />
                        </summary>
                        <div className="px-4 pb-4 text-slate-700">
                          {faq.acceptedAnswer.text}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Programs */}
              {relatedPrograms.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">
                    โปรแกรมทัวร์ {destination.short_name_th || destination.name_th} ({relatedPrograms.length})
                  </h2>
                  <div className="grid grid-cols-1 gap-6">
                    {relatedPrograms.map((program) => (
                      <Link 
                        key={program.id} 
                        href={`/programs/${program.slug}`} 
                        className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow flex flex-col sm:flex-row"
                      >
                        <div className="relative w-full sm:w-64 h-48 sm:h-auto bg-slate-200 flex-shrink-0">
                          <Image 
                            src={program.featured_image || destination.featured_image || 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800'} 
                            alt={program.title} 
                            fill 
                            className="object-cover group-hover:scale-105 transition-transform duration-300" 
                          />
                        </div>
                        <div className="p-6 flex-1">
                          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary">
                            {program.title}
                          </h3>
                          {program.subtitle && <p className="text-slate-600 mb-4">{program.subtitle}</p>}
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-500">{program.duration_days} Days</span>
                            <div className="text-right">
                              <div className="text-xs text-slate-500">From</div>
                              <div className="text-xl font-bold text-primary">{formatCurrency(program.price_start)}</div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {relatedPrograms.length === 0 && (
                <div className="bg-white rounded-xl shadow-md p-8 text-center">
                  <p className="text-slate-600 mb-4">
                    ยังไม่มีโปรแกรมทัวร์สำหรับจุดหมายนี้ในขณะนี้
                  </p>
                  <p className="text-slate-500 text-sm">
                    ติดต่อเราเพื่อสร้างโปรแกรมที่ตรงใจคุณ
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Related Destinations */}
              <div className="bg-white rounded-xl shadow-md p-6 mb-6 sticky top-24">
                <h3 className="font-bold text-slate-900 mb-4">จุดหมายอื่นๆ</h3>
                <div className="space-y-3">
                  {relatedDestinations.map((d) => (
                    <Link
                      key={d.slug}
                      href={`/destinations/${d.slug}`}
                      className="block group"
                    >
                      <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden bg-slate-200">
                          {d.featured_image && (
                            <Image
                              src={d.featured_image}
                              alt={d.short_name_th || d.name_th}
                              width={48}
                              height={48}
                              className="object-cover w-full h-full"
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-slate-900 group-hover:text-primary truncate">
                            {d.short_name_th || d.name_th}
                          </div>
                          {d.tagline_th && (
                            <div className="text-xs text-slate-500 truncate">
                              {d.tagline_th}
                            </div>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-3">วางแผนทริป {destination.short_name_th || destination.name_th}</h3>
                  <p className="text-sm text-slate-600 mb-4">
                    ติดต่อเราเพื่อสร้างโปรแกรมที่ตรงใจคุณ
                  </p>
                  <Link 
                    href="/contact" 
                    className="block text-center px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    ติดต่อเรา
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
