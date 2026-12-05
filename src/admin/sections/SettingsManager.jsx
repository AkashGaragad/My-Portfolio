import React, { useState } from 'react';
import { Save, Loader2, Plus, Trash2 } from 'lucide-react';
import { saveSiteSetting } from '../../services/portfolioService';
import { DEFAULT_SITE_SETTINGS } from '../../data/defaultPortfolioData';
import { Field, PreviewPane, StatusBanner, inputClass } from '../AdminUI';

export default function SettingsManager({ data, onReload }) {
  const [brand, setBrand] = useState({ ...(data.settings?.brand || DEFAULT_SITE_SETTINGS.brand) });
  const [seo, setSeo] = useState({ ...(data.settings?.seo || DEFAULT_SITE_SETTINGS.seo) });
  const [certifications, setCertifications] = useState([
    ...(Array.isArray(data.settings?.certifications)
      ? data.settings.certifications
      : DEFAULT_SITE_SETTINGS.certifications),
  ]);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ message: '', type: 'success' });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ message: '', type: 'success' });
    try {
      await Promise.all([
        saveSiteSetting('brand', brand),
        saveSiteSetting('seo', seo),
        saveSiteSetting('certifications', certifications),
      ]);
      await onReload();
      setStatus({ message: 'Website settings & SEO updated.', type: 'success' });
    } catch (err) {
      setStatus({ message: err.message || 'Failed to save settings.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const updateCert = (idx, key, val) => {
    const next = [...certifications];
    next[idx] = { ...next[idx], [key]: val };
    setCertifications(next);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <form onSubmit={handleSave} className="xl:col-span-7 space-y-6 rounded-2xl bg-zinc-900/60 border border-white/10 p-6">
        <StatusBanner message={status.message} type={status.type} />

        <div className="space-y-4">
          <h3 className="text-sm uppercase tracking-widest text-zinc-400 font-semibold">Hero & Brand Copy</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Brand Name (Navbar)">
              <input
                className={inputClass}
                value={brand.brandName || ''}
                onChange={(e) => setBrand({ ...brand, brandName: e.target.value })}
              />
            </Field>
            <Field label="Availability Badge">
              <input
                className={inputClass}
                value={brand.heroBadge || ''}
                onChange={(e) => setBrand({ ...brand, heroBadge: e.target.value })}
              />
            </Field>
            <Field label="Hero Headline Line 1">
              <input
                className={inputClass}
                value={brand.heroTitleLine1 || ''}
                onChange={(e) => setBrand({ ...brand, heroTitleLine1: e.target.value })}
              />
            </Field>
            <Field label="Hero Headline Line 2">
              <input
                className={inputClass}
                value={brand.heroTitleLine2 || ''}
                onChange={(e) => setBrand({ ...brand, heroTitleLine2: e.target.value })}
              />
            </Field>
          </div>

          <Field label="Hero Intro Summary">
            <textarea
              rows={3}
              className={inputClass}
              value={brand.heroSummary || ''}
              onChange={(e) => setBrand({ ...brand, heroSummary: e.target.value })}
            />
          </Field>

          <Field label="Footer Brand Text">
            <input
              className={inputClass}
              value={brand.footerText || ''}
              onChange={(e) => setBrand({ ...brand, footerText: e.target.value })}
            />
          </Field>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-4">
          <h3 className="text-sm uppercase tracking-widest text-zinc-400 font-semibold">SEO Metadata</h3>
          <Field label="Site Title">
            <input
              className={inputClass}
              value={seo.siteTitle || ''}
              onChange={(e) => setSeo({ ...seo, siteTitle: e.target.value })}
            />
          </Field>
          <Field label="Meta Description">
            <textarea
              rows={2}
              className={inputClass}
              value={seo.metaDescription || ''}
              onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
            />
          </Field>
          <Field label="Meta Keywords">
            <input
              className={inputClass}
              value={seo.metaKeywords || ''}
              onChange={(e) => setSeo({ ...seo, metaKeywords: e.target.value })}
            />
          </Field>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm uppercase tracking-widest text-zinc-400 font-semibold">Certifications</h3>
            <button
              type="button"
              onClick={() =>
                setCertifications([...certifications, { title: '', issuer: '', desc: '', link: '' }])
              }
              className="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-white"
            >
              <Plus className="w-3.5 h-3.5" /> Add Certification
            </button>
          </div>
          {certifications.map((cert, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-white/10 space-y-2">
              <div className="flex gap-2">
                <input
                  className={inputClass}
                  placeholder="Title"
                  value={cert.title}
                  onChange={(e) => updateCert(idx, 'title', e.target.value)}
                />
                <input
                  className={inputClass}
                  placeholder="Issuer"
                  value={cert.issuer}
                  onChange={(e) => updateCert(idx, 'issuer', e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setCertifications(certifications.filter((_, i) => i !== idx))}
                  className="p-2.5 rounded-xl bg-rose-950/40 text-rose-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <input
                className={inputClass}
                placeholder="Credential Link URL"
                value={cert.link}
                onChange={(e) => updateCert(idx, 'link', e.target.value)}
              />
              <input
                className={inputClass}
                placeholder="Short description"
                value={cert.desc}
                onChange={(e) => updateCert(idx, 'desc', e.target.value)}
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saving ? 'Saving...' : 'Save Website Settings'}
        </button>
      </form>

      <div className="xl:col-span-5 sticky top-24">
        <PreviewPane title="Hero & SEO Live Preview">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest text-zinc-300">
              {brand.heroBadge}
            </span>
            <h3 className="text-3xl font-bold tracking-tight leading-none text-white">
              {brand.heroTitleLine1}
              <br />
              <span className="text-zinc-400">{brand.heroTitleLine2}</span>
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">{brand.heroSummary}</p>

            <div className="pt-4 border-t border-white/10 space-y-1">
              <p className="text-[10px] uppercase tracking-widest text-zinc-500">Google Search Snippet Preview</p>
              <p className="text-sm font-medium text-blue-400 truncate">{seo.siteTitle}</p>
              <p className="text-xs text-zinc-400 line-clamp-2">{seo.metaDescription}</p>
            </div>
          </div>
        </PreviewPane>
      </div>
    </div>
  );
}
