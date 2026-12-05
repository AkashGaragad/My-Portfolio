import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Save, X } from 'lucide-react';
import { upsertExperience, deleteExperience } from '../../services/portfolioService';
import { Field, PreviewPane, PublishedBadge, StatusBanner, inputClass } from '../AdminUI';

const EMPTY_EXP = {
  company: '',
  job_title: '',
  description: '',
  start_date: '',
  end_date: '',
  is_current: false,
  display_order: 0,
  is_published: true,
};

export default function ExperienceManager({ data, onReload }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_EXP);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ message: '', type: 'success' });

  const startEdit = (exp) => {
    setEditingId(exp.id);
    setForm({
      company: exp.company || '',
      job_title: exp.job_title || '',
      description: exp.description || '',
      start_date: exp.start_date || '',
      end_date: exp.end_date || '',
      is_current: Boolean(exp.is_current),
      display_order: exp.display_order ?? 0,
      is_published: exp.is_published ?? true,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...EMPTY_EXP, display_order: data.experiences.length + 1 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ message: '', type: 'success' });
    try {
      await upsertExperience(
        {
          ...form,
          display_order: Number(form.display_order) || 0,
        },
        editingId
      );
      await onReload();
      setStatus({ message: editingId ? 'Experience updated.' : 'Experience added.', type: 'success' });
      resetForm();
    } catch (err) {
      setStatus({ message: err.message || 'Failed to save experience.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this experience entry?')) return;
    try {
      await deleteExperience(id);
      await onReload();
      setStatus({ message: 'Experience deleted.', type: 'success' });
    } catch (err) {
      setStatus({ message: err.message || 'Failed to delete experience.', type: 'error' });
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <div className="xl:col-span-7 space-y-6">
        <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">{editingId ? 'Edit Experience' : 'Add Experience / Education'}</h3>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-xs text-zinc-400 hover:text-white flex items-center gap-1">
                <X className="w-3.5 h-3.5" /> Cancel Edit
              </button>
            )}
          </div>

          <StatusBanner message={status.message} type={status.type} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Job Title / Degree">
              <input
                className={inputClass}
                placeholder="IT Technical Support Engineer (L1)"
                value={form.job_title}
                onChange={(e) => setForm({ ...form, job_title: e.target.value })}
                required
              />
            </Field>
            <Field label="Company / Institution">
              <input
                className={inputClass}
                placeholder="Terait Technologies Pvt Ltd"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                required
              />
            </Field>
            <Field label="Start Date">
              <input
                type="date"
                className={inputClass}
                value={form.start_date}
                onChange={(e) => setForm({ ...form, start_date: e.target.value })}
              />
            </Field>
            <Field label="End Date">
              <input
                type="date"
                disabled={form.is_current}
                className={`${inputClass} disabled:opacity-40`}
                value={form.is_current ? '' : form.end_date}
                onChange={(e) => setForm({ ...form, end_date: e.target.value })}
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
            <div className="flex flex-col justify-end gap-2 pb-1">
              <label className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_current}
                  onChange={(e) => setForm({ ...form, is_current: e.target.checked })}
                />
                Currently active (Present)
              </label>
              <label className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                />
                Published
              </label>
            </div>
          </div>

          <Field label="Description">
            <textarea
              rows={3}
              className={inputClass}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </Field>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : editingId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {saving ? 'Saving...' : editingId ? 'Update Entry' : 'Add Entry'}
          </button>
        </form>

        <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-6 space-y-3">
          <h3 className="text-sm uppercase tracking-widest text-zinc-400 font-semibold">
            Timeline Entries ({data.experiences.length})
          </h3>
          <div className="divide-y divide-white/5">
            {data.experiences.map((exp) => (
              <div key={exp.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white truncate">{exp.job_title}</span>
                    <PublishedBadge published={exp.is_published} />
                  </div>
                  <p className="text-xs text-zinc-400 truncate">{exp.company}</p>
                  <p className="text-[11px] text-zinc-500">
                    {exp.start_date || '—'} → {exp.is_current ? 'Present' : exp.end_date || '—'} • Order #{exp.display_order ?? 0}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => startEdit(exp)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(exp.id)} className="p-2 rounded-lg bg-rose-950/40 hover:bg-rose-950 text-rose-300">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="xl:col-span-5 sticky top-24">
        <PreviewPane title="Timeline Entry Live Preview">
          <div className="border-l border-white/20 pl-5 py-2 space-y-1.5">
            <span className="text-xs font-mono text-zinc-500">
              {form.start_date || 'Start'} — {form.is_current ? 'Present' : form.end_date || 'End'}
            </span>
            <h4 className="text-xl font-bold text-white">{form.job_title || 'Role Title'}</h4>
            <p className="text-sm text-zinc-300">{form.company || 'Company / Institution'}</p>
            {form.description && <p className="text-xs text-zinc-400 leading-relaxed pt-1">{form.description}</p>}
          </div>
        </PreviewPane>
      </div>
    </div>
  );
}
