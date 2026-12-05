import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Save, X } from 'lucide-react';
import { upsertProject, deleteProject } from '../../services/portfolioService';
import { STORAGE_BUCKETS } from '../../lib/supabase';
import MediaUploader from '../MediaUploader';
import { Field, PreviewPane, PublishedBadge, StatusBanner, inputClass } from '../AdminUI';

const EMPTY_PROJECT = {
  title: '',
  description: '',
  image_url: '',
  github_url: '',
  live_url: '',
  technologiesText: '',
  display_order: 0,
  is_published: true,
};

export default function ProjectsManager({ data, onReload }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ message: '', type: 'success' });

  const startEdit = (proj) => {
    setEditingId(proj.id);
    setForm({
      title: proj.title || '',
      description: proj.description || '',
      image_url: proj.image_url || '',
      github_url: proj.github_url || '',
      live_url: proj.live_url || '',
      technologiesText: Array.isArray(proj.technologies) ? proj.technologies.join(', ') : '',
      display_order: proj.display_order ?? 0,
      is_published: proj.is_published ?? true,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...EMPTY_PROJECT, display_order: data.projects.length + 1 });
  };

  const parsedTechs = form.technologiesText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ message: '', type: 'success' });
    try {
      await upsertProject(
        {
          title: form.title,
          description: form.description,
          image_url: form.image_url,
          github_url: form.github_url,
          live_url: form.live_url,
          technologies: parsedTechs,
          display_order: Number(form.display_order) || 0,
          is_published: form.is_published,
        },
        editingId
      );
      await onReload();
      setStatus({ message: editingId ? 'Project updated.' : 'Project added.', type: 'success' });
      resetForm();
    } catch (err) {
      setStatus({ message: err.message || 'Failed to save project.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await deleteProject(id);
      await onReload();
      setStatus({ message: 'Project deleted.', type: 'success' });
    } catch (err) {
      setStatus({ message: err.message || 'Failed to delete project.', type: 'error' });
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <div className="xl:col-span-7 space-y-6">
        <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">{editingId ? 'Edit Project' : 'Add Project'}</h3>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-xs text-zinc-400 hover:text-white flex items-center gap-1">
                <X className="w-3.5 h-3.5" /> Cancel Edit
              </button>
            )}
          </div>

          <StatusBanner message={status.message} type={status.type} />

          <Field label="Project Title">
            <input
              className={inputClass}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </Field>

          <Field label="Description">
            <textarea
              rows={3}
              className={inputClass}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </Field>

          <MediaUploader
            label="Project Cover / Screenshot"
            value={form.image_url}
            onChange={(url) => setForm({ ...form, image_url: url })}
            bucket={STORAGE_BUCKETS.IMAGES}
            folder="projects"
            accept="image/jpeg,image/png,image/webp"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="GitHub URL">
              <input
                className={inputClass}
                placeholder="https://github.com/..."
                value={form.github_url}
                onChange={(e) => setForm({ ...form, github_url: e.target.value })}
              />
            </Field>
            <Field label="Live Demo URL">
              <input
                className={inputClass}
                placeholder="https://..."
                value={form.live_url}
                onChange={(e) => setForm({ ...form, live_url: e.target.value })}
              />
            </Field>
            <Field label="Technologies (comma-separated)">
              <input
                className={inputClass}
                placeholder="React, Supabase, Tailwind"
                value={form.technologiesText}
                onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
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
            Published on portfolio
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : editingId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {saving ? 'Saving...' : editingId ? 'Update Project' : 'Add Project'}
          </button>
        </form>

        <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-6 space-y-3">
          <h3 className="text-sm uppercase tracking-widest text-zinc-400 font-semibold">
            Projects ({data.projects.length})
          </h3>
          <div className="divide-y divide-white/5">
            {data.projects.map((proj) => (
              <div key={proj.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  {proj.image_url && (
                    <img src={proj.image_url} alt={proj.title} className="w-12 h-9 rounded-lg object-cover bg-zinc-800 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white truncate">{proj.title}</span>
                      <PublishedBadge published={proj.is_published} />
                    </div>
                    <p className="text-xs text-zinc-500 truncate">
                      {(proj.technologies || []).join(', ') || 'No tech tags'} • Order #{proj.display_order ?? 0}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => startEdit(proj)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(proj.id)} className="p-2 rounded-lg bg-rose-950/40 hover:bg-rose-950 text-rose-300">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="xl:col-span-5 sticky top-24">
        <PreviewPane title="Project Card Live Preview">
          <div className="rounded-2xl overflow-hidden bg-zinc-950 border border-white/10">
            {form.image_url && (
              <div className="aspect-video w-full overflow-hidden bg-zinc-900">
                <img src={form.image_url} alt={form.title} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-5 space-y-3">
              <h4 className="text-xl font-bold text-white">{form.title || 'Project Title'}</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">{form.description || 'Project description preview...'}</p>
              {parsedTechs.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {parsedTechs.map((t, idx) => (
                    <span key={idx} className="px-2.5 py-0.5 rounded-full text-[11px] bg-white/5 border border-white/10 text-zinc-300">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </PreviewPane>
      </div>
    </div>
  );
}
