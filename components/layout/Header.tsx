'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { getServices } from '@/lib/supabase';
import type { SiteService } from '@/lib/types';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [services, setServices] = useState<SiteService[]>([]);

  useEffect(() => {
    async function loadServices() {
      try {
        const data = await getServices();
        setServices(data);
      } catch (error) {
        console.error('Failed to load services:', error);
      }
    }
    loadServices();
  }, []);

  const navigation = [
    { name: 'หน้าแรก', href: '/' },
    { name: 'โปรแกรมทัวร์', href: '/programs' },
    { name: 'จุดหมายปลายทาง', href: '/destinations' },
    { name: 'สไตล์การท่องเที่ยว', href: '/interests' },
    { name: 'บริการ', href: '/services', hasSubmenu: true },
    { name: 'บทความ', href: '/blog' },
    { name: 'เกี่ยวกับเรา', href: '/about' },
    { name: 'ติดต่อเรา', href: '/contact' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Phone className="h-4 w-4" />
                <span className="hidden sm:inline">{siteConfig.contact.phone}</span>
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline">{siteConfig.contact.email}</span>
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline">Follow us:</span>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                FB
              </a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                IG
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-primary-600">{siteConfig.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-8">
              {navigation.map((item) => (
                item.hasSubmenu ? (
                  <li key={item.name} className="relative group">
                    <a 
                      href={item.href}
                      className="flex items-center gap-1 text-slate-700 hover:text-primary font-medium transition-colors cursor-pointer"
                    >
                      {item.name}
                      <ChevronDown className="h-4 w-4" />
                    </a>
                    {services.length > 0 && (
                      <ul className="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg py-2 z-50 border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                        {services.map((service) => (
                          <li key={service.id}>
                            <a
                              href={`/services/${service.slug}`}
                              className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary"
                            >
                              {service.short_name_th || service.name_th}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-slate-700 hover:text-primary font-medium transition-colors"
                    >
                      {item.name}
                    </a>
                  </li>
                )
              ))}
            </ul>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-slate-700 hover:text-primary-600 hover:bg-slate-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            {mobileMenuOpen ? (
              <X className="block h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="block h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200">
          <nav className="px-2 pt-2 pb-3">
            <ul className="space-y-1">
              {navigation.map((item) => (
                item.hasSubmenu ? (
                  <li key={item.name}>
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50"
                    >
                      {item.name}
                      <ChevronDown className={`h-4 w-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileServicesOpen && services.length > 0 && (
                      <ul className="pl-4 space-y-1 mt-1">
                        {services.map((service) => (
                          <li key={service.id}>
                            <a
                              href={`/services/${service.slug}`}
                              className="block px-3 py-2 rounded-md text-sm text-slate-600 hover:text-primary hover:bg-slate-50"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {service.short_name_th || service.name_th}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  </li>
                )
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}

