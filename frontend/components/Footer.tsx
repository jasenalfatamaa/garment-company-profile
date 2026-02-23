import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { SiteContent } from '../types';

interface FooterProps {
  contact: SiteContent['contact'];
  onOpenAdmin: () => void;
}

const Footer: React.FC<FooterProps> = ({ contact, onOpenAdmin }) => {
  return (
    <footer id="contact" className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-primary h-10 w-10 rounded-lg shadow-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg leading-none">NG</span>
              </div>
              <span className="text-lg font-bold text-gray-900 tracking-tight">
                NUSANTARA GARMENT
              </span>
            </div>
            <p className="text-secondary leading-relaxed">
              Your trusted partner for high-quality garment production. Built on integrity, precision, and speed.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-secondary hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="text-secondary hover:text-primary transition-colors">Services</a></li>
              <li><a href="#portfolio" className="text-secondary hover:text-primary transition-colors">Portfolio</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                <span className="text-secondary">{contact.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                <span className="text-secondary">{contact.phone}</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                <span className="text-secondary">{contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Nusantara Garment. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
             <button onClick={onOpenAdmin} className="hover:text-primary transition-colors">Admin Access</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;