import React from 'react';
import { CheckCircle2, AlertCircle, Eye } from 'lucide-react';

export function StatusBanner({ message, type = 'success' }) {
  if (!message) return null;
  const isErr = type === 'error';
  return (
    <div
      className={`p-3.5 rounded-xl border text-xs font-medium flex items-center gap-2 ${
        isErr
          ? 'bg-rose-950/40 border-rose-500/30 text-rose-200'
          : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
      }`}
    >
      {isErr ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
      <span>{message}</span>
    </div>
  );
}

export function Field({ label, children, hint }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs uppercase tracking-widest text-zinc-400 font-semibold">{label}</label>
      {children}
      {hint && <p className="text-[11px] text-zinc-500">{hint}</p>}
    </div>
  );
}

export const inputClass =
  'w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/40';

export function PreviewPane({ title = 'Live Preview', children }) {
  return (
    <div className="rounded-2xl bg-zinc-900/50 border border-white/10 p-5 space-y-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 font-semibold border-b border-white/10 pb-3">
        <Eye className="w-3.5 h-3.5" />
        <span>{title}</span>
      </div>
      <div>{children}</div>
    </div>
  );
}

export function PublishedBadge({ published, trueLabel = 'Published', falseLabel = 'Hidden' }) {
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-widest font-semibold border ${
        published
          ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-300'
          : 'bg-zinc-900 border-white/10 text-zinc-400'
      }`}
    >
      {published ? trueLabel : falseLabel}
    </span>
  );
}
