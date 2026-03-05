import { useState, useEffect } from 'react';
import type { ListingWithDetails } from '../lib/database.types';
import { fetchListings, fetchListingBySlug, fetchFeaturedListings } from '../services/listings';

export function useListings() {
  const [listings, setListings] = useState<ListingWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchListings();
        setListings(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch listings');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return { listings, loading, error };
}

export function useFeaturedListings(limit = 4) {
  const [listings, setListings] = useState<ListingWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchFeaturedListings(limit);
        setListings(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch listings');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [limit]);

  return { listings, loading, error };
}

export function useListing(slug: string) {
  const [listing, setListing] = useState<ListingWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      if (!slug) {
        setLoading(false);
        return;
      }
      try {
        const data = await fetchListingBySlug(slug);
        setListing(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch listing');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  return { listing, loading, error };
}
