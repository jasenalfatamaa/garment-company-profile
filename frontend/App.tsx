import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Features from './components/Features';
import WorkflowSection from './components/WorkflowSection';
import Portfolio from './components/Portfolio';
import AllProjects from './components/AllProjects';
import ContactSection from './components/ContactSection';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import AdminEditor from './components/AdminEditor';
import { INITIAL_CONTENT } from './constants';
import { SiteContent, AdminView } from './types';

const App: React.FC = () => {
  // Mock Database State
  const [content, setContent] = useState<SiteContent>(INITIAL_CONTENT);
  
  // View State
  const [adminView, setAdminView] = useState<AdminView | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [editorSection, setEditorSection] = useState<keyof SiteContent | null>(null);

  // Handlers
  const handleOpenAdmin = () => {
    setAdminView(AdminView.LOGIN);
  };

  const handleLogin = () => {
    setAdminView(AdminView.DASHBOARD);
  };

  const handleLogout = () => {
    setAdminView(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = (section: keyof SiteContent) => {
    setEditorSection(section);
    setAdminView(AdminView.EDITOR);
  };

  const handleContentUpdate = (newContent: SiteContent) => {
    setContent(newContent);
  };

  const handleBackToDashboard = () => {
    setEditorSection(null);
    setAdminView(AdminView.DASHBOARD);
  };

  const handleCancelLogin = () => {
    setAdminView(null);
  };

  // Render Admin Overlay
  if (adminView === AdminView.LOGIN) {
    return <AdminLogin onLogin={handleLogin} onCancel={handleCancelLogin} />;
  }

  if (adminView === AdminView.DASHBOARD) {
    return <AdminDashboard onLogout={handleLogout} onEdit={handleEdit} />;
  }

  if (adminView === AdminView.EDITOR) {
    return (
      <AdminEditor 
        content={content} 
        section={editorSection} 
        onUpdate={handleContentUpdate} 
        onBack={handleBackToDashboard} 
      />
    );
  }

  // Render All Projects View
  if (showAllProjects) {
    return <AllProjects items={content.portfolio} onBack={() => setShowAllProjects(false)} />;
  }

  // Render Public Website
  return (
    <div className="bg-white min-h-screen text-gray-900 font-sans selection:bg-accent selection:text-white">
      <Navbar />
      <Hero data={content.hero} />
      <Stats stats={content.stats} />
      <Services services={content.services} />
      <Portfolio 
        items={content.portfolio} 
        onViewAll={() => setShowAllProjects(true)}
      />
      <Features features={content.features} />
      <WorkflowSection workflow={content.workflow} />
      <ReviewsSection reviews={content.reviews} />
      <ContactSection contact={content.contact} />
      <Footer contact={content.contact} onOpenAdmin={handleOpenAdmin} />
    </div>
  );
};

export default App;