import React, { useState } from 'react';
import {
  Cpu,
  Briefcase,
  FolderGit2,
  FileText,
  Image as ImageIcon,
  User,
  Sparkles,
  Loader2,
  ArrowRight,
  Database,
} from 'lucide-react';
import { seedInitialPortfolioData } from '../../services/portfolioService';
import { StatusBanner } from '../AdminUI';

export default function DashboardOverview({ data, onNavigate, onReload }) {
  const [seeding, setSeeding] = useState(false);
  const [status, setStatus] = useState({ message: '', type: 'success' });

  const stats = [
    {
      label: 'Profile',
      value: data.profiles.length > 0 ? 'Configured' : 'Empty',
      sub: data.profiles[0]?.name || 'Not seeded yet',
      icon: User,
      tab: 'about',
    },
    {
      label: 'Skills',
      value: data.skills.length,
      sub: `${data.skills.filter((s) => s.is_published).length} published`,
      icon: Cpu,
      tab: 'skills',
    },
    {
      label: 'Experiences',
      value: data.experiences.length,
      sub: `${data.experiences.filter((e) => e.is_published).length} published`,
      icon: Briefcase,
      tab: 'experience',
    },
    {
      label: 'Projects',
      value: data.projects.length,
      sub: `${data.projects.filter((p) => p.is_published).length} published`,
      icon: FolderGit2,
      tab: 'projects',
    },
    {
      label: 'Blog Posts',
      value: data.blogs.length,
      sub: `${data.blogs.filter((b) => b.status === 'published').length} published`,
      icon: FileText,
      tab: 'blogs',
    },
    {
      label: 'Gallery Items',
      value: data.gallery.length,
      sub: `${data.gallery.filter((g) => g.is_published).length} published`,
      icon: ImageIcon,
      tab: 'gallery',
    },
  ];

  const hasEmptyTables =
    data.profiles.length === 0 ||
    data.skills.length === 0 ||
    data.experiences.length === 0 ||
    data.projects.length === 0;

  const handleSeed = async () => {
    setSeeding(true);
    setStatus({ message: '', type: 'success' });
    try {
      const seeded = await seedInitialPortfolioData(data);
      await onReload();
      if (seeded.length === 0) {
        setStatus({ message: 'All tables already contain data. Nothing needed to seed.', type: 'success' });
      } else {
        setStatus({ message: `Seeded initial portfolio data into: ${seeded.join(', ')}.`, type: 'success' });
      }
    } catch (err) {
      setStatus({ message: err.message || 'Failed to seed data.', type: 'error' });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-8">
      <StatusBanner message={status.message} type={status.type} />

      <div className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-900/80 to-zinc-950 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-[11px] uppercase tracking-widest font-semibold mb-3">
            <Database className="w-3.5 h-3.5" /> Supabase Connected
          </div>
          <h2 className="text-2xl font-bold text-white">Welcome to your Portfolio CMS</h2>
          <p className="text-sm text-zinc-400 mt-1 max-w-2xl">
            Manage every public section, upload images and PDFs to Supabase Storage, and preview edits live before publishing.
          </p>
        </div>

        {hasEmptyTables && (
          <button
            onClick={handleSeed}
            disabled={seeding}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 disabled:opacity-50 transition-colors"
          >
            {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {seeding ? 'Seeding...' : 'Seed Existing Portfolio Data'}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.label}
              onClick={() => onNavigate(stat.tab)}
              className="text-left p-5 rounded-2xl bg-zinc-900/60 border border-white/10 hover:border-white/30 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300">
                  <Icon className="w-5 h-5" />
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">{stat.label}</p>
              <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
              <p className="text-xs text-zinc-500 mt-1">{stat.sub}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
