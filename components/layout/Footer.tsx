import Link from 'next/link';
import { Mail, Phone, Facebook, Instagram, Linkedin } from 'lucide-react';
import { siteConfig } from '@/data/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">{siteConfig.name}</h3>
            <p className="text-slate-300 text-sm mb-4">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/programs" className="text-slate-300 hover:text-white">Programs</Link></li>
              <li><Link href="/interests" className="text-slate-300 hover:text-white">Interests</Link></li>
              <li><Link href="/destinations" className="text-slate-300 hover:text-white">Destinations</Link></li>
              <li><Link href="/blog" className="text-slate-300 hover:text-white">Blog</Link></li>
              <li><Link href="/about" className="text-slate-300 hover:text-white">About</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/interests/team-building" className="text-slate-300 hover:text-white">Team Building</Link></li>
              <li><Link href="/interests/luxury-retreat" className="text-slate-300 hover:text-white">Luxury Retreats</Link></li>
              <li><Link href="/interests/mice" className="text-slate-300 hover:text-white">MICE Events</Link></li>
              <li><Link href="/interests/adventure" className="text-slate-300 hover:text-white">Adventure Tours</Link></li>
              <li><Link href="/contact" className="text-slate-300 hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-accent" />
                <a href={`tel:${siteConfig.contact.phone}`} className="text-slate-300 hover:text-white">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-accent" />
                <a href={`mailto:${siteConfig.contact.email}`} className="text-slate-300 hover:text-white">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-4 mt-4">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-8 pt-8 text-sm text-slate-400 text-center">
          <p>&copy; {currentYear} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

