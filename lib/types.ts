// Core Types from Admin Portal
export interface Site {
  id: string;
  name: string;
  slug: string;
  domain: string;
  description?: string;
  logo?: string;
  created_at: string;
  updated_at: string;
}

export interface Program {
  id: string;
  site_id: string;
  title: string;
  slug: string;
  subtitle?: string;
  intro_text?: string;
  duration_days: number;
  price_start: number;
  price_currency?: string;
  price_note?: string;
  highlights?: string[];
  itinerary?: ItineraryDay[];
  gallery?: string[];
  interest_slugs?: string[];
  destination_slugs?: string[];
  related_program_slugs?: string[];
  featured_image?: string;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  // Rating
  rating_value?: number;
  rating_count?: number;
  // FAQ
  faq_json?: string;
  // SEO fields
  h1_title?: string;
  breadcrumb_text?: string;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  canonical_url?: string;
  robots?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: {
    breakfast: boolean;
    lunch: boolean;
    dinner: boolean;
  };
  hotel?: string;
  images?: string[];
}

export interface Post {
  id: string;
  site_id: string;
  title: string;
  slug: string;
  content: string;
  tags?: string[];
  featured_image?: string;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

// Hardcoded Content Types
export interface Interest {
  slug: string;
  name: string;
  description: string;
  long_description: string;
  icon: string;
  image: string;
  seo_title: string;
  seo_description: string;
  color: string;
}

export interface Destination {
  slug: string;
  name: string;
  country: string;
  description: string;
  long_description: string;
  highlights: string[];
  best_time: string;
  image: string;
  map_embed?: string;
  seo_title: string;
  seo_description: string;
}

// Form Types
export interface InquiryForm {
  name: string;
  email: string;
  phone: string;
  message: string;
  program_id?: string;
  program_title?: string;
}

export interface Lead {
  id: string;
  site_id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  program_id?: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  created_at: string;
  updated_at: string;
}

// Service Types
export type ServiceType = 'car_rental' | 'guide' | 'visa' | 'flight' | 'hotel' | 'transfer' | 'insurance'
export type PriceUnit = 'per_person' | 'per_day' | 'per_hour' | 'per_km' | 'per_trip' | 'flat_rate'

export interface PricingTier {
  name: string
  price: number
  unit: PriceUnit
  description?: string
  image?: string
}

export interface ProcessStep {
  step: number
  icon: string
  title: string
  description: string
}

export interface SiteService {
  id: string
  site_id: string
  service_type: ServiceType
  name_th: string
  short_name_th?: string
  slug: string
  tagline_th?: string
  intro_text?: string
  icon?: string
  featured_image?: string
  
  // Pricing
  price_start: number
  price_currency: string
  price_unit?: PriceUnit
  price_note?: string
  pricing_tiers?: PricingTier[]
  
  // Content
  highlights?: string[]
  content_1_title?: string
  content_1_html?: string
  content_2_title?: string
  content_2_html?: string
  process_steps?: ProcessStep[]
  inclusions?: string[]
  exclusions?: string[]
  faq_json?: string
  
  // CTA
  cta_text?: string
  cta_url?: string
  
  // Display Settings
  show_pricing: boolean
  order_pricing: number
  show_features: boolean
  order_features: number
  show_content_1: boolean
  order_content_1: number
  show_content_2: boolean
  order_content_2: number
  show_process: boolean
  order_process: number
  show_inclusions: boolean
  order_inclusions: number
  show_faq: boolean
  order_faq: number
  show_cta: boolean
  order_cta: number
  
  // SEO
  h1_title?: string
  breadcrumb_text?: string
  meta_title?: string
  meta_description?: string
  meta_keywords?: string
  og_title?: string
  og_description?: string
  og_image?: string
  canonical_url?: string
  robots?: string
  
  // Rating
  rating_value?: number
  rating_count?: number
  
  // Status
  is_featured: boolean
  is_enabled: boolean
  sort_order: number
  created_at: string
  updated_at: string
}


