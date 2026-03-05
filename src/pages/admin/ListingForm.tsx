import { useState, useEffect, type FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, AlertCircle, Loader2 } from 'lucide-react';
import {
  fetchListingById,
  createListing,
  updateListing,
  generateSlug,
} from '../../services/admin';
import { ListingAssetsManager } from './ListingAssetsManager';
import { ListingVideoManager } from './ListingVideoManager';
import type { Listing, ListingAsset } from '../../lib/database.types';

interface FormData {
  slug: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  status: 'active' | 'sold' | 'pending';
  price: string;
  bedrooms: string;
  bathrooms: string;
  square_feet: string;
  description: string;
  sold_date: string;
  video_url: string;
}

const emptyForm: FormData = {
  slug: '',
  address: '',
  city: '',
  state: 'CA',
  zip_code: '',
  status: 'active',
  price: '',
  bedrooms: '',
  bathrooms: '',
  square_feet: '',
  description: '',
  sold_date: '',
  video_url: '',
};

export function ListingForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isNew = id === 'new';

  const [form, setForm] = useState<FormData>(emptyForm);
  const [listing, setListing] = useState<(Listing & { listing_assets: ListingAsset[] }) | null>(null);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [autoSlug, setAutoSlug] = useState(true);

  useEffect(() => {
    if (!isNew && id) {
      fetchListingById(id)
        .then((data) => {
          setListing(data);
          setForm({
            slug: data.slug,
            address: data.address,
            city: data.city,
            state: data.state,
            zip_code: data.zip_code,
            status: data.status,
            price: data.price?.toString() || '',
            bedrooms: data.bedrooms?.toString() || '',
            bathrooms: data.bathrooms?.toString() || '',
            square_feet: data.square_feet?.toString() || '',
            description: data.description,
            sold_date: data.sold_date || '',
            video_url: data.video_url || '',
          });
          setAutoSlug(false);
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id, isNew]);

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'address' && autoSlug) {
        updated.slug = generateSlug(value);
      }
      return updated;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const payload = {
        slug: form.slug,
        address: form.address,
        city: form.city,
        state: form.state,
        zip_code: form.zip_code,
        status: form.status,
        price: form.price ? parseInt(form.price) : null,
        bedrooms: form.bedrooms ? parseInt(form.bedrooms) : null,
        bathrooms: form.bathrooms ? parseFloat(form.bathrooms) : null,
        square_feet: form.square_feet ? parseInt(form.square_feet) : null,
        description: form.description,
        sold_date: form.sold_date || null,
        video_url: form.video_url || null,
      };

      if (isNew) {
        const created = await createListing(payload);
        setSuccess('Listing created!');
        navigate(`/admin/listings/${created.id}`, { replace: true });
      } else if (id) {
        await updateListing(id, payload);
        setSuccess('Listing updated!');
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save listing');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-5 h-5 animate-spin text-stone-400" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-medium text-stone-900">
        {isNew ? 'Add New Listing' : 'Edit Listing'}
      </h1>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-sm">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white border border-stone-200 p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-stone-700 mb-1">Address *</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => handleChange('address', e.target.value)}
              required
              className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Slug *
              {autoSlug && isNew && (
                <span className="text-stone-400 font-normal ml-2">(auto-generated from address)</span>
              )}
            </label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => {
                setAutoSlug(false);
                handleChange('slug', e.target.value);
              }}
              required
              className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">City *</label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => handleChange('city', e.target.value)}
              required
              className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">State</label>
              <input
                type="text"
                value={form.state}
                onChange={(e) => handleChange('state', e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">ZIP Code *</label>
              <input
                type="text"
                value={form.zip_code}
                onChange={(e) => handleChange('zip_code', e.target.value)}
                required
                className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Status *</label>
            <select
              value={form.status}
              onChange={(e) => handleChange('status', e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500 bg-white"
            >
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="sold">Sold</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Price</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => handleChange('price', e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500"
              placeholder="850000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Bedrooms</label>
            <input
              type="number"
              value={form.bedrooms}
              onChange={(e) => handleChange('bedrooms', e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Bathrooms</label>
            <input
              type="number"
              step="0.5"
              value={form.bathrooms}
              onChange={(e) => handleChange('bathrooms', e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Square Feet</label>
            <input
              type="number"
              value={form.square_feet}
              onChange={(e) => handleChange('square_feet', e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Sold Date</label>
            <input
              type="date"
              value={form.sold_date}
              onChange={(e) => handleChange('sold_date', e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-stone-700 mb-1">Description *</label>
            <textarea
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              required
              rows={5}
              className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500 resize-y"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-stone-900 text-white px-6 py-2.5 text-sm hover:bg-stone-800 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : isNew ? 'Create Listing' : 'Save Changes'}
          </button>
        </div>
      </form>

      {/* Video manager (only for existing listings) */}
      {!isNew && listing && (
        <ListingVideoManager
          videoUrl={form.video_url}
          listingSlug={listing.slug}
          onChange={(url) => handleChange('video_url', url)}
        />
      )}

      {/* Asset manager (only for existing listings) */}
      {!isNew && listing && (
        <ListingAssetsManager
          listingId={listing.id}
          listingSlug={listing.slug}
          initialAssets={listing.listing_assets || []}
        />
      )}
    </div>
  );
}
