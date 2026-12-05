import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Save, X } from 'lucide-react';
import { upsertBlog, deleteBlog } from '../../services/portfolioService';
import { STORAGE_BUCKETS } from '../../lib/supabase';
import { ArticleContent } from '../../components/Blogs';
import MediaUploader from '../MediaUploader';
import { Field, PreviewPane, PublishedBadge, StatusBanner, inputClass } from '../AdminUI';

const EMPTY_BLOG = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  cover_image: '',
  status: 'draft',
};

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export default function BlogManager({ data, onReload }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_BLOG);
  const [saving, setSaving] = useState(false);
  const [statusBanner, setStatusBanner] = useState({ message: '', type: 'success' });

  const startEdit = (blog) => {
    setEditingId(blog.id);
    setForm({
      title: blog.title || '',
      slug: blog.slug || '',
      excerpt: blog.excerpt || '',
      content: blog.content || '',
      cover_image: blog.cover_image || '',
      status: blog.status || 'draft',
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_BLOG);
  };

  const handleTitleChange = (val) => {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: editingId ? prev.slug : slugify(val),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusBanner({ message: '', type: 'success' });
    try {
      await upsertBlog(
        {
          ...form,
          slug: form.slug || slugify(form.title),
        },
        editingId
      );
      await onReload();
      setStatusBanner({ message: editingId ? 'Blog post updated.' : 'Blog post created.', type: 'success' });
      resetForm();
    } catch (err) {
      setStatusBanner({ message: err.message || 'Failed to save blog post.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this blog post?')) return;
    try {
      await deleteBlog(id);
      await onReload();
      setStatusBanner({ message: 'Blog post deleted.', type: 'success' });
    } catch (err) {
      setStatusBanner({ message: err.message || 'Failed to delete blog post.', type: 'error' });
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <div className="xl:col-span-7 space-y-6">
        <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">{editingId ? 'Edit Article' : 'Write New Article'}</h3>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-xs text-zinc-400 hover:text-white flex items-center gap-1">
                <X className="w-3.5 h-3.5" /> Cancel Edit
              </button>
            )}
          </div>

          <StatusBanner message={statusBanner.message} type={statusBanner.type} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Article Title">
              <input
                className={inputClass}
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                required
              />
            </Field>
            <Field label="URL Slug">
              <input
                className={inputClass}
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
                required
              />
            </Field>
          </div>

          <MediaUploader
            label="Cover Image"
            value={form.cover_image}
            onChange={(url) => setForm({ ...form, cover_image: url })}
            bucket={STORAGE_BUCKETS.IMAGES}
            folder="blogs"
            accept="image/jpeg,image/png,image/webp"
          />

          <Field label="Excerpt / Summary">
            <textarea
              rows={2}
              className={inputClass}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            />
          </Field>

          <Field label="Article Content (supports ## Headings & - Bullet lists)" hint="Separate paragraphs with a blank line.">
            <textarea
              rows={10}
              className={`${inputClass} font-mono text-xs`}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
            />
          </Field>

          <Field label="Publish Status">
            <select
              className={inputClass}
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="draft">Draft (Hidden from public)</option>
              <option value="published">Published (Visible on portfolio)</option>
            </select>
          </Field>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : editingId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {saving ? 'Saving...' : editingId ? 'Update Article' : 'Save Article'}
          </button>
        </form>

        <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-6 space-y-3">
          <h3 className="text-sm uppercase tracking-widest text-zinc-400 font-semibold">
            Articles ({data.blogs.length})
          </h3>
          <div className="divide-y divide-white/5">
            {data.blogs.map((blog) => (
              <div key={blog.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white truncate">{blog.title}</span>
                    <PublishedBadge published={blog.status === 'published'} trueLabel="Published" falseLabel="Draft" />
                  </div>
                  <p className="text-xs text-zinc-500 truncate">/{blog.slug}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => startEdit(blog)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(blog.id)} className="p-2 rounded-lg bg-rose-950/40 hover:bg-rose-950 text-rose-300">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="xl:col-span-5 sticky top-24">
        <PreviewPane title="Article Live Preview">
          <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
            {form.cover_image && (
              <img src={form.cover_image} alt={form.title} className="w-full aspect-video object-cover rounded-xl bg-zinc-800" />
            )}
            <h3 className="text-2xl font-bold text-white">{form.title || 'Untitled Article'}</h3>
            {form.excerpt && <p className="text-sm text-zinc-400 italic border-l-2 border-white/20 pl-3">{form.excerpt}</p>}
            <ArticleContent content={form.content || 'Start writing your article content...'} />
          </div>
        </PreviewPane>
      </div>
    </div>
  );
}
