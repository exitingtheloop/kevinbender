import { useState, useRef, useCallback } from 'react';
import {
  Upload, Trash2, Star, ArrowUp, ArrowDown, Link as LinkIcon,
  Loader2, AlertCircle, ImagePlus, Save, RotateCcw,
} from 'lucide-react';
import {
  addAsset, deleteAsset, setCoverImage, reorderAssets,
} from '../../services/admin';
import { uploadImage, deleteImage, isWasabiUrl } from '../../services/wasabi';
import type { ListingAsset } from '../../lib/database.types';

interface Props {
  listingId: string;
  listingSlug: string;
  initialAssets: ListingAsset[];
}

// Pending image to be uploaded on save
interface PendingUpload {
  tempId: string;
  file: File;
  previewUrl: string;
}

export function ListingAssetsManager({ listingId, listingSlug, initialAssets }: Props) {
  const sorted = [...initialAssets].sort((a, b) => a.order - b.order);

  // "Committed" state = what's in the DB right now
  const [committed, setCommitted] = useState<ListingAsset[]>(sorted);

  // "Draft" state = what the user sees and edits locally
  const [draft, setDraft] = useState<ListingAsset[]>(sorted);
  const [pendingUploads, setPendingUploads] = useState<PendingUpload[]>([]);
  const [deletedIds, setDeletedIds] = useState<string[]>([]);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasChanges = useCallback(() => {
    if (pendingUploads.length > 0 || deletedIds.length > 0) return true;
    if (draft.length !== committed.length) return true;
    for (let i = 0; i < draft.length; i++) {
      if (draft[i].id !== committed[i].id) return true;
      if (draft[i].order !== committed[i].order) return true;
      if (draft[i].is_cover !== committed[i].is_cover) return true;
    }
    return false;
  }, [draft, committed, pendingUploads, deletedIds]);

  // ── Local staging actions (no DB calls) ──

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const newPending: PendingUpload[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) continue;
      newPending.push({
        tempId: `pending-${Date.now()}-${i}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }
    setPendingUploads((prev) => [...prev, ...newPending]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUrlAdd = () => {
    if (!urlInput.trim()) return;
    // Add as a fake asset in draft (will be created on save)
    const tempAsset: ListingAsset = {
      id: `url-pending-${Date.now()}`,
      listing_id: listingId,
      url: urlInput.trim(),
      type: 'image',
      is_cover: draft.length === 0 && pendingUploads.length === 0,
      order: draft.length + pendingUploads.length + 1,
      created_at: new Date().toISOString(),
    };
    setDraft((prev) => [...prev, tempAsset]);
    setUrlInput('');
    setShowUrlInput(false);
  };

  const handleDeleteExisting = (asset: ListingAsset) => {
    // If it's a URL-pending asset (not yet in DB), just remove from draft
    if (asset.id.startsWith('url-pending-')) {
      setDraft((prev) => prev.filter((a) => a.id !== asset.id));
      return;
    }
    setDeletedIds((prev) => [...prev, asset.id]);
    setDraft((prev) => prev.filter((a) => a.id !== asset.id));
  };

  const handleDeletePending = (tempId: string) => {
    setPendingUploads((prev) => {
      const item = prev.find((p) => p.tempId === tempId);
      if (item) URL.revokeObjectURL(item.previewUrl);
      return prev.filter((p) => p.tempId !== tempId);
    });
  };

  const handleSetCover = (assetId: string) => {
    setDraft((prev) => prev.map((a) => ({ ...a, is_cover: a.id === assetId })));
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= draft.length) return;
    setDraft((prev) => {
      const updated = [...prev];
      [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
      return updated.map((a, i) => ({ ...a, order: i + 1 }));
    });
  };

  const handleDiscard = () => {
    // Revoke pending previews
    pendingUploads.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setDraft([...committed]);
    setPendingUploads([]);
    setDeletedIds([]);
    setError('');
    setSuccess('');
  };

  // ── Save all changes to DB ──

  const handleSave = async () => {
    setShowConfirm(false);
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      // 1. Delete removed assets
      for (const id of deletedIds) {
        const asset = committed.find((a) => a.id === id);
        if (asset && isWasabiUrl(asset.url)) {
          await deleteImage(asset.url);
        }
        await deleteAsset(id);
      }

      // 2. Upload new files to Wasabi and insert into DB
      const uploadedAssets: ListingAsset[] = [];
      for (const pending of pendingUploads) {
        setUploading(true);
        const url = await uploadImage(pending.file, listingSlug);
        const nextOrder = draft.length + uploadedAssets.length + 1;
        const asset = await addAsset({
          listing_id: listingId,
          url,
          type: 'image',
          is_cover: draft.length === 0 && uploadedAssets.length === 0,
          order: nextOrder,
        });
        uploadedAssets.push(asset);
        URL.revokeObjectURL(pending.previewUrl);
      }
      setUploading(false);

      // 3. Insert URL-pending assets
      const urlPendingAssets = draft.filter((a) => a.id.startsWith('url-pending-'));
      const insertedUrlAssets: ListingAsset[] = [];
      for (const urlAsset of urlPendingAssets) {
        const asset = await addAsset({
          listing_id: listingId,
          url: urlAsset.url,
          type: 'image',
          is_cover: urlAsset.is_cover,
          order: urlAsset.order,
        });
        insertedUrlAssets.push(asset);
      }

      // 4. Update cover image
      const realDraft = draft.filter((a) => !a.id.startsWith('url-pending-'));
      const coverAsset = realDraft.find((a) => a.is_cover);
      if (coverAsset) {
        await setCoverImage(listingId, coverAsset.id);
      }

      // 5. Reorder existing assets
      const reorderData = realDraft.map((a, i) => ({ id: a.id, order: i + 1 }));
      await reorderAssets(reorderData);

      // Build final state
      const finalAssets = [
        ...realDraft.map((a, i) => ({ ...a, order: i + 1, is_cover: coverAsset?.id === a.id })),
        ...insertedUrlAssets,
        ...uploadedAssets,
      ].sort((a, b) => a.order - b.order);

      setCommitted(finalAssets);
      setDraft(finalAssets);
      setPendingUploads([]);
      setDeletedIds([]);
      setSuccess('Images saved successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save changes');
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  // Combined view: draft assets + pending uploads
  const allItems = [
    ...draft.map((a) => ({ kind: 'existing' as const, asset: a })),
    ...pendingUploads.map((p) => ({ kind: 'pending' as const, pending: p })),
  ];

  return (
    <div className="bg-white border border-stone-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-stone-900">Images</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowUrlInput(!showUrlInput)}
            className="inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-stone-900 border border-stone-300 px-3 py-1.5 transition-colors"
          >
            <LinkIcon className="w-3.5 h-3.5" />
            Add URL
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={saving}
            className="inline-flex items-center gap-1.5 text-sm bg-stone-900 text-white px-3 py-1.5 hover:bg-stone-800 transition-colors disabled:opacity-50"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFilesSelected(e.target.files)}
            className="hidden"
          />
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-4 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 mb-4 text-sm">
          {success}
        </div>
      )}

      {showUrlInput && (
        <div className="flex gap-2 mb-4">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="flex-1 px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-stone-500"
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleUrlAdd())}
          />
          <button
            onClick={handleUrlAdd}
            disabled={!urlInput.trim()}
            className="px-4 py-2 text-sm bg-stone-900 text-white hover:bg-stone-800 transition-colors disabled:opacity-50"
          >
            Add
          </button>
        </div>
      )}

      {allItems.length === 0 ? (
        <div
          className="border-2 border-dashed border-stone-300 py-12 text-center cursor-pointer hover:border-stone-400 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <ImagePlus className="w-8 h-8 text-stone-400 mx-auto mb-2" />
          <p className="text-stone-500 text-sm">Click to upload images or use "Add URL"</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {allItems.map((item, index) => {
            if (item.kind === 'pending') {
              return (
                <div key={item.pending.tempId} className="relative group border-2 border-dashed border-amber-300 rounded overflow-hidden bg-amber-50">
                  <img
                    src={item.pending.previewUrl}
                    alt="Pending upload"
                    className="w-full aspect-square object-cover opacity-75"
                  />
                  <div className="absolute top-2 left-2 bg-amber-500 text-white text-xs px-2 py-0.5 rounded">
                    Pending
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button
                      onClick={() => handleDeletePending(item.pending.tempId)}
                      className="p-1.5 bg-red-500/90 rounded hover:bg-red-500 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  <div className="text-xs text-amber-600 px-2 py-1 truncate">
                    {item.pending.file.name}
                  </div>
                </div>
              );
            }

            const asset = item.asset;
            const draftIndex = draft.findIndex((a) => a.id === asset.id);

            return (
              <div key={asset.id} className={`relative group border rounded overflow-hidden ${
                asset.id.startsWith('url-pending-') ? 'border-2 border-dashed border-blue-300 bg-blue-50' : 'border-stone-200'
              }`}>
                <img
                  src={asset.url}
                  alt={`Image ${index + 1}`}
                  className={`w-full aspect-square object-cover ${asset.id.startsWith('url-pending-') ? 'opacity-75' : ''}`}
                />
                {asset.is_cover && (
                  <div className="absolute top-2 left-2 bg-stone-900 text-white text-xs px-2 py-0.5 rounded">
                    Cover
                  </div>
                )}
                {asset.id.startsWith('url-pending-') && !asset.is_cover && (
                  <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-2 py-0.5 rounded">
                    New URL
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex items-center gap-1">
                    {!asset.is_cover && (
                      <button
                        onClick={() => handleSetCover(asset.id)}
                        className="p-1.5 bg-white/90 rounded hover:bg-white transition-colors"
                        title="Set as cover"
                      >
                        <Star className="w-4 h-4 text-stone-700" />
                      </button>
                    )}
                    {draftIndex > 0 && (
                      <button
                        onClick={() => handleMove(draftIndex, 'up')}
                        className="p-1.5 bg-white/90 rounded hover:bg-white transition-colors"
                        title="Move left"
                      >
                        <ArrowUp className="w-4 h-4 text-stone-700" />
                      </button>
                    )}
                    {draftIndex < draft.length - 1 && (
                      <button
                        onClick={() => handleMove(draftIndex, 'down')}
                        className="p-1.5 bg-white/90 rounded hover:bg-white transition-colors"
                        title="Move right"
                      >
                        <ArrowDown className="w-4 h-4 text-stone-700" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteExisting(asset)}
                      className="p-1.5 bg-red-500/90 rounded hover:bg-red-500 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
                <div className="text-xs text-stone-500 px-2 py-1 truncate">
                  #{asset.order}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Save / Discard bar */}
      {hasChanges() && (
        <div className="mt-4 flex items-center justify-between bg-amber-50 border border-amber-200 px-4 py-3 rounded">
          <p className="text-amber-800 text-sm font-medium">You have unsaved image changes.</p>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDiscard}
              disabled={saving}
              className="inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-stone-900 border border-stone-300 bg-white px-3 py-1.5 transition-colors disabled:opacity-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Discard
            </button>
            <button
              onClick={() => setShowConfirm(true)}
              disabled={saving}
              className="inline-flex items-center gap-1.5 text-sm bg-stone-900 text-white px-4 py-1.5 hover:bg-stone-800 transition-colors disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              {saving ? (uploading ? 'Uploading...' : 'Saving...') : 'Save Changes'}
            </button>
          </div>
        </div>
      )}

      {/* Confirmation modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white border border-stone-200 p-6 max-w-sm w-full">
            <h3 className="text-lg font-medium text-stone-900 mb-2">Save Image Changes?</h3>
            <div className="text-stone-600 text-sm mb-6 space-y-1">
              {pendingUploads.length > 0 && (
                <p>• {pendingUploads.length} image{pendingUploads.length > 1 ? 's' : ''} will be uploaded</p>
              )}
              {draft.filter((a) => a.id.startsWith('url-pending-')).length > 0 && (
                <p>• {draft.filter((a) => a.id.startsWith('url-pending-')).length} URL image{draft.filter((a) => a.id.startsWith('url-pending-')).length > 1 ? 's' : ''} will be added</p>
              )}
              {deletedIds.length > 0 && (
                <p>• {deletedIds.length} image{deletedIds.length > 1 ? 's' : ''} will be deleted</p>
              )}
              {deletedIds.length === 0 && pendingUploads.length === 0 && draft.filter((a) => a.id.startsWith('url-pending-')).length === 0 && (
                <p>• Image order/cover changes will be applied</p>
              )}
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 text-sm text-stone-600 hover:text-stone-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 text-sm bg-stone-900 text-white hover:bg-stone-800 transition-colors"
              >
                Confirm & Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
