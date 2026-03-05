import { supabase } from '../lib/supabase';
import type { Database, Listing, ListingAsset } from '../lib/database.types';

type ListingInsert = Database['public']['Tables']['listings']['Insert'];
type ListingUpdate = Database['public']['Tables']['listings']['Update'];
type AssetInsert = Database['public']['Tables']['listing_assets']['Insert'];

// ── Listings CRUD ──

export async function fetchAllListingsAdmin() {
  const { data, error } = await supabase
    .from('listings')
    .select(`*, listing_assets(id, url, type, is_cover, "order")`)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as (Listing & { listing_assets: ListingAsset[] })[];
}

export async function fetchListingById(id: string) {
  const { data, error } = await supabase
    .from('listings')
    .select(`*, listing_assets(id, url, type, is_cover, "order")`)
    .eq('id', id)
    .single();

  if (error) throw new Error(error.message);
  return data as Listing & { listing_assets: ListingAsset[] };
}

export async function createListing(listing: ListingInsert) {
  const { data, error } = await supabase
    .from('listings')
    .insert(listing)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Listing;
}

export async function updateListing(id: string, updates: ListingUpdate) {
  const { data, error } = await supabase
    .from('listings')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Listing;
}

export async function deleteListing(id: string) {
  const { error } = await supabase
    .from('listings')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}

// ── Listing Assets CRUD ──

export async function fetchAssetsForListing(listingId: string) {
  const { data, error } = await supabase
    .from('listing_assets')
    .select('*')
    .eq('listing_id', listingId)
    .order('"order"', { ascending: true });

  if (error) throw new Error(error.message);
  return data as ListingAsset[];
}

export async function addAsset(asset: AssetInsert) {
  const { data, error } = await supabase
    .from('listing_assets')
    .insert(asset)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as ListingAsset;
}

export async function updateAsset(id: string, updates: Partial<AssetInsert>) {
  const { data, error } = await supabase
    .from('listing_assets')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as ListingAsset;
}

export async function deleteAsset(id: string) {
  const { error } = await supabase
    .from('listing_assets')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}

export async function setCoverImage(listingId: string, assetId: string) {
  // Remove cover from all assets of this listing
  await supabase
    .from('listing_assets')
    .update({ is_cover: false })
    .eq('listing_id', listingId);

  // Set the selected asset as cover
  const { error } = await supabase
    .from('listing_assets')
    .update({ is_cover: true })
    .eq('id', assetId);

  if (error) throw new Error(error.message);
}

export async function reorderAssets(assets: { id: string; order: number }[]) {
  for (const asset of assets) {
    const { error } = await supabase
      .from('listing_assets')
      .update({ order: asset.order })
      .eq('id', asset.id);

    if (error) throw new Error(error.message);
  }
}

// ── Contact Requests ──

export interface ContactRequest {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  interest: string | null;
  listing_id: string | null;
  created_at: string;
  status: string;
}

export async function fetchContactRequests() {
  const { data, error } = await supabase
    .from('contact_requests')
    .select('*, listings(address, city)')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

export async function updateContactStatus(id: string, status: string) {
  const { error } = await supabase
    .from('contact_requests')
    .update({ status })
    .eq('id', id);

  if (error) throw new Error(error.message);
}

export async function deleteContactRequest(id: string) {
  const { error } = await supabase
    .from('contact_requests')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}

// ── Helpers ──

export function generateSlug(address: string): string {
  return address
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}
