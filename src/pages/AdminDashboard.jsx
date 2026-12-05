import React, { useState, useEffect, useCallback } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchAdminPortfolioData } from '../services/portfolioService';
import AdminLogin from '../admin/AdminLogin';
import AdminLayout from '../admin/AdminLayout';
import DashboardOverview from '../admin/sections/DashboardOverview';
import AboutManager from '../admin/sections/AboutManager';
import SkillsManager from '../admin/sections/SkillsManager';
import ExperienceManager from '../admin/sections/ExperienceManager';
import ProjectsManager from '../admin/sections/ProjectsManager';
import BlogManager from '../admin/sections/BlogManager';
import GalleryManager from '../admin/sections/GalleryManager';
import ContactManager from '../admin/sections/ContactManager';
import SettingsManager from '../admin/sections/SettingsManager';

export default function AdminDashboard() {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [adminData, setAdminData] = useState(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setDataLoading(true);
    setError('');
    try {
      const next = await fetchAdminPortfolioData();
      setAdminData(next);
    } catch (err) {
      setError(err.message || 'Failed to load admin data from Supabase.');
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user && isAdmin) {
      loadData();
    }
  }, [user, isAdmin, loadData]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-zinc-400" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <AdminLogin />;
  }

  return (
    <AdminLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      userEmail={user.email}
      onSignOut={signOut}
      onRefresh={loadData}
      refreshing={dataLoading}
    >
      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-200 text-sm flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!adminData ? (
        <div className="py-24 flex flex-col items-center justify-center text-zinc-400 gap-3">
          <Loader2 className="w-7 h-7 animate-spin" />
          <span className="text-xs uppercase tracking-widest">Loading CMS data...</span>
        </div>
      ) : (
        <>
          {activeTab === 'dashboard' && (
            <DashboardOverview data={adminData} onNavigate={setActiveTab} onReload={loadData} />
          )}
          {activeTab === 'about' && <AboutManager data={adminData} onReload={loadData} />}
          {activeTab === 'skills' && <SkillsManager data={adminData} onReload={loadData} />}
          {activeTab === 'experience' && <ExperienceManager data={adminData} onReload={loadData} />}
          {activeTab === 'projects' && <ProjectsManager data={adminData} onReload={loadData} />}
          {activeTab === 'blogs' && <BlogManager data={adminData} onReload={loadData} />}
          {activeTab === 'gallery' && <GalleryManager data={adminData} onReload={loadData} />}
          {activeTab === 'contact' && <ContactManager data={adminData} onReload={loadData} />}
          {activeTab === 'settings' && <SettingsManager data={adminData} onReload={loadData} />}
        </>
      )}
    </AdminLayout>
  );
}
