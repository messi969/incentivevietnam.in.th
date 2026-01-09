import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getInterestBySlug, getInterests, getProgramsByInterest } from '@/lib/supabase';
import { formatCurrency } from '@/lib/utils';
import { Check, Home, ChevronRight, ChevronDown } from 'lucide-react';
import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export async function generateStaticParams() {
  const interests = await getInterests();
  return interests.map((interest) => ({
    slug: interest.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const interest = await getInterestBySlug(params.slug);
  
  if (!interest) {
    return { title: 'Interest Not Found' };
  }

  const title = interest.meta_title || interest.name_th;
  const description = interest.meta_description || interest.tagline_th || interest.description_th || '';
  const keywords = interest.meta_keywords || `${interest.name_th}, corporate travel, incentive tour`;
  const ogImage = interest.og_image || interest.featured_image || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200';
  const canonicalUrl = interest.canonical_url || `${siteConfig.domain}/interests/${interest.slug}`;

  return {
    title,
    description,
    keywords,
    robots: interest.robots || 'index, follow',
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: interest.og_title || title,
      description: interest.og_description || description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: interest.name_th,
        },
      ],
      locale: 'th_TH',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: interest.og_title || title,
      description: interest.og_description || description,
      images: [ogImage],
    },
  };
}

export const revalidate = 3600;

export default async function InterestDetailPage({ params }: { params: { slug: string } }) {
  const interest = await getInterestBySlug(params.slug);

  if (!interest) {
    notFound();
  }

  const relatedPrograms = await getProgramsByInterest(params.slug);
  const allInterests = await getInterests();

  // Get related interests if available
  const relatedInterests = interest.related_interest_slugs
    ? allInterests.filter(i => 
        i.is_enabled && 
        interest.related_interest_slugs?.includes(i.slug) && 
        i.slug !== interest.slug
      ).slice(0, 5)
    : allInterests.filter(i => i.is_enabled && i.slug !== interest.slug).slice(0, 5);

  // Parse FAQ if available - support 2 formats
  let faqs: Array<{ name: string; acceptedAnswer: { text: string } }> = [];
  if (interest.faq_json) {
    try {
      const parsed = JSON.parse(interest.faq_json);
      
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
  if (interest.content_sections) {
    try {
      const parsed = JSON.parse(interest.content_sections);
      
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
        name: 'Interests',
        item: `${siteConfig.domain}/interests`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: interest.breadcrumb_text || interest.short_name_th || interest.name_th,
        item: `${siteConfig.domain}/interests/${interest.slug}`,
      },
    ],
  };

  // Service JSON-LD
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: interest.name_th,
    description: interest.description_th || interest.tagline_th || '',
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Thailand',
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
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
              <Link href="/interests" className="text-slate-600 hover:text-primary">
                Interests
              </Link>
              <ChevronRight className="h-4 w-4 text-slate-400" />
              <span className="text-slate-900 font-medium">
                {interest.breadcrumb_text || interest.short_name_th || interest.name_th}
              </span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <div className="relative h-[400px] bg-slate-200">
          <Image
            src={interest.featured_image || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920'}
            alt={interest.short_name_th || interest.name_th}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="max-w-7xl mx-auto">
              {interest.icon && <div className="text-5xl mb-3">{interest.icon}</div>}
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {interest.h1_title || interest.short_name_th || interest.name_th}
              </h1>
              {interest.tagline_th && (
                <p className="text-xl text-white/90">{interest.tagline_th}</p>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Intro Text */}
              {interest.intro_text && (
                <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-6 mb-8">
                  <p className="text-lg text-slate-800 leading-relaxed">
                    {interest.intro_text}
                  </p>
                </div>
              )}

              {/* Description */}
              {interest.description_th && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    {interest.h1_title || `เกี่ยวกับ ${interest.short_name_th || interest.name_th}`}
                  </h2>
                  <div className="text-slate-700 text-lg leading-relaxed whitespace-pre-line">
                    {interest.description_th}
                  </div>
                </div>
              )}

              {/* Content Sections */}
              {contentSections.length > 0 && contentSections.map((section, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">{section.title}</h2>
                  <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: section.content }} />
                </div>
              ))}

              {/* Highlights */}
              {interest.highlights && interest.highlights.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">จุดเด่น</h2>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {interest.highlights.map((highlight: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tips */}
              {interest.tips && interest.tips.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">เคล็ดลับ</h2>
                  <ul className="space-y-3">
                    {interest.tips.map((tip: string, idx: number) => (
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
                    โปรแกรม{interest.short_name_th || interest.name_th} ({relatedPrograms.length})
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
                            src={program.featured_image || interest.featured_image || ''}
                            alt={program.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-6 flex-1">
                          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary">
                            {program.title}
                          </h3>
                          {program.subtitle && (
                            <p className="text-slate-600 mb-4 line-clamp-2">{program.subtitle}</p>
                          )}
                          {program.highlights && program.highlights.length > 0 && (
                            <ul className="space-y-1 mb-4">
                              {program.highlights.slice(0, 3).map((highlight: string, idx: number) => (
                                <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                                  <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                  <span className="line-clamp-1">{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          <div className="flex items-center justify-between mt-4">
                            <div>
                              <span className="text-sm text-slate-500">{program.duration_days} Days</span>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-slate-500">From</div>
                              <div className="text-xl font-bold text-primary">
                                {formatCurrency(program.price_start)}
                              </div>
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
                    ยังไม่มีโปรแกรมในหมวดหมู่นี้ในขณะนี้
                  </p>
                  <p className="text-slate-500 text-sm">
                    ติดต่อเราเพื่อสร้างโปรแกรมที่ตรงใจคุณ
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Related Interests */}
              <div className="bg-white rounded-xl shadow-md p-6 mb-6 sticky top-24">
                <h3 className="font-bold text-slate-900 mb-4">ประเภทอื่นๆ</h3>
                <div className="space-y-2">
                  {relatedInterests.map((i) => (
                    <Link
                      key={i.slug}
                      href={`/interests/${i.slug}`}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      {i.icon && <span className="text-2xl">{i.icon}</span>}
                      <span className="text-slate-700 hover:text-primary font-medium">
                        {i.short_name_th || i.name_th}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-3">ต้องการความช่วยเหลือ?</h3>
                  <p className="text-sm text-slate-600 mb-4">
                    ทีมผู้เชี่ยวชาญพร้อมช่วยคุณออกแบบโปรแกรมที่เหมาะสม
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
