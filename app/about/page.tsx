import { siteConfig } from '@/data/site';
import { Award, Users, Globe, Heart } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about our mission to create unforgettable corporate travel experiences across Southeast Asia.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl opacity-90">
            Creating memorable corporate experiences since 2008
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-md p-8 md:p-12 mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story</h2>
            <div className="prose prose-lg text-slate-700 space-y-4">
              <p>
                {siteConfig.name} was founded in 2008 with a simple mission: to transform corporate travel into unforgettable experiences that inspire teams and drive business success.
              </p>
              <p>
                With over 15 years of expertise in the corporate travel industry, we&apos;ve helped more than 500 companies create meaningful connections through expertly crafted incentive tours, team building programs, and MICE events across Thailand and Southeast Asia.
              </p>
              <p>
                Our team of dedicated professionals combines deep local knowledge with international standards of service to deliver exceptional experiences that exceed expectations. From luxury beach retreats to adventure-packed team building, we handle every detail so you can focus on what matters most - your team.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-md p-8 text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Our Mission</h3>
              <p className="text-slate-600">
                To create transformative corporate experiences that strengthen teams, reward achievements, and inspire success through exceptional travel programs.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8 text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Our Values</h3>
              <p className="text-slate-600">
                Excellence, integrity, innovation, and genuine care for our clients&apos; success guide everything we do.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 md:p-12 mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Why Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Expert Team</h3>
                <p className="text-slate-600 text-sm">
                  Experienced professionals dedicated to your success
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Local Knowledge</h3>
                <p className="text-slate-600 text-sm">
                  Deep understanding of Southeast Asian destinations
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Proven Results</h3>
                <p className="text-slate-600 text-sm">
                  500+ satisfied clients and counting
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-xl shadow-md p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Work Together?
            </h2>
              <p className="opacity-90 mb-6 text-lg">
                Let&apos;s create something amazing for your team
              </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

