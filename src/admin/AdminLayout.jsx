import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Cpu,
  Briefcase,
  FolderGit2,
  FileText,
  Image as ImageIcon,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  RefreshCw,
} from 'lucide-react';

export const ADMIN_TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'about', label: 'About Management', icon: User },
  { id: 'skills', label: 'Skills Management', icon: Cpu },
  { id: 'experience', label: 'Experience Management', icon: Briefcase },
  { id: 'projects', label: 'Projects Management', icon: FolderGit2 },
  { id: 'blogs', label: 'Blog Management', icon: FileText },
  { id: 'gallery', label: 'Gallery Management', icon: ImageIcon },
  { id: 'contact', label: 'Contact Management', icon: Mail },
  { id: 'settings', label: 'Website Settings', icon: Settings },
];

export default function AdminLayout({
  activeTab,
  setActiveTab,
  userEmail,
  onSignOut,
  onRefresh,
  refreshing,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentTabObj = ADMIN_TABS.find((t) => t.id === activeTab) || ADMIN_TABS[0];

  const NavList = () => (
    <nav className="space-y-1">
      {ADMIN_TABS.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              active
                ? 'bg-white text-black shadow-sm'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 border-r border-white/10 bg-zinc-950/90 p-5 shrink-0 sticky top-0 h-screen">
        <div className="mb-8 px-2">
          <p className="text-[11px] uppercase tracking-[0.25em] text-zinc-500 font-semibold">Portfolio CMS</p>
          <h2 className="text-xl font-bold tracking-tight text-white mt-1">Admin Studio</h2>
        </div>

        <div className="flex-1 overflow-y-auto pr-1">
          <NavList />
        </div>

        <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
          <div className="px-2">
            <p className="text-[10px] uppercase tracking-widest text-zinc-500">Signed in as</p>
            <p className="text-xs text-zinc-300 truncate">{userEmail}</p>
          </div>
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-zinc-200 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Public Site
          </Link>
          <button
            onClick={onSignOut}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-rose-950/30 hover:bg-rose-950/60 border border-rose-500/20 text-xs font-semibold text-rose-300 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-72 max-w-[85vw] bg-zinc-950 border-r border-white/10 p-5 flex flex-col z-10 h-full">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">Portfolio CMS</p>
                <h2 className="text-lg font-bold">Admin Studio</h2>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <NavList />
            </div>
            <div className="pt-4 mt-4 border-t border-white/10 space-y-2">
              <p className="text-xs text-zinc-400 truncate px-2">{userEmail}</p>
              <button
                onClick={onSignOut}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-rose-950/40 border border-rose-500/20 text-xs font-semibold text-rose-300"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-zinc-950/85 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-300"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="truncate">
              <h1 className="text-lg sm:text-xl font-bold truncate">{currentTabObj.label}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onRefresh}
              disabled={refreshing}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-zinc-200 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-black text-xs font-bold"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Live
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
