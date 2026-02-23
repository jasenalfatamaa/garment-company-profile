import React from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { SiteContent } from '../types';

interface ContactSectionProps {
  contact: SiteContent['contact'];
}

const ContactSection: React.FC<ContactSectionProps> = ({ contact }) => {
  return (
    <section id="contact-section" className="py-24 bg-background border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
           <span className="text-accent font-bold tracking-widest text-sm uppercase">Get In Touch</span>
           <h2 className="text-4xl font-bold text-primary mt-2">Ready to Start Production?</h2>
           <p className="text-secondary mt-4 max-w-xl mx-auto">
             Contact us today for a free consultation and quote. We are ready to handle orders of any scale.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          
          {/* Contact Details */}
          <div className="bg-primary p-12 text-white relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            
            <div>
                <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
                <div className="space-y-8">
                    <div className="flex items-start">
                        <div className="bg-white/20 p-3 rounded-lg mr-4">
                            <MapPin className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                            <p className="text-white/60 text-sm font-medium uppercase tracking-wider mb-1">Our Location</p>
                            <p className="text-lg font-medium leading-relaxed">{contact.address}</p>
                        </div>
                    </div>

                    <div className="flex items-center">
                        <div className="bg-white/20 p-3 rounded-lg mr-4">
                            <Phone className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                            <p className="text-white/60 text-sm font-medium uppercase tracking-wider mb-1">Phone Number</p>
                            <p className="text-lg font-medium">{contact.phone}</p>
                        </div>
                    </div>

                    <div className="flex items-center">
                        <div className="bg-white/20 p-3 rounded-lg mr-4">
                            <Mail className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                            <p className="text-white/60 text-sm font-medium uppercase tracking-wider mb-1">Email Address</p>
                            <p className="text-lg font-medium">{contact.email}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/20">
                <p className="text-white/80 italic">"We prioritize quality and punctuality for every stitch we make."</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-12">
             <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
                        <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                        <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="+62..." />
                    </div>
                </div>
                
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="john@company.com" />
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Tell us about your order..." />
                </div>

                <button type="button" className="w-full bg-accent text-white font-bold py-4 rounded-xl hover:bg-amber-600 transition-all shadow-lg hover:shadow-xl flex items-center justify-center">
                    <Send className="w-5 h-5 mr-2" /> Send Message
                </button>
             </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;