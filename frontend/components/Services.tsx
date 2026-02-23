import React from 'react';
import { motion } from 'framer-motion';
import { Shirt, Briefcase, Factory } from 'lucide-react';
import { SiteContent } from '../types';

interface ServicesProps {
  services: SiteContent['services'];
}

const Services: React.FC<ServicesProps> = ({ services }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Briefcase': return <Briefcase className="w-8 h-8 text-primary" />;
      case 'Factory': return <Factory className="w-8 h-8 text-primary" />;
      case 'Shirt': return <Shirt className="w-8 h-8 text-primary" />;
      default: return <Shirt className="w-8 h-8 text-primary" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-primary font-bold text-3xl md:text-4xl mb-4">Our Expertise</h2>
          <div className="w-20 h-1 bg-accent rounded md:mx-0 mx-auto" />
          <p className="mt-4 text-secondary max-w-2xl mx-auto md:mx-0">
            Specialized manufacturing services tailored for corporate and large-scale needs.
          </p>
        </div>

        {/* Changed grid-cols-1 to sm:grid-cols-2 for mobile landscape & tablet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                {getIcon(service.iconName)}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-secondary leading-relaxed mb-6">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;