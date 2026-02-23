import React from 'react';
import { motion } from 'framer-motion';
import { SiteContent } from '../types';

interface HeroProps {
  data: SiteContent['hero'];
}

const Hero: React.FC<HeroProps> = ({ data }) => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={data.imageUrl}
          alt="Factory Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-3 py-1 mb-6 border border-white/30 rounded-full text-xs font-medium text-white tracking-widest uppercase bg-white/10 backdrop-blur-sm">
              Established 2008
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6 tracking-tight">
              {data.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl font-light">
              {data.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="px-8 py-4 bg-accent text-white font-semibold rounded shadow-lg hover:bg-amber-600 transition-all text-center transform hover:translate-y-px"
              >
                Get a Quote
              </a>
              <a 
                href="#portfolio" 
                className="px-8 py-4 bg-transparent border border-white text-white font-semibold rounded hover:bg-white hover:text-primary transition-all text-center"
              >
                View Portfolio
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;