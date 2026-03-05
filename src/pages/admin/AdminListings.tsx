import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, AlertCircle, Search } from 'lucide-react';
import { fetchAllListingsAdmin, deleteListing } from '../../services/admin';
import { formatPrice } from '../../services/listings';
import type { Listing, ListingAsset } from '../../lib/database.types';

type ListingWithAssets = Listing & { listing_assets: ListingAsset[] };

export function AdminListings() {
  const [listings, setListings] = useState<ListingWithAssets[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadListings = async () => {
    try {
      setLoading(true);
      const data = await fetchAllListingsAdmin();
      setListings(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadListings(); }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await deleteListing(deleteId);
      setListings((prev) => prev.filter((l) => l.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = listings.filter((l) =>
    `${l.address} ${l.city} ${l.slug}`.toLowerCase().includes(search.toLowerCase())
  );

  const statusColors: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    sold: 'bg-stone-200 text-stone-700',
  };

  const getCover = (l: ListingWithAssets) =>
    l.listing_assets?.find((a) => a.is_cover)?.url || l.listing_assets?.[0]?.url || '';

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-medium text-stone-900">Listings</h1>
        <Link
          to="/admin/listings/new"
          className="inline-flex items-center gap-2 bg-stone-900 text-white px-4 py-2 text-sm hover:bg-stone-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add New Listing
        </Link>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-4 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
        <input
          type="text"
          placeholder="Search listings..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500 bg-white"
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-stone-500 text-sm">Loading listings...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-stone-500 text-sm">
          {search ? 'No listings match your search.' : 'No listings yet.'}
        </div>
      ) : (
        <div className="bg-white border border-stone-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50">
                  <th className="text-left px-4 py-3 font-medium text-stone-600">Property</th>
                  <th className="text-left px-4 py-3 font-medium text-stone-600 hidden md:table-cell">City</th>
                  <th className="text-left px-4 py-3 font-medium text-stone-600">Status</th>
                  <th className="text-left px-4 py-3 font-medium text-stone-600 hidden sm:table-cell">Price</th>
                  <th className="text-left px-4 py-3 font-medium text-stone-600 hidden lg:table-cell">Images</th>
                  <th className="text-right px-4 py-3 font-medium text-stone-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((listing) => (
                  <tr key={listing.id} className="border-b border-stone-100 hover:bg-stone-50/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {getCover(listing) && (
                          <img
                            src={getCover(listing)}
                            alt=""
                            className="w-12 h-12 object-cover rounded flex-shrink-0 hidden sm:block"
                          />
                        )}
                        <div>
                          <div className="font-medium text-stone-900">{listing.address}</div>
                          <div className="text-stone-500 text-xs md:hidden">{listing.city}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-stone-600 hidden md:table-cell">{listing.city}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded ${statusColors[listing.status] || ''}`}>
                        {listing.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-stone-600 hidden sm:table-cell">{formatPrice(listing.price)}</td>
                    <td className="px-4 py-3 text-stone-600 hidden lg:table-cell">{listing.listing_assets?.length || 0}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to={`/admin/listings/${listing.id}`}
                          className="p-1.5 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded transition-colors"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteId(listing.id)}
                          className="p-1.5 text-stone-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white border border-stone-200 p-6 max-w-sm w-full">
            <h3 className="text-lg font-medium text-stone-900 mb-2">Delete Listing</h3>
            <p className="text-stone-600 text-sm mb-6">
              Are you sure you want to delete this listing? This action cannot be undone and will also remove all associated images.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 text-sm text-stone-600 hover:text-stone-900 transition-colors"
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 text-sm bg-red-600 text-white hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
