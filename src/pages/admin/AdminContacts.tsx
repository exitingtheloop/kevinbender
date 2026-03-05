import { useState, useEffect } from 'react';
import { AlertCircle, Trash2, ChevronDown } from 'lucide-react';
import {
  fetchContactRequests,
  updateContactStatus,
  deleteContactRequest,
} from '../../services/admin';

interface ContactWithListing {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  interest: string | null;
  listing_id: string | null;
  created_at: string;
  status: string;
  listings: { address: string; city: string } | null;
}

const statusOptions = ['new', 'contacted', 'closed'];
const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-800',
  contacted: 'bg-yellow-100 text-yellow-800',
  closed: 'bg-stone-200 text-stone-600',
};

export function AdminContacts() {
  const [contacts, setContacts] = useState<ContactWithListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const data = await fetchContactRequests();
      setContacts(data as ContactWithListing[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadContacts(); }, []);

  const handleStatusChange = async (id: string, status: string) => {
    setError('');
    try {
      await updateContactStatus(id, status);
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status } : c))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await deleteContactRequest(deleteId);
      setContacts((prev) => prev.filter((c) => c.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete');
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

  return (
    <div>
      <h1 className="text-2xl font-medium text-stone-900 mb-6">Contact Requests</h1>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-4 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-stone-500 text-sm">Loading contacts...</div>
      ) : contacts.length === 0 ? (
        <div className="text-center py-12 text-stone-500 text-sm">No contact requests yet.</div>
      ) : (
        <div className="space-y-3">
          {contacts.map((contact) => (
            <div key={contact.id} className="bg-white border border-stone-200 p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-medium text-stone-900">{contact.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${statusColors[contact.status] || statusColors.new}`}>
                      {contact.status}
                    </span>
                  </div>
                  <div className="text-sm text-stone-600 space-y-0.5">
                    <div>
                      <a href={`mailto:${contact.email}`} className="hover:text-stone-900 underline">
                        {contact.email}
                      </a>
                      {contact.phone && (
                        <>
                          {' · '}
                          <a href={`tel:${contact.phone}`} className="hover:text-stone-900 underline">
                            {contact.phone}
                          </a>
                        </>
                      )}
                    </div>
                    {contact.interest && <div>Interest: {contact.interest}</div>}
                    {contact.listings && (
                      <div>Listing: {contact.listings.address}, {contact.listings.city}</div>
                    )}
                    {contact.message && (
                      <div className="mt-2 text-stone-700 bg-stone-50 p-3 text-sm rounded">
                        {contact.message}
                      </div>
                    )}
                    <div className="text-xs text-stone-400 mt-1">{formatDate(contact.created_at)}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="relative">
                    <select
                      value={contact.status}
                      onChange={(e) => handleStatusChange(contact.id, e.target.value)}
                      className="appearance-none border border-stone-300 text-sm pl-3 pr-8 py-1.5 bg-white focus:outline-none focus:border-stone-500 cursor-pointer"
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
                  </div>
                  <button
                    onClick={() => setDeleteId(contact.id)}
                    className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white border border-stone-200 p-6 max-w-sm w-full">
            <h3 className="text-lg font-medium text-stone-900 mb-2">Delete Contact</h3>
            <p className="text-stone-600 text-sm mb-6">
              Are you sure you want to delete this contact request?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 text-sm text-stone-600 hover:text-stone-900"
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 text-sm bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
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
