import { useState, useRef } from 'react';
import {
  Upload, Trash2, Link as LinkIcon, Loader2, AlertCircle, Video, Save,
} from 'lucide-react';
import { uploadVideo, deleteFile, isWasabiUrl } from '../../services/wasabi';

interface Props {
  videoUrl: string;
  listingSlug: string;
  onChange: (url: string) => void;
}

export function ListingVideoManager({ videoUrl, listingSlug, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [pendingFile, setPendingFile] = useState<{ file: File; previewUrl: string } | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasVideo = !!videoUrl || !!pendingFile;
  const hasPendingChanges = !!pendingFile;

  const handleFileSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!file.type.startsWith('video/')) {
      setError('Please select a video file');
      return;
    }
    setError('');
    if (pendingFile) URL.revokeObjectURL(pendingFile.previewUrl);
    setPendingFile({ file, previewUrl: URL.createObjectURL(file) });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUrlAdd = () => {
    if (!urlInput.trim()) return;
    onChange(urlInput.trim());
    setUrlInput('');
    setShowUrlInput(false);
    // Clear pending file if any
    if (pendingFile) {
      URL.revokeObjectURL(pendingFile.previewUrl);
      setPendingFile(null);
    }
  };

  const handleRemoveVideo = () => {
    onChange('');
    if (pendingFile) {
      URL.revokeObjectURL(pendingFile.previewUrl);
      setPendingFile(null);
    }
  };

  const handleDiscardPending = () => {
    if (pendingFile) {
      URL.revokeObjectURL(pendingFile.previewUrl);
      setPendingFile(null);
    }
  };

  const handleSaveUpload = async () => {
    if (!pendingFile) return;
    setShowConfirm(false);
    setError('');
    setSaving(true);
    setUploading(true);

    try {
      // Delete old video from Wasabi if applicable
      if (videoUrl && isWasabiUrl(videoUrl)) {
        await deleteFile(videoUrl);
      }
      const url = await uploadVideo(pendingFile.file, listingSlug);
      onChange(url);
      URL.revokeObjectURL(pendingFile.previewUrl);
      setPendingFile(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Video upload failed');
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  return (
    <div className="bg-white border border-stone-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-stone-900">Video</h2>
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
            accept="video/*"
            onChange={(e) => handleFileSelected(e.target.files)}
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

      {showUrlInput && (
        <div className="flex gap-2 mb-4">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://s3.us-west-1.wasabisys.com/kevinbender/videos/..."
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

      {/* Current video */}
      {videoUrl && !pendingFile && (
        <div className="border border-stone-200 rounded overflow-hidden">
          <video
            src={videoUrl}
            controls
            className="w-full max-h-64 bg-black"
          />
          <div className="flex items-center justify-between px-3 py-2 bg-stone-50">
            <span className="text-xs text-stone-500 truncate flex-1 mr-2">{videoUrl}</span>
            <button
              onClick={handleRemoveVideo}
              className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-800 transition-colors flex-shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove
            </button>
          </div>
        </div>
      )}

      {/* Pending upload preview */}
      {pendingFile && (
        <div className="border-2 border-dashed border-amber-300 rounded overflow-hidden bg-amber-50">
          <video
            src={pendingFile.previewUrl}
            controls
            className="w-full max-h-64 bg-black"
          />
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex items-center gap-2 text-xs text-amber-700 truncate flex-1 mr-2">
              <span className="bg-amber-500 text-white px-1.5 py-0.5 rounded text-xs flex-shrink-0">Pending</span>
              <span className="truncate">{pendingFile.file.name} ({(pendingFile.file.size / (1024 * 1024)).toFixed(1)} MB)</span>
            </div>
            <button
              onClick={handleDiscardPending}
              className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-800 transition-colors flex-shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Discard
            </button>
          </div>
        </div>
      )}

      {/* No video */}
      {!hasVideo && (
        <div
          className="border-2 border-dashed border-stone-300 py-12 text-center cursor-pointer hover:border-stone-400 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <Video className="w-8 h-8 text-stone-400 mx-auto mb-2" />
          <p className="text-stone-500 text-sm">Click to upload a video or use "Add URL"</p>
        </div>
      )}

      {/* Save bar for pending upload */}
      {hasPendingChanges && (
        <div className="mt-4 flex items-center justify-between bg-amber-50 border border-amber-200 px-4 py-3 rounded">
          <p className="text-amber-800 text-sm font-medium">Video ready to upload.</p>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDiscardPending}
              disabled={saving}
              className="inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-stone-900 border border-stone-300 bg-white px-3 py-1.5 transition-colors disabled:opacity-50"
            >
              Discard
            </button>
            <button
              onClick={() => setShowConfirm(true)}
              disabled={saving}
              className="inline-flex items-center gap-1.5 text-sm bg-stone-900 text-white px-4 py-1.5 hover:bg-stone-800 transition-colors disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              {uploading ? 'Uploading...' : 'Save Video'}
            </button>
          </div>
        </div>
      )}

      {/* Confirmation modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white border border-stone-200 p-6 max-w-sm w-full">
            <h3 className="text-lg font-medium text-stone-900 mb-2">Upload Video?</h3>
            <p className="text-stone-600 text-sm mb-6">
              This will upload <strong>{pendingFile?.file.name}</strong> ({pendingFile ? (pendingFile.file.size / (1024 * 1024)).toFixed(1) : 0} MB) to Wasabi
              {videoUrl ? ' and replace the current video' : ''}.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 text-sm text-stone-600 hover:text-stone-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveUpload}
                className="px-4 py-2 text-sm bg-stone-900 text-white hover:bg-stone-800 transition-colors"
              >
                Confirm & Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
