import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Save, X } from 'lucide-react';
import { upsertGalleryItem, deleteGalleryItem } from '../../services/portfolioService';
import { STORAGE_BUCKETS } from '../../lib/supabase';
import MediaUploader from '../MediaUploader';
import { Field, PreviewPane, PublishedBadge, StatusBanner, inputClass } from '../AdminUI';

const EMPTY_GALLERY = {
  title: '',
  description: '',
  image_url: '',
  category: 'Hackathon',
  display_order: 0,
  is_published: true,
};

export default function GalleryManager({ data, onReload }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_GALLERY);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ message: '', type: 'success' });

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title || '',
      description: item.description || '',
      image_url: item.image_url || '',
      category: item.category || 'Hackathon',
      display_order: item.display_order ?? 0,
      is_published: item.is_published ?? true,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...EMPTY_GALLERY, display_order: data.gallery.length + 1 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.image_url) {
      setStatus({ message: 'Please upload an image or provide an image URL.', type: 'error' });
      return;
    }
    setSaving(true);
    setStatus({ message: '', type: 'success' });
    try {
      await upsertGalleryItem(
        {
          ...form,
          display_order: Number(form.display_order) || 0,
        },
        editingId
      );
      await onReload();
      setStatus({ message: editingId ? 'Gallery item updated.' : 'Gallery image added.', type: 'success' });
      resetForm();
    } catch (err) {
      setStatus({ message: err.message || 'Failed to save gallery item.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this gallery item?')) return;
    try {
      await deleteGalleryItem(id);
      await onReload();
      setStatus({ message: 'Gallery item deleted.', type: 'success' });
    } catch (err) {
      setStatus({ message: err.message || 'Failed to delete gallery item.', type: 'error' });
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <div className="xl:col-span-7 space-y-6">
        <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">{editingId ? 'Edit Gallery Item' : 'Add Gallery Image'}</h3>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-xs text-zinc-400 hover:text-white flex items-center gap-1">
                <X className="w-3.5 h-3.5" /> Cancel Edit
              </button>
            )}
          </div>

          <StatusBanner message={status.message} type={status.type} />

          <MediaUploader
            label="Image File / URL"
            value={form.image_url}
            onChange={(url) => setForm({ ...form, image_url: url })}
            bucket={STORAGE_BUCKETS.IMAGES}
            folder="gallery"
            accept="image/jpeg,image/png,image/webp"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Title">
              <input
                className={inputClass}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </Field>
            <Field label="Category">
              <input
                className={inputClass}
                placeholder="Hackathon, Milestone, Event"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </Field>
            <Field label="Caption / Subtitle">
              <input
                className={inputClass}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </Field>
            <Field label="Display Order">
              <input
                type="number"
                className={inputClass}
                value={form.display_order}
                onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })}
              />
            </Field>
          </div>

          <label className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
            />
            Published in gallery
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : editingId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {saving ? 'Saving...' : editingId ? 'Update Item' : 'Add to Gallery'}
          </button>
        </form>

        <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-6 space-y-3">
          <h3 className="text-sm uppercase tracking-widest text-zinc-400 font-semibold">
            Gallery Items ({data.gallery.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.gallery.map((item) => (
              <div key={item.id} className="p-3 rounded-xl bg-zinc-950 border border-white/10 flex gap-3 items-center">
                <img src={item.image_url} alt={item.title} className="w-16 h-16 rounded-lg object-cover bg-zinc-900 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-white truncate">{item.title || 'Untitled'}</p>
                  </div>
                  <p className="text-[11px] text-zinc-500 truncate">{item.category || 'General'}</p>
                  <div className="mt-1">
                    <PublishedBadge published={item.is_published} />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 shrink-0">
                  <button onClick={() => startEdit(item)} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-1.5 rounded-lg bg-rose-950/40 hover:bg-rose-950 text-rose-300">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="xl:col-span-5 sticky top-24">
        <PreviewPane title="Gallery Card Live Preview">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950 border border-white/10">
            {form.image_url ? (
              <img src={form.image_url} alt={form.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-zinc-500">Upload or paste an image URL</div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4">
              {form.category && (
                <span className="inline-block text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-white/15 text-zinc-200 mb-1">
                  {form.category}
                </span>
              )}
              <p className="text-white font-bold">{form.title || 'Event Title'}</p>
              <p className="text-xs text-zinc-300">{form.description || 'Caption / Role'}</p>
            </div>
          </div>
        </PreviewPane>
      </div>
    </div>
  );
}
