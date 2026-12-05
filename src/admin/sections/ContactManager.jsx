import React, { useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { saveSiteSetting } from '../../services/portfolioService';
import { DEFAULT_SITE_SETTINGS } from '../../data/defaultPortfolioData';
import { Field, PreviewPane, StatusBanner, inputClass } from '../AdminUI';

export default function ContactManager({ data, onReload }) {
  const initialContact = data.settings?.contact || DEFAULT_SITE_SETTINGS.contact;
  const initialSocials = data.settings?.socials || DEFAULT_SITE_SETTINGS.socials;

  const [contact, setContact] = useState({ ...initialContact });
  const [socials, setSocials] = useState({ ...initialSocials });
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ message: '', type: 'success' });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ message: '', type: 'success' });
    try {
      await Promise.all([saveSiteSetting('contact', contact), saveSiteSetting('socials', socials)]);
      await onReload();
      setStatus({ message: 'Contact & social settings saved.', type: 'success' });
    } catch (err) {
      setStatus({ message: err.message || 'Failed to save contact settings.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <form onSubmit={handleSave} className="xl:col-span-7 space-y-5 rounded-2xl bg-zinc-900/60 border border-white/10 p-6">
        <StatusBanner message={status.message} type={status.type} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Heading Line">
            <input
              className={inputClass}
              value={contact.heading || ''}
              onChange={(e) => setContact({ ...contact, heading: e.target.value })}
            />
          </Field>
          <Field label="Italic Accent Word">
            <input
              className={inputClass}
              value={contact.headingItalic || ''}
              onChange={(e) => setContact({ ...contact, headingItalic: e.target.value })}
            />
          </Field>
        </div>

        <Field label="Subtext">
          <textarea
            rows={2}
            className={inputClass}
            value={contact.subtext || ''}
            onChange={(e) => setContact({ ...contact, subtext: e.target.value })}
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Contact Email">
            <input
              type="email"
              className={inputClass}
              value={contact.email || ''}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
            />
          </Field>
          <Field label="Web3Forms Access Key (Optional)" hint="Leave empty to use direct mailto fallback or .env key.">
            <input
              className={inputClass}
              value={contact.web3formsAccessKey || ''}
              onChange={(e) => setContact({ ...contact, web3formsAccessKey: e.target.value })}
            />
          </Field>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Social Profiles</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Field label="GitHub URL">
              <input
                className={inputClass}
                value={socials.github || ''}
                onChange={(e) => setSocials({ ...socials, github: e.target.value })}
              />
            </Field>
            <Field label="LinkedIn URL">
              <input
                className={inputClass}
                value={socials.linkedin || ''}
                onChange={(e) => setSocials({ ...socials, linkedin: e.target.value })}
              />
            </Field>
            <Field label="X / Twitter URL">
              <input
                className={inputClass}
                value={socials.x || ''}
                onChange={(e) => setSocials({ ...socials, x: e.target.value })}
              />
            </Field>
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
          <input
            type="checkbox"
            checked={contact.formEnabled !== false}
            onChange={(e) => setContact({ ...contact, formEnabled: e.target.checked })}
          />
          Show contact form on public website
        </label>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saving ? 'Saving...' : 'Save Contact Settings'}
        </button>
      </form>

      <div className="xl:col-span-5 sticky top-24">
        <PreviewPane title="Contact Section Live Preview">
          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-white">
              {contact.heading} <span className="italic font-light text-zinc-400">{contact.headingItalic}</span>
            </h3>
            <p className="text-xs text-zinc-400">{contact.subtext}</p>
            <p className="text-sm text-blue-400 font-mono">{contact.email}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {socials.github && <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10">GitHub</span>}
              {socials.linkedin && <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10">LinkedIn</span>}
              {socials.x && <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10">X</span>}
            </div>
          </div>
        </PreviewPane>
      </div>
    </div>
  );
}
