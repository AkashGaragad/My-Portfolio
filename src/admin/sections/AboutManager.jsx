import React, { useState, useEffect } from 'react';
import { Save, Loader2, Plus, Trash2 } from 'lucide-react';
import { saveProfile, saveSiteSetting } from '../../services/portfolioService';
import { STORAGE_BUCKETS } from '../../lib/supabase';
import { DEFAULT_PROFILE, DEFAULT_SITE_SETTINGS } from '../../data/defaultPortfolioData';
import MediaUploader from '../MediaUploader';
import { Field, PreviewPane, StatusBanner, inputClass } from '../AdminUI';

export default function AboutManager({ data, onReload }) {
  const existingProfile = data.profiles[0] || null;
  const existingExtras = data.settings?.about_extras || DEFAULT_SITE_SETTINGS.about_extras;

  const [form, setForm] = useState({
    name: existingProfile?.name || DEFAULT_PROFILE.name,
    headline: existingProfile?.headline || DEFAULT_PROFILE.headline,
    bio: existingProfile?.bio || DEFAULT_PROFILE.bio,
    location: existingProfile?.location || DEFAULT_PROFILE.location,
    email: existingProfile?.email || DEFAULT_PROFILE.email,
    profile_image: existingProfile?.profile_image || '',
    resume_url: existingProfile?.resume_url || '',
    is_published: existingProfile?.is_published ?? true,
  });

  const [extras, setExtras] = useState({
    headlinePrefix: existingExtras.headlinePrefix || '',
    headlineHighlight: existingExtras.headlineHighlight || '',
    secondaryBio: existingExtras.secondaryBio || '',
    badgeLabel: existingExtras.badgeLabel || 'BCA',
    badgeSublabel: existingExtras.badgeSublabel || 'Graduate 2026',
    stats: Array.isArray(existingExtras.stats) ? existingExtras.stats : [],
  });

  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ message: '', type: 'success' });

  useEffect(() => {
    if (existingProfile) {
      setForm({
        name: existingProfile.name || '',
        headline: existingProfile.headline || '',
        bio: existingProfile.bio || '',
        location: existingProfile.location || '',
        email: existingProfile.email || '',
        profile_image: existingProfile.profile_image || '',
        resume_url: existingProfile.resume_url || '',
        is_published: existingProfile.is_published ?? true,
      });
    }
  }, [existingProfile]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ message: '', type: 'success' });
    try {
      await saveProfile(form, existingProfile?.id || null);
      await saveSiteSetting('about_extras', extras);
      await onReload();
      setStatus({ message: 'About & Profile updated in Supabase.', type: 'success' });
    } catch (err) {
      setStatus({ message: err.message || 'Failed to save profile.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const updateStat = (idx, key, val) => {
    const next = [...extras.stats];
    next[idx] = { ...next[idx], [key]: val };
    setExtras({ ...extras, stats: next });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <form onSubmit={handleSave} className="xl:col-span-7 space-y-5 rounded-2xl bg-zinc-900/60 border border-white/10 p-6">
        <StatusBanner message={status.message} type={status.type} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full Name">
            <input
              className={inputClass}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </Field>
          <Field label="Headline / Role">
            <input
              className={inputClass}
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
            />
          </Field>
          <Field label="Location">
            <input
              className={inputClass}
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </Field>
          <Field label="Public Email">
            <input
              type="email"
              className={inputClass}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </Field>
        </div>

        <MediaUploader
          label="Profile Photo"
          value={form.profile_image}
          onChange={(url) => setForm({ ...form, profile_image: url })}
          bucket={STORAGE_BUCKETS.IMAGES}
          folder="profile"
          accept="image/jpeg,image/png,image/webp"
        />

        <MediaUploader
          label="Resume PDF"
          value={form.resume_url}
          onChange={(url) => setForm({ ...form, resume_url: url })}
          bucket={STORAGE_BUCKETS.FILES}
          folder="resumes"
          accept="application/pdf"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="About Headline Prefix">
            <input
              className={inputClass}
              value={extras.headlinePrefix}
              onChange={(e) => setExtras({ ...extras, headlinePrefix: e.target.value })}
            />
          </Field>
          <Field label="Highlighted Words">
            <input
              className={inputClass}
              value={extras.headlineHighlight}
              onChange={(e) => setExtras({ ...extras, headlineHighlight: e.target.value })}
            />
          </Field>
        </div>

        <Field label="Primary Bio">
          <textarea
            rows={4}
            className={inputClass}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
        </Field>

        <Field label="Secondary Bio">
          <textarea
            rows={3}
            className={inputClass}
            value={extras.secondaryBio}
            onChange={(e) => setExtras({ ...extras, secondaryBio: e.target.value })}
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Floating Badge Title">
            <input
              className={inputClass}
              value={extras.badgeLabel}
              onChange={(e) => setExtras({ ...extras, badgeLabel: e.target.value })}
            />
          </Field>
          <Field label="Floating Badge Subtitle">
            <input
              className={inputClass}
              value={extras.badgeSublabel}
              onChange={(e) => setExtras({ ...extras, badgeSublabel: e.target.value })}
            />
          </Field>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Highlight Stats</label>
            <button
              type="button"
              onClick={() => setExtras({ ...extras, stats: [...extras.stats, { value: '10+', label: 'Metric' }] })}
              className="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-white"
            >
              <Plus className="w-3.5 h-3.5" /> Add Stat
            </button>
          </div>
          <div className="space-y-2">
            {extras.stats.map((st, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <input
                  className={inputClass}
                  placeholder="Value (e.g. 8.9)"
                  value={st.value}
                  onChange={(e) => updateStat(idx, 'value', e.target.value)}
                />
                <input
                  className={inputClass}
                  placeholder="Label (e.g. BCA CGPA)"
                  value={st.label}
                  onChange={(e) => updateStat(idx, 'label', e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setExtras({ ...extras, stats: extras.stats.filter((_, i) => i !== idx) })}
                  className="p-2.5 rounded-xl bg-rose-950/40 text-rose-300 hover:bg-rose-950"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer">
          <input
            type="checkbox"
            checked={form.is_published}
            onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
            className="rounded"
          />
          Publish profile on public website
        </label>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saving ? 'Saving...' : 'Save About Section'}
        </button>
      </form>

      {/* Live Preview */}
      <div className="xl:col-span-5 sticky top-24">
        <PreviewPane title="About Section Live Preview">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-zinc-800 border border-white/10 shrink-0">
                {form.profile_image ? (
                  <img src={form.profile_image} alt={form.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-zinc-500">No Img</div>
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{form.name || 'Your Name'}</h3>
                <p className="text-xs text-zinc-400">{form.headline}</p>
                <p className="text-[11px] text-zinc-500">{form.location}</p>
              </div>
            </div>
            <h4 className="text-lg font-semibold leading-snug text-white">
              {extras.headlinePrefix}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                {extras.headlineHighlight}
              </span>
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">{form.bio}</p>
            {extras.secondaryBio && <p className="text-xs text-zinc-500 leading-relaxed">{extras.secondaryBio}</p>}
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/10">
              {extras.stats.map((st, idx) => (
                <div key={idx}>
                  <p className="text-lg font-bold text-white">{st.value}</p>
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </PreviewPane>
      </div>
    </div>
  );
}
