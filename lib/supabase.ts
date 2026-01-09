import { createClient } from '@supabase/supabase-js'
import { siteConfig } from '@/data/site'

// Supabase configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Check if Supabase is configured
export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey)
}

// Create Supabase client
export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

/**
 * Get site by slug from Supabase
 */
export async function getSite() {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const { data, error } = await supabase
    .from('sites')
    .select('*')
    .eq('slug', siteConfig.slug)
    .eq('is_active', true)
    .single()

  if (error) {
    console.error('Error fetching site:', error)
    return null
  }

  return data
}

/**
 * Get site colors with fallbacks
 */
export async function getSiteColors() {
  // Default colors
  const defaults = {
    primary_color: '#3B82F6',
    secondary_color: '#10B981',
    accent_color: '#F59E0B',
    neutral_color: '#6B7280',
    success_color: '#10B981',
    warning_color: '#F59E0B',
    error_color: '#EF4444',
  }

  if (!supabase) {
    return defaults
  }

  try {
    const site = await getSite()
    if (!site) {
      return defaults
    }

    return {
      primary_color: site.primary_color || defaults.primary_color,
      secondary_color: site.secondary_color || defaults.secondary_color,
      accent_color: site.accent_color || defaults.accent_color,
      neutral_color: site.neutral_color || defaults.neutral_color,
      success_color: site.success_color || defaults.success_color,
      warning_color: site.warning_color || defaults.warning_color,
      error_color: site.error_color || defaults.error_color,
    }
  } catch (error) {
    console.error('Error fetching site colors:', error)
    return defaults
  }
}

/**
 * Get all published programs for this site
 */
export async function getPrograms() {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  // First get the site to get site_id
  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_published', true)
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching programs:', error)
    return []
  }

  return data || []
}

/**
 * Get single program by slug
 */
export async function getProgramBySlug(slug: string) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return null
  }

  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .eq('site_id', site.id)
    .eq('slug', slug)
    .eq('is_published', true)
    .single()

  if (error) {
    console.error('Error fetching program:', error)
    return null
  }

  return data
}

/**
 * Get featured programs
 */
export async function getFeaturedPrograms() {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_published', true)
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(siteConfig.featured.programsCount)

  if (error) {
    console.error('Error fetching featured programs:', error)
    return []
  }

  return data || []
}

/**
 * Get programs by interest slug
 */
export async function getProgramsByInterest(interestSlug: string) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_published', true)
    .contains('interest_slugs', [interestSlug])
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching programs by interest:', error)
    return []
  }

  return data || []
}

/**
 * Get programs by destination slug
 */
export async function getProgramsByDestination(destinationSlug: string) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_published', true)
    .contains('destination_slugs', [destinationSlug])
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching programs by destination:', error)
    return []
  }

  return data || []
}

/**
 * Get all enabled interests for this site
 */
export async function getInterests() {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('site_interests')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_enabled', true)
    .order('sort_order', { ascending: true })

  if (error) {
    console.error('Error fetching interests:', error)
    return []
  }

  return data || []
}

/**
 * Get single interest by slug
 */
export async function getInterestBySlug(slug: string) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return null
  }

  const { data, error } = await supabase
    .from('site_interests')
    .select('*')
    .eq('site_id', site.id)
    .eq('slug', slug)
    .eq('is_enabled', true)
    .single()

  if (error) {
    console.error('Error fetching interest:', error)
    return null
  }

  return data
}

/**
 * Get all enabled destinations for this site
 */
export async function getDestinations() {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('site_destinations')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_enabled', true)
    .order('sort_order', { ascending: true })

  if (error) {
    console.error('Error fetching destinations:', error)
    return []
  }

  return data || []
}

/**
 * Get single destination by slug
 */
export async function getDestinationBySlug(slug: string) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return null
  }

  const { data, error } = await supabase
    .from('site_destinations')
    .select('*')
    .eq('site_id', site.id)
    .eq('slug', slug)
    .eq('is_enabled', true)
    .single()

  if (error) {
    console.error('Error fetching destination:', error)
    return null
  }

  return data
}

/**
 * Get all published posts for this site
 */
export async function getPosts() {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching posts:', error)
    return []
  }

  return data || []
}

/**
 * Get single post by slug
 */
export async function getPostBySlug(slug: string) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return null
  }

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('site_id', site.id)
    .eq('slug', slug)
    .eq('is_published', true)
    .single()

  if (error) {
    console.error('Error fetching post:', error)
    return null
  }

  return data
}

/**
 * Get featured posts
 */
export async function getFeaturedPosts() {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(siteConfig.featured.postsCount)

  if (error) {
    console.error('Error fetching featured posts:', error)
    return []
  }

  return data || []
}

/**
 * Get all enabled services for this site
 */
export async function getServices() {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('site_services')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_enabled', true)
    .order('sort_order', { ascending: true })

  if (error) {
    console.error('Error fetching services:', error)
    return []
  }

  return data || []
}

/**
 * Get single service by slug
 */
export async function getServiceBySlug(slug: string) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return null
  }

  const { data, error } = await supabase
    .from('site_services')
    .select('*')
    .eq('site_id', site.id)
    .eq('slug', slug)
    .eq('is_enabled', true)
    .single()

  if (error) {
    console.error('Error fetching service:', error)
    return null
  }

  return data
}

/**
 * Get services by type
 */
export async function getServicesByType(type: string) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('site_services')
    .select('*')
    .eq('site_id', site.id)
    .eq('service_type', type)
    .eq('is_enabled', true)
    .order('sort_order', { ascending: true })

  if (error) {
    console.error('Error fetching services by type:', error)
    return []
  }

  return data || []
}

/**
 * Get featured services
 */
export async function getFeaturedServices() {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }

  const site = await getSite()
  if (!site) {
    return []
  }

  const { data, error } = await supabase
    .from('site_services')
    .select('*')
    .eq('site_id', site.id)
    .eq('is_enabled', true)
    .eq('is_featured', true)
    .order('sort_order', { ascending: true })
    .limit(6)

  if (error) {
    console.error('Error fetching featured services:', error)
    return []
  }

  return data || []
}

/**
 * Submit inquiry (create lead)
 */
export async function submitInquiry(data: {
  name: string
  email: string
  phone: string
  message: string
  program_id?: string
}) {
  if (!supabase) {
    return {
      success: false,
      message: 'System not configured properly',
    }
  }

  const site = await getSite()
  if (!site) {
    return {
      success: false,
      message: 'Site not found',
    }
  }

  const { error } = await supabase.from('leads').insert({
    site_id: site.id,
    contact_name: data.name,
    email: data.email,
    phone: data.phone,
    message: data.message,
    program_id: data.program_id || null,
    source: 'website_inquiry',
    status: 'new',
  })

  if (error) {
    console.error('Error submitting inquiry:', error)
    return {
      success: false,
      message: 'Failed to submit inquiry. Please try again.',
    }
  }

  return {
    success: true,
    message: 'Thank you! We will contact you soon.',
  }
}

