import React, { useState } from 'react';
import { Upload, Link as LinkIcon, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { uploadToStorage } from '../lib/supabase';

export default function MediaUploader({
  label,
  value,
  onChange,
  bucket,
  folder = 'uploads',
  accept = 'image/*',
  helperText,
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadedOk, setUploadedOk] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');
    setUploadedOk(false);

    try {
      const publicUrl = await uploadToStorage(bucket, file, folder);
      onChange(publicUrl);
      setUploadedOk(true);
    } catch (err) {
      setError(err.message || 'Upload failed. Ensure storage bucket & admin policies exist.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      {label && <label className="block text-xs uppercase tracking-widest text-zinc-400 font-semibold">{label}</label>}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <LinkIcon className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste URL or upload file..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/40"
          />
        </div>
        <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold uppercase tracking-wider text-white cursor-pointer transition-colors shrink-0">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          <span>{uploading ? 'Uploading...' : 'Upload'}</span>
          <input type="file" accept={accept} onChange={handleFileChange} disabled={uploading} className="hidden" />
        </label>
      </div>
      {helperText && <p className="text-xs text-zinc-500">{helperText}</p>}
      {uploadedOk && (
        <p className="text-xs text-emerald-400 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" /> Uploaded to Supabase Storage ({bucket})
        </p>
      )}
      {error && (
        <p className="text-xs text-rose-400 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5" /> {error}
        </p>
      )}
    </div>
  );
}
