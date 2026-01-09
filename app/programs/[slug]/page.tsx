import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProgramBySlug, getPrograms } from '@/lib/api';
import { getInterests, getDestinations } from '@/lib/supabase';
import { formatCurrency } from '@/lib/utils';
import { Clock, MapPin, Star, Check, Home, ChevronRight, ChevronDown } from 'lucide-react';
import InquiryForm from '@/components/InquiryForm';
import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const revalidate = 3600;

export async function generateStaticParams() {
  const programs = await getPrograms();
  return programs
    .filter(p => p.is_published)
    .map((program) => ({
      slug: program.slug,
    }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const program = await getProgramBySlug(params.slug);
  
  if (!program) {
    return { title: 'Program Not Found' };
  }

  const title = program.meta_title || program.title;
  const description = program.meta_description || program.subtitle || `${program.duration_days}-day corporate travel program starting from ${formatCurrency(program.price_start)}`;
  const keywords = program.meta_keywords || `${program.title}, corporate travel, incentive tour, ${program.duration_days} days`;
  const ogImage = program.og_image || program.featured_image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200';
  const canonicalUrl = program.canonical_url || `${siteConfig.domain}/programs/${program.slug}`;

  return {
    title,
    description,
    keywords,
    robots: program.robots || 'index, follow',
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: program.og_title || title,
      description: program.og_description || description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: program.title,
        },
      ],
      locale: 'th_TH',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: program.og_title || title,
      description: program.og_description || description,
      images: [ogImage],
    },
  };
}

export default async function ProgramDetailPage({ params }: { params: { slug: string } }) {
  const program = await getProgramBySlug(params.slug);

  if (!program) {
    notFound();
  }

  // Fetch all interests and destinations from database
  const allInterests = await getInterests();
  const allDestinations = await getDestinations();

  // Filter by program's slugs
  const interests = program.interest_slugs 
    ? allInterests.filter(i => program.interest_slugs?.includes(i.slug)) 
    : [];
  const destinations = program.destination_slugs 
    ? allDestinations.filter(d => program.destination_slugs?.includes(d.slug)) 
    : [];

  // Get related programs if available
  const relatedPrograms = program.related_program_slugs 
    ? (await getPrograms()).filter(p => 
        p.is_published && 
        program.related_program_slugs?.includes(p.slug) && 
        p.slug !== program.slug
      ).slice(0, 3)
    : [];

  // Parse FAQ if available - support 2 formats
  let faqs: Array<{ name: string; acceptedAnswer: { text: string } }> = [];
  if (program.faq_json) {
    try {
      const parsed = JSON.parse(program.faq_json);
      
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
        name: 'Programs',
        item: `${siteConfig.domain}/programs`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: program.breadcrumb_text || program.title,
        item: `${siteConfig.domain}/programs/${program.slug}`,
      },
    ],
  };

  // Product JSON-LD
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: program.title,
    description: program.subtitle || program.intro_text || '',
    image: program.featured_image || '',
    brand: {
      '@type': 'Brand',
      name: siteConfig.name,
    },
    offers: {
      '@type': 'Offer',
      price: program.price_start,
      priceCurrency: program.price_currency || 'THB',
      availability: 'https://schema.org/InStock',
      url: `${siteConfig.domain}/programs/${program.slug}`,
    },
    ...(program.rating_value && program.rating_count ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: program.rating_value,
        reviewCount: program.rating_count,
      },
    } : {}),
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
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
              <Link href="/programs" className="text-slate-600 hover:text-primary">
                Programs
              </Link>
              <ChevronRight className="h-4 w-4 text-slate-400" />
              <span className="text-slate-900 font-medium">
                {program.breadcrumb_text || program.title}
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative h-[400px] bg-slate-200">
          <Image
            src={program.featured_image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920'}
            alt={program.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-3 mb-3">
                {program.is_featured && (
                  <span className="bg-accent text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
                    Featured
                  </span>
                )}
                <span className="bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-3 py-1 rounded-full">
                  {program.duration_days} Days Tour
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {program.h1_title || program.title}
              </h1>
              {program.subtitle && (
                <p className="text-xl text-white/90">{program.subtitle}</p>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Intro Text */}
              {program.intro_text && (
                <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-6">
                  <p className="text-lg text-slate-800 leading-relaxed">
                    {program.intro_text}
                  </p>
                </div>
              )}

              {/* Overview */}
              <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
                <div className="flex items-center gap-6 mb-6 flex-wrap">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{program.duration_days} Days</span>
                  </div>
                  {destinations.length > 0 && (
                    <div className="flex items-center gap-2 text-slate-700">
                      <MapPin className="h-5 w-5 text-primary" />
                      <span>{destinations.map(d => d.short_name_th || d.name_th).join(', ')}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-slate-700">
                    <Star className="h-5 w-5 text-accent" />
                    <span>Premium Experience</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-sm text-slate-500 mb-1">Price starting from</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-primary">
                      {formatCurrency(program.price_start)}
                    </span>
                    {program.price_note && (
                      <span className="text-slate-500">/ {program.price_note}</span>
                    )}
                  </div>
                </div>
              </div>


              {/* Highlights */}
              {program.highlights && program.highlights.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">Program Highlights</h2>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {program.highlights.map((highlight: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Itinerary */}
              {program.itinerary && program.itinerary.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">Detailed Itinerary</h2>
                  <div className="space-y-6">
                    {program.itinerary.map((day, idx) => (
                      <div key={idx} className="border-l-4 border-primary pl-6 pb-6 last:pb-0">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                            {day.day}
                          </div>
                          <h3 className="text-xl font-bold text-slate-900">{day.title}</h3>
                        </div>
                        <p className="text-slate-700 mb-3">{day.description}</p>
                        
                        <div className="flex flex-wrap gap-4 text-sm">
                          {day.meals && (
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-slate-600">Meals:</span>
                              <span className="text-slate-700">
                                {[
                                  day.meals.breakfast && 'Breakfast',
                                  day.meals.lunch && 'Lunch',
                                  day.meals.dinner && 'Dinner',
                                ].filter(Boolean).join(', ')}
                              </span>
                            </div>
                          )}
                          {day.hotel && (
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-slate-600">Hotel:</span>
                              <span className="text-slate-700">{day.hotel}</span>
                            </div>
                          )}
                        </div>

                        {day.images && day.images.length > 0 && (
                          <div className="grid grid-cols-3 gap-2 mt-4">
                            {day.images.map((image, imgIdx) => (
                              <div key={imgIdx} className="relative h-24 rounded-lg overflow-hidden">
                                <Image src={image} alt={`Day ${day.day} - ${imgIdx + 1}`} fill className="object-cover" />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Gallery */}
              {program.gallery && program.gallery.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">Photo Gallery</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {program.gallery.map((image, idx) => (
                      <div key={idx} className="relative h-48 rounded-lg overflow-hidden">
                        <Image src={image} alt={`Gallery ${idx + 1}`} fill className="object-cover hover:scale-110 transition-transform duration-300" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQ Accordion */}
              {faqs.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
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

              {/* Interests */}
              {interests.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">ประเภทโปรแกรม</h2>
                  <div className="flex flex-wrap gap-3">
                    {interests.map((interest) => (
                      <Link
                        key={interest.slug}
                        href={`/interests/${interest.slug}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium hover:bg-primary/20 transition-colors"
                      >
                        {interest.icon && <span>{interest.icon}</span>}
                        <span>{interest.short_name_th || interest.name_th}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Programs */}
              {relatedPrograms.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">โปรแกรมที่เกี่ยวข้อง</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {relatedPrograms.map((related) => (
                      <Link
                        key={related.id}
                        href={`/programs/${related.slug}`}
                        className="group border border-slate-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                      >
                        <div className="relative h-48 bg-slate-200">
                          <Image
                            src={related.featured_image || ''}
                            alt={related.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-slate-900 mb-2 group-hover:text-primary line-clamp-2">
                            {related.title}
                          </h3>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500">{related.duration_days} Days</span>
                            <span className="font-bold text-primary">{formatCurrency(related.price_start)}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <InquiryForm programId={program.id} programTitle={program.title} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
