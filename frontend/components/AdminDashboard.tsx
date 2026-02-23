import React from 'react';
import { Edit2, Layout, LogOut, FileImage, Type, ChevronRight, Settings, CheckCircle2, ClipboardList, MessageSquare } from 'lucide-react';
import { SiteContent } from '../types';

interface DashboardProps {
  onLogout: () => void;
  onEdit: (section: keyof SiteContent) => void;
}

const AdminDashboard: React.FC<DashboardProps> = ({ onLogout, onEdit }) => {
  const sections = [
    { id: 'hero', name: 'Hero Section', desc: 'Manage headline & main visual', icon: Layout, color: 'bg-blue-50 text-blue-600' },
    { id: 'services', name: 'Services', desc: 'Edit service offerings', icon: Settings, color: 'bg-indigo-50 text-indigo-600' },
    { id: 'portfolio', name: 'Portfolio', desc: 'Update project gallery', icon: FileImage, color: 'bg-amber-50 text-amber-600' },
    { id: 'features', name: 'Why Us', desc: 'Update features & benefits', icon: CheckCircle2, color: 'bg-teal-50 text-teal-600' },
    { id: 'workflow', name: 'Workflow', desc: 'Edit production steps', icon: ClipboardList, color: 'bg-purple-50 text-purple-600' },
    { id: 'reviews', name: 'Reviews', desc: 'View customer testimonials', icon: MessageSquare, color: 'bg-pink-50 text-pink-600' },
    { id: 'contact', name: 'Contact Info', desc: 'Update company details', icon: Type, color: 'bg-emerald-50 text-emerald-600' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navigation */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xs">NG</div>
          <h1 className="text-lg font-bold text-slate-800">CMS Dashboard</h1>
        </div>
        <button 
          onClick={onLogout} 
          className="px-4 py-2 rounded-lg text-sm text-slate-600 hover:text-red-600 hover:bg-red-50 transition-all font-medium flex items-center"
        >
          <LogOut className="w-4 h-4 mr-2" /> 
          Sign Out
        </button>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-6 md:p-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-slate-900">Overview</h2>
          <p className="text-slate-500 mt-2">Welcome back. Select a section below to update your website content.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section) => (
              <button 
                key={section.id}
                onClick={() => onEdit(section.id as keyof SiteContent)}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 group text-left flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${section.color}`}>
                    <section.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors">{section.name}</h3>
                    <p className="text-xs text-slate-500 mt-1">{section.desc}</p>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <ChevronRight className="w-3 h-3" />
                </div>
              </button>
            ))}
        </div>

        {/* Quick Stats or Footer (Visual Only) */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
           <p>Nusantara Garment Content Management System v1.1</p>
           <p className="mt-2 md:mt-0">Last login: Just now</p>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;