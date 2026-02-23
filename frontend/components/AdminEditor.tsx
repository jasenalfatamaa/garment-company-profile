import React, { useState } from 'react';
import { ArrowLeft, Save, HelpCircle, Star, Trash2 } from 'lucide-react';
import { EditorProps, SiteContent, PortfolioItem } from '../types';

const AdminEditor: React.FC<EditorProps> = ({ content, onUpdate, onBack, section }) => {
  const [formData, setFormData] = useState<SiteContent>(content);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      onUpdate(formData);
      setIsSaving(false);
      onBack();
    }, 800);
  };

  const handleChange = (path: string, value: string) => {
    const newData = JSON.parse(JSON.stringify(formData));
    const parts = path.split('.');
    let current = newData;
    for (let i = 0; i < parts.length - 1; i++) {
      current = current[parts[i]];
    }
    current[parts[parts.length - 1]] = value;
    setFormData(newData);
  };

  const handleDeleteReview = (id: number) => {
      if(window.confirm("Are you sure you want to delete this review?")) {
          const newReviews = formData.reviews.filter(r => r.id !== id);
          setFormData({...formData, reviews: newReviews});
      }
  }

  // Shared Input Styles for Consistency and Contrast
  const inputClass = "w-full px-4 py-3 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200 font-medium";
  const labelClass = "block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1";

  const renderEditor = () => {
    if (!section) return null;

    switch (section) {
      case 'hero':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">Hero Content</h3>
              <div className="space-y-6">
                <div>
                  <label className={labelClass}>Main Headline</label>
                  <input
                    type="text"
                    value={formData.hero.title}
                    onChange={(e) => handleChange('hero.title', e.target.value)}
                    className={inputClass}
                  />
                  <p className="mt-2 text-xs text-slate-400 flex items-center">
                    <HelpCircle className="w-3 h-3 mr-1" /> Make it catchy. This is the first thing users see.
                  </p>
                </div>
                <div>
                  <label className={labelClass}>Subtitle Description</label>
                  <textarea
                    value={formData.hero.subtitle}
                    onChange={(e) => handleChange('hero.subtitle', e.target.value)}
                    rows={3}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">Visual Assets</h3>
              <div>
                <label className={labelClass}>Background Image URL</label>
                <div className="flex gap-4 items-start">
                   <div className="flex-1">
                      <input
                        type="text"
                        value={formData.hero.imageUrl}
                        onChange={(e) => handleChange('hero.imageUrl', e.target.value)}
                        className={`${inputClass} font-mono text-sm`}
                      />
                   </div>
                </div>
                {/* Preview */}
                <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 h-48 bg-slate-100 relative group">
                  <img src={formData.hero.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white text-xs font-bold uppercase tracking-widest border border-white px-3 py-1 rounded">Preview</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'services':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm flex items-center">
                <HelpCircle className="w-4 h-4 mr-2" />
                <span className="font-medium">Note:</span> Icons are currently fixed in the code. You can edit titles and descriptions below.
             </div>
             <div className="grid grid-cols-1 gap-6">
             {formData.services.map((svc, idx) => (
                <div key={svc.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-primary/30 transition-colors">
                   <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
                      <h3 className="font-bold text-slate-800">Service #{idx + 1}</h3>
                      <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded font-mono">ID: {svc.id}</span>
                   </div>
                   <div className="space-y-4">
                      <div>
                        <label className={labelClass}>Service Title</label>
                        <input
                          type="text"
                          value={svc.title}
                          onChange={(e) => {
                               const newServices = [...formData.services];
                               newServices[idx].title = e.target.value;
                               setFormData({...formData, services: newServices});
                          }}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Description</label>
                        <textarea
                          value={svc.description}
                          onChange={(e) => {
                               const newServices = [...formData.services];
                               newServices[idx].description = e.target.value;
                               setFormData({...formData, services: newServices});
                          }}
                          rows={2}
                          className={inputClass}
                        />
                      </div>
                   </div>
                </div>
             ))}
             </div>
          </div>
        );
      case 'portfolio':
        return (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-blue-800 text-sm">
                    Manage your portfolio items. Changes will be reflected in the "Work" section.
                </div>
                <div className="grid grid-cols-1 gap-6">
                    {formData.portfolio.map((item, idx) => (
                        <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                             <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
                                <h3 className="font-bold text-slate-800">Project #{idx + 1}</h3>
                             </div>
                             <div className="space-y-4">
                                <div>
                                    <label className={labelClass}>Project Title</label>
                                    <input
                                        type="text"
                                        value={item.title}
                                        onChange={(e) => {
                                            const newPortfolio = [...formData.portfolio];
                                            newPortfolio[idx].title = e.target.value;
                                            setFormData({...formData, portfolio: newPortfolio});
                                        }}
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label className={labelClass}>Category</label>
                                    <input
                                        type="text"
                                        value={item.category}
                                        onChange={(e) => {
                                            const newPortfolio = [...formData.portfolio];
                                            newPortfolio[idx].category = e.target.value;
                                            setFormData({...formData, portfolio: newPortfolio});
                                        }}
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label className={labelClass}>Image URL</label>
                                    <input
                                        type="text"
                                        value={item.imageUrl}
                                        onChange={(e) => {
                                            const newPortfolio = [...formData.portfolio];
                                            newPortfolio[idx].imageUrl = e.target.value;
                                            setFormData({...formData, portfolio: newPortfolio});
                                        }}
                                        className={`${inputClass} font-mono text-sm`}
                                    />
                                </div>
                             </div>
                        </div>
                    ))}
                </div>
            </div>
        );
      case 'features':
          return (
             <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl text-teal-800 text-sm">
                    Edit the "Why Us" section points.
                </div>
                {formData.features.map((feature, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
                            <h3 className="font-bold text-slate-800">Feature #{idx + 1}</h3>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className={labelClass}>Title</label>
                                <input
                                    type="text"
                                    value={feature.title}
                                    onChange={(e) => {
                                        const newFeatures = [...formData.features];
                                        newFeatures[idx].title = e.target.value;
                                        setFormData({...formData, features: newFeatures});
                                    }}
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className={labelClass}>Description</label>
                                <textarea
                                    value={feature.desc}
                                    onChange={(e) => {
                                        const newFeatures = [...formData.features];
                                        newFeatures[idx].desc = e.target.value;
                                        setFormData({...formData, features: newFeatures});
                                    }}
                                    rows={2}
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    </div>
                ))}
             </div>
          );
      case 'workflow':
          return (
             <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl text-purple-800 text-sm">
                    Customize your production process steps.
                </div>
                {formData.workflow.map((step, idx) => (
                    <div key={step.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
                            <h3 className="font-bold text-slate-800">Step {idx + 1}</h3>
                        </div>
                        <div className="space-y-4">
                             <div>
                                <label className={labelClass}>Step Name</label>
                                <input
                                    type="text"
                                    value={step.title}
                                    onChange={(e) => {
                                        const newWorkflow = [...formData.workflow];
                                        newWorkflow[idx].title = e.target.value;
                                        setFormData({...formData, workflow: newWorkflow});
                                    }}
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className={labelClass}>Description</label>
                                <textarea
                                    value={step.desc}
                                    onChange={(e) => {
                                        const newWorkflow = [...formData.workflow];
                                        newWorkflow[idx].desc = e.target.value;
                                        setFormData({...formData, workflow: newWorkflow});
                                    }}
                                    rows={2}
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    </div>
                ))}
             </div>
          );
      case 'reviews':
          return (
             <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-4 bg-pink-50 border border-pink-200 rounded-xl text-pink-800 text-sm">
                    View all customer reviews. Deleting reviews is permanent.
                </div>
                <div className="space-y-4">
                    {formData.reviews.map((review) => (
                         <div key={review.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                     <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"} />
                                        ))}
                                     </div>
                                     <span className="text-xs font-bold text-slate-400">#{review.id}</span>
                                </div>
                                <p className="text-slate-700 italic mb-3">"{review.text}"</p>
                                <div>
                                    <span className="font-bold text-slate-900 text-sm">{review.name}</span>
                                    <span className="text-slate-400 text-xs ml-2">{review.role}</span>
                                </div>
                            </div>
                            <button 
                                onClick={() => handleDeleteReview(review.id)}
                                className="self-end md:self-center p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete Review"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                         </div>
                    ))}
                    {formData.reviews.length === 0 && (
                        <div className="text-center py-10 text-slate-400">No reviews found.</div>
                    )}
                </div>
             </div>
          );
      case 'contact':
          return (
             <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <h3 className="text-lg font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">Contact Details</h3>
                 <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className={labelClass}>Phone Number</label>
                            <input
                                type="text"
                                value={formData.contact.phone}
                                onChange={(e) => handleChange('contact.phone', e.target.value)}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Email Address</label>
                            <input
                                type="text"
                                value={formData.contact.email}
                                onChange={(e) => handleChange('contact.email', e.target.value)}
                                className={inputClass}
                            />
                        </div>
                    </div>
                     <div>
                        <label className={labelClass}>Physical Address</label>
                        <input
                            type="text"
                            value={formData.contact.address}
                            onChange={(e) => handleChange('contact.address', e.target.value)}
                            className={inputClass}
                        />
                     </div>
                 </div>
             </div>
          );
      default:
        return (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
                <p className="text-slate-400 font-medium">Editor not implemented for this section in demo.</p>
            </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto w-full flex justify-between items-center">
            <div className="flex items-center">
                <button 
                    onClick={onBack} 
                    className="mr-4 w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Editing</p>
                    <h1 className="text-xl font-bold text-slate-900 capitalize">{section?.replace('-', ' ')}</h1>
                </div>
            </div>
            <button 
                onClick={handleSave} 
                disabled={isSaving}
                className="px-6 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-blue-800 transition-all flex items-center shadow-lg hover:shadow-blue-900/20 disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-95"
            >
              {isSaving ? (
                  <span className="flex items-center"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"/> Saving...</span>
              ) : (
                  <><Save className="w-4 h-4 mr-2" /> Save Changes</>
              )}
            </button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto p-6 md:p-10 pb-20">
        {renderEditor()}
      </main>
    </div>
  );
};

export default AdminEditor;