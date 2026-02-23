import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Scroll Spy Logic
      const sections = ['home', 'services', 'portfolio', 'why-us', 'process', 'reviews', 'contact-section'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if section is approximately in the middle of the viewport
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      setMobileMenuOpen(false);
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#portfolio' },
    { name: 'About Us', href: '#why-us' },
    { name: 'Contact', href: '#contact-section' },
  ];

  const isLinkActive = (href: string) => {
    const sectionId = href.replace('#', '');
    if (sectionId === 'why-us') {
      return ['why-us', 'process', 'reviews'].includes(activeSection);
    }
    return activeSection === sectionId;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-2 md:py-4'
          : 'bg-transparent py-4 md:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2 md:space-x-3">
          {/* Responsive Icon Size: h-8 w-8 on mobile, h-10 w-10 on desktop */}
          <div className="bg-primary h-8 w-8 md:h-10 md:w-10 rounded-lg shadow-lg flex items-center justify-center transition-all duration-300">
            <span className="text-white font-bold text-sm md:text-lg leading-none">NG</span>
          </div>
          <div>
            {/* Responsive Text Size: text-sm on mobile, text-lg on desktop */}
            <span className={`text-sm md:text-lg font-bold tracking-tight block leading-none transition-colors duration-300 ${scrolled ? 'text-primary' : 'text-white'}`}>
              NUSANTARA
            </span>
            {/* Responsive Subtext Size */}
            <span className={`text-[10px] md:text-xs font-medium tracking-widest block transition-colors duration-300 ${scrolled ? 'text-secondary' : 'text-gray-300'}`}>
              GARMENT
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="relative group py-2"
            >
              <span className={`text-sm font-medium transition-colors ${
                isLinkActive(link.href)
                  ? 'text-accent' 
                  : (scrolled ? 'text-secondary hover:text-primary' : 'text-gray-200 hover:text-white')
              }`}>
                {link.name}
              </span>
              {isLinkActive(link.href) && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                  initial={false}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={`w-6 h-6 ${scrolled ? 'text-primary' : 'text-white'}`} />
          ) : (
            <Menu className={`w-6 h-6 ${scrolled ? 'text-primary' : 'text-white'}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="px-6 py-4 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`font-medium ${
                    isLinkActive(link.href) ? 'text-accent' : 'text-secondary'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;