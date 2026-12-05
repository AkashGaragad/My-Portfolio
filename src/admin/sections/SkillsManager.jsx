import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Save, X } from 'lucide-react';
import { upsertSkill, deleteSkill } from '../../services/portfolioService';
import { Field, PreviewPane, PublishedBadge, StatusBanner, inputClass } from '../AdminUI';

const EMPTY_SKILL = {
  name: '',
  category: 'IT Support',
  proficiency: 85,
  display_order: 0,
  is_published: true,
};

export default function SkillsManager({ data, onReload }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SKILL);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ message: '', type: 'success' });

  const startEdit = (skill) => {
    setEditingId(skill.id);
    setForm({
      name: skill.name || '',
      category: skill.category || 'IT Support',
      proficiency: skill.proficiency ?? 85,
      display_order: skill.display_order ?? 0,
      is_published: skill.is_published ?? true,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...EMPTY_SKILL, display_order: data.skills.length + 1 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ message: '', type: 'success' });
    try {
      await upsertSkill(
        {
          ...form,
          proficiency: Number(form.proficiency) || 0,
          display_order: Number(form.display_order) || 0,
        },
        editingId
      );
      await onReload();
      setStatus({ message: editingId ? 'Skill updated.' : 'New skill added.', type: 'success' });
      resetForm();
    } catch (err) {
      setStatus({ message: err.message || 'Failed to save skill.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try {
      await deleteSkill(id);
      await onReload();
      setStatus({ message: 'Skill deleted.', type: 'success' });
    } catch (err) {
      setStatus({ message: err.message || 'Failed to delete skill.', type: 'error' });
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <div className="xl:col-span-7 space-y-6">
        <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">{editingId ? 'Edit Skill' : 'Add New Skill'}</h3>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-xs text-zinc-400 hover:text-white flex items-center gap-1">
                <X className="w-3.5 h-3.5" /> Cancel Edit
              </button>
            )}
          </div>

          <StatusBanner message={status.message} type={status.type} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Skill Name">
              <input
                className={inputClass}
                placeholder="e.g. VMware"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </Field>
            <Field label="Category">
              <input
                className={inputClass}
                placeholder="e.g. Virtualization"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </Field>
            <Field label={`Proficiency (${form.proficiency}%)`}>
              <input
                type="range"
                min="0"
                max="100"
                value={form.proficiency}
                onChange={(e) => setForm({ ...form, proficiency: Number(e.target.value) })}
                className="w-full accent-white mt-2"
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
            {saving ? 'Saving...' : editingId ? 'Update Skill' : 'Add Skill'}
          </button>
        </form>

        {/* Existing Skills List */}
        <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-6 space-y-3">
          <h3 className="text-sm uppercase tracking-widest text-zinc-400 font-semibold">
            All Skills ({data.skills.length})
          </h3>
          {data.skills.length === 0 ? (
            <p className="text-sm text-zinc-500">No skills in database yet.</p>
          ) : (
            <div className="divide-y divide-white/5">
              {data.skills.map((skill) => (
                <div key={skill.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white truncate">{skill.name}</span>
                      <PublishedBadge published={skill.is_published} />
                    </div>
                    <p className="text-xs text-zinc-500">
                      {skill.category || 'Uncategorized'} • {skill.proficiency ?? 0}% • Order #{skill.display_order ?? 0}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => startEdit(skill)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300"
                      title="Edit"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(skill.id)}
                      className="p-2 rounded-lg bg-rose-950/40 hover:bg-rose-950 text-rose-300"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Live Preview */}
      <div className="xl:col-span-5 sticky top-24">
        <PreviewPane title="Skill Card Live Preview">
          <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-white">{form.name || 'Skill Name'}</h4>
                <span className="text-[11px] uppercase tracking-widest text-zinc-500">
                  {form.category || 'Category'}
                </span>
              </div>
              <span className="text-xs font-mono text-zinc-400">{form.proficiency}%</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full"
                style={{ width: `${form.proficiency}%` }}
              />
            </div>
          </div>
        </PreviewPane>
      </div>
    </div>
  );
}
