import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { SiteContent } from '../types';

interface AllProjectsProps {
  items: SiteContent['portfolio'];
  onBack: () => void;
}

const AllProjects: React.FC<AllProjectsProps> = ({ items, onBack }) => {
  return (
    <div className="min-h-screen bg-gray-50 z-[100] relative">
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center text-secondary hover:text-primary font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>
          <span className="font-bold text-gray-900">Portfolio Gallery</span>
        </div>
      </nav>

      <main className="pt-24 pb-24 max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">All Projects</h1>
          <p className="text-secondary max-w-2xl mx-auto">
            A comprehensive collection of our convection work, ranging from corporate uniforms to large-scale promotional materials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group"
            >
              <div className="aspect-video overflow-hidden bg-gray-200">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <span className="text-accent text-xs font-bold tracking-widest uppercase mb-2 block">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
              </div>
            </motion.div>
          ))}
          {/* Dummy items to fill the grid for demo purposes */}
          {[1,2,3,4].map((i) => (
             <motion.div
             key={`dummy-${i}`}
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: (items.length + i) * 0.1 }}
             className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group opacity-70"
           >
             <div className="aspect-video overflow-hidden bg-gray-200 relative">
               <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium">Placeholder Project {i}</div>
             </div>
             <div className="p-6">
               <span className="text-gray-400 text-xs font-bold tracking-widest uppercase mb-2 block">
                 Past Project
               </span>
               <h3 className="text-xl font-bold text-gray-800">Archive Production #{2020 + i}</h3>
             </div>
           </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AllProjects;