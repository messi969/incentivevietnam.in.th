import { Program, Post } from './types';
import { siteConfig } from '@/data/site';
import * as supabaseQueries from './supabase';

/**
 * Fetch all programs for this site from Supabase
 */
export async function getPrograms(): Promise<Program[]> {
  try {
    return await supabaseQueries.getPrograms();
  } catch (error) {
    console.error('Error fetching programs:', error);
    return [];
  }
}

/**
 * Fetch a single program by slug
 */
export async function getProgramBySlug(slug: string): Promise<Program | null> {
  try {
    return await supabaseQueries.getProgramBySlug(slug);
  } catch (error) {
    console.error('Error fetching program:', error);
    return null;
  }
}

/**
 * Fetch featured programs (for homepage)
 */
export async function getFeaturedPrograms(): Promise<Program[]> {
  try {
    return await supabaseQueries.getFeaturedPrograms();
  } catch (error) {
    console.error('Error fetching featured programs:', error);
    return [];
  }
}

/**
 * Fetch programs by interest slug
 */
export async function getProgramsByInterest(interestSlug: string): Promise<Program[]> {
  try {
    return await supabaseQueries.getProgramsByInterest(interestSlug);
  } catch (error) {
    console.error('Error fetching programs by interest:', error);
    return [];
  }
}

/**
 * Fetch programs by destination slug
 */
export async function getProgramsByDestination(destinationSlug: string): Promise<Program[]> {
  try {
    return await supabaseQueries.getProgramsByDestination(destinationSlug);
  } catch (error) {
    console.error('Error fetching programs by destination:', error);
    return [];
  }
}

/**
 * Fetch all posts for this site from Supabase
 */
export async function getPosts(): Promise<Post[]> {
  try {
    return await supabaseQueries.getPosts();
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

/**
 * Fetch a single post by slug
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    return await supabaseQueries.getPostBySlug(slug);
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

/**
 * Fetch featured posts (for homepage/sidebar)
 */
export async function getFeaturedPosts(): Promise<Post[]> {
  try {
    return await supabaseQueries.getFeaturedPosts();
  } catch (error) {
    console.error('Error fetching featured posts:', error);
    return [];
  }
}

/**
 * Submit inquiry form to Supabase
 */
export async function submitInquiry(data: {
  name: string;
  email: string;
  phone: string;
  message: string;
  program_id?: string;
}): Promise<{ success: boolean; message: string }> {
  try {
    return await supabaseQueries.submitInquiry(data);
  } catch (error) {
    console.error('Error submitting inquiry:', error);
    return {
      success: false,
      message: 'An error occurred. Please try again later.',
    };
  }
}


