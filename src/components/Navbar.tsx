import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { Button } from './Button';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Solutions', page: 'solutions' },
    { label: 'Industries', page: 'industries' },
    { label: 'Technology', page: 'technology' },
    { label: 'Projects', page: 'projects' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleLinkClick = (page: Page) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs py-3.5'
          : 'bg-white/80 backdrop-blur-sm border-b border-slate-200 py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Typographic Wordmark / Brand */}
          <button
            id="brand-logo-btn"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2 text-left focus:outline-none group"
          >
            <span className="text-2xl font-bold tracking-tighter text-slate-900 font-sans">
              PROPEL<span className="text-amber-600">TECH</span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-xs font-semibold uppercase tracking-widest text-slate-500">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  id={`nav-link-${link.page}`}
                  onClick={() => handleLinkClick(link.page)}
                  className={`py-1 transition-colors relative ${
                    isActive
                      ? 'text-slate-900 border-b-2 border-amber-600 font-bold'
                      : 'hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Primary Action CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              id="navbar-talk-to-engineer-btn"
              variant="primary"
              size="md"
              href="#contact"
              onClick={() => handleLinkClick('contact')}
            >
              Talk to an Engineer
            </Button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex lg:hidden items-center">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-6 pt-4 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  id={`mobile-nav-link-${link.page}`}
                  onClick={() => handleLinkClick(link.page)}
                  className={`w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest transition-colors ${
                    isActive
                      ? 'bg-amber-50 text-amber-700 border-l-2 border-amber-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200">
            <Button
              id="mobile-menu-talk-to-engineer-btn"
              variant="primary"
              size="lg"
              className="w-full"
              href="#contact"
              onClick={() => handleLinkClick('contact')}
            >
              Talk to an Engineer
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
