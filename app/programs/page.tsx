import Link from 'next/link';
import Image from 'next/image';
import { getPrograms } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { Clock, MapPin } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Corporate Travel Programs',
  description: 'Browse our curated selection of corporate incentive tours, team building programs, and luxury retreats across Southeast Asia.',
};

export const revalidate = 60;

export default async function ProgramsPage() {
  const programs = await getPrograms();
  const publishedPrograms = programs.filter(p => p.is_published);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Programs</h1>
          <p className="text-xl opacity-90">
            Explore our curated collection of corporate experiences
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {publishedPrograms.length > 0 ? (
            <>
              <div className="mb-8">
                <p className="text-slate-600">
                  Showing {publishedPrograms.length} program{publishedPrograms.length !== 1 ? 's' : ''}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {publishedPrograms.map((program) => (
                  <Link
                    key={program.id}
                    href={`/programs/${program.slug}`}
                    className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="relative h-56 bg-slate-200">
                      <Image
                        src={program.featured_image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800'}
                        alt={program.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {program.is_featured && (
                        <div className="absolute top-3 right-3 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                          Featured
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                        {program.title}
                      </h3>
                      
                      {program.subtitle && (
                        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                          {program.subtitle}
                        </p>
                      )}

                      <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{program.duration_days} Days</span>
                        </div>
                        {program.destination_slugs && program.destination_slugs.length > 0 && (
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span className="capitalize">{program.destination_slugs[0]}</span>
                          </div>
                        )}
                      </div>

                      {program.highlights && program.highlights.length > 0 && (
                        <ul className="space-y-1 mb-4">
                          {program.highlights.slice(0, 3).map((highlight, idx) => (
                            <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                              <span className="text-success mt-0.5">✓</span>
                              <span className="line-clamp-1">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                        <div>
                          <div className="text-xs text-slate-500">Starting from</div>
                          <div className="text-2xl font-bold text-primary">
                            {formatCurrency(program.price_start)}
                          </div>
                          {program.price_note && (
                            <div className="text-xs text-slate-500">{program.price_note}</div>
                          )}
                        </div>
                        <div className="text-primary font-semibold group-hover:translate-x-1 transition-transform">
                          View Details →
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-slate-600 text-lg">No programs available at the moment.</p>
              <p className="text-slate-500 mt-2">Please check back later or contact us for custom programs.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Can&apos;t find what you&apos;re looking for?
          </h2>
          <p className="text-slate-600 mb-6">
            We specialize in custom programs tailored to your specific needs
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-lg"
          >
            Request Custom Program
          </Link>
        </div>
      </section>
    </div>
  );
}

