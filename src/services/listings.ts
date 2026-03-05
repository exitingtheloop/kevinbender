import { supabase } from '../lib/supabase';
import type { ListingWithDetails } from '../lib/database.types';

export async function fetchListings(): Promise<ListingWithDetails[]> {
  const { data, error } = await supabase
    .from('listings')
    .select(`
      *,
      listing_assets(id, url, type, is_cover, order)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching listings:', error);
    return [];
  }

  return (data as unknown as ListingWithDetails[]) || [];
}

export async function fetchListingBySlug(slug: string): Promise<ListingWithDetails | null> {
  const { data, error } = await supabase
    .from('listings')
    .select(`
      *,
      listing_assets(id, url, type, is_cover, order)
    `)
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    console.error('Error fetching listing:', error);
    return null;
  }

  return data as unknown as ListingWithDetails | null;
}

export async function fetchFeaturedListings(limit = 4): Promise<ListingWithDetails[]> {
  const { data, error } = await supabase
    .from('listings')
    .select(`
      *,
      listing_assets(id, url, type, is_cover, order)
    `)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching featured listings:', error);
    return [];
  }

  return (data as unknown as ListingWithDetails[]) || [];
}

export async function submitContactRequest(data: {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  interest?: string;
  listing_id?: string;
}): Promise<boolean> {
  const { error } = await supabase
    .from('contact_requests')
    .insert(data as never);

  if (error) {
    console.error('Error submitting contact request:', error);
    return false;
  }

  return true;
}

export function getCoverImage(listing: ListingWithDetails): string {
  const cover = listing.listing_assets?.find(a => a.is_cover);
  return cover?.url || listing.listing_assets?.[0]?.url || '';
}

export function getListingImages(listing: ListingWithDetails): string[] {
  return listing.listing_assets
    ?.filter(a => a.type === 'image')
    ?.sort((a, b) => a.order - b.order)
    ?.map(a => a.url) || [];
}

export function formatPrice(price: number | null): string {
  if (!price) return 'Price Upon Request';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatAddress(listing: ListingWithDetails): string {
  return `${listing.address}, ${listing.city}, ${listing.state} ${listing.zip_code}`;
}
