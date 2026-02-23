import React from 'react';
import { motion } from 'framer-motion';
import { SiteContent } from '../types';
import { ArrowRight } from 'lucide-react';

interface PortfolioProps {
  items: SiteContent['portfolio'];
  onViewAll: () => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ items, onViewAll }) => {
  // Duplicate items for seamless marquee loop
  const marqueeItems = [...items, ...items, ...items];

  return (
    <section id="portfolio" className="py-24 bg-gray-900 text-white overflow-hidden">
      {/* Header alignment changed for mobile: items-center and text-center default, md:text-left */}
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row justify-between items-center md:items-end gap-6 text-center md:text-left">
        <div>
          <span className="text-accent font-bold tracking-widest text-sm uppercase">Recent Projects</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Selected Works</h2>
        </div>
        <div className="text-gray-400 text-sm max-w-sm text-center md:text-right">
           We deliver quality at scale. Here are some of our latest mass production projects.
        </div>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full py-8 overflow-hidden">
         {/* Gradient Masks for fade effect */}
        <div className="absolute top-0 left-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-r from-gray-900 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-l from-gray-900 to-transparent pointer-events-none" />

        <motion.div 
            className="flex gap-6 md:gap-8 w-max"
            animate={{ x: ["0%", "-33.33%"] }} // Move by 1/3 since we tripled the list
            transition={{ 
                repeat: Infinity, 
                ease: "linear", 
                duration: 25 // Adjust speed here
            }}
        >
            {marqueeItems.map((item, idx) => (
            <div
                key={`${item.id}-${idx}`}
                // Changed width: w-[220px] for mobile, sm:w-[300px], md:w-[400px]
                className="relative w-[220px] sm:w-[300px] md:w-[400px] flex-shrink-0 group cursor-pointer"
            >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-800 mb-4 relative shadow-lg border border-gray-800">
                <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/0 transition-colors" />
                
                {/* Overlay Text */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-black/90 to-transparent">
                    <p className="text-accent text-xs font-bold tracking-wider mb-1 uppercase">{item.category}</p>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                </div>
                </div>
            </div>
            ))}
        </motion.div>
      </div>

      <div className="mt-12 flex justify-center">
        <button 
          onClick={onViewAll}
          className="group flex items-center px-8 py-3 rounded-full border border-gray-700 hover:bg-white hover:text-gray-900 hover:border-white transition-all duration-300"
        >
          <span className="font-medium tracking-wide">View All Projects</span>
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};

export default Portfolio;