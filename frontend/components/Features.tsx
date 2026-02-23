import React from 'react';
import { CheckCircle2, Clock, BadgeDollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import { FeatureItem } from '../types';

interface FeaturesProps {
  features: FeatureItem[];
}

const Features: React.FC<FeaturesProps> = ({ features }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'CheckCircle2': return <CheckCircle2 className="w-6 h-6 text-white" />;
      case 'Clock': return <Clock className="w-6 h-6 text-white" />;
      case 'BadgeDollarSign': return <BadgeDollarSign className="w-6 h-6 text-white" />;
      default: return <CheckCircle2 className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why leading brands trust <span className="text-primary">Nusantara Garment</span>
            </h2>
            <p className="text-secondary text-lg mb-8 leading-relaxed">
              We combine traditional craftsmanship with modern manufacturing technology to deliver superior textile products. Our facility in Purwakarta is equipped to handle high-volume orders with precision.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
                    {getIcon(feature.iconName)}
                  </div>
                  <div className="ml-5">
                    <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
                    <p className="text-secondary mt-1">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl"
          >
             <img 
               src="https://picsum.photos/800/1000?grayscale" 
               alt="Factory Worker" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60" />
             <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-2xl font-bold">"Precision in every stitch."</p>
                <p className="mt-2 text-gray-200">Production Head, Purwakarta Plant</p>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;