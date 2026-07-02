import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenConsultation: () => void;
}

export default function Navbar({ isDark, onToggleTheme, onOpenConsultation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active section check
      const sections = ['home', 'services', 'why-us', 'process', 'portfolio', 'industries', 'faq', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Why Choose Us', href: '#why-us', id: 'why-us' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'Industries', href: '#industries', id: 'industries' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isDark
            ? 'bg-brand-dark/85 backdrop-blur-md shadow-lg border-b border-white/10 py-3'
            : 'bg-white/90 backdrop-blur-md shadow-md border-b border-brand-primary/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#home" className="flex items-center space-x-2">
              <span className="text-xl md:text-2xl font-extrabold tracking-wider transition-colors duration-200">
                <span className={isDark ? 'text-white' : 'text-brand-primary'}>PRIMA</span>
                <span className="text-brand-secondary"> DESIGNING</span>
              </span>
              <span className="h-2 w-2 rounded-full bg-brand-secondary animate-pulse" />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative ${
                  activeSection === link.id
                    ? 'text-brand-secondary'
                    : isDark
                    ? 'text-gray-300 hover:text-white'
                    : 'text-brand-primary hover:text-brand-secondary'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-secondary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Dark/Light mode toggle */}
            <button
              id="theme-toggle-btn"
              onClick={onToggleTheme}
              className={`p-2 rounded-full border transition-all duration-300 ${
                isDark
                  ? 'border-white/10 hover:bg-white/10 text-brand-secondary'
                  : 'border-brand-primary/10 hover:bg-brand-primary/5 text-brand-primary'
              }`}
              aria-label="Toggle theme mode"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* CTA Button */}
            <button
              id="nav-cta-btn"
              onClick={onOpenConsultation}
              className="flex items-center gap-2 bg-gradient-orange hover:opacity-90 text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-brand-secondary/25"
            >
              Free Consultation
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile menu button & Theme toggle */}
          <div className="flex items-center space-x-3 lg:hidden">
            <button
              id="theme-toggle-mobile"
              onClick={onToggleTheme}
              className={`p-2 rounded-full border transition-all duration-300 ${
                isDark
                  ? 'border-white/10 hover:bg-white/10 text-brand-secondary'
                  : 'border-brand-primary/10 hover:bg-brand-primary/5 text-brand-primary'
              }`}
              aria-label="Toggle theme mode"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${
                isDark ? 'text-gray-300 hover:text-white' : 'text-brand-primary hover:text-brand-secondary'
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden border-b ${
              isDark ? 'bg-brand-dark border-white/10' : 'bg-white border-brand-primary/5'
            }`}
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`block px-3 py-3 rounded-md text-base font-semibold ${
                    activeSection === link.id
                      ? 'text-brand-secondary bg-brand-secondary/10'
                      : isDark
                      ? 'text-gray-300 hover:text-white hover:bg-white/5'
                      : 'text-brand-primary hover:text-brand-secondary hover:bg-brand-primary/5'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-gray-700/20">
                <button
                  id="mobile-cta-btn"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-orange text-white font-semibold py-3 px-4 rounded-full shadow-md"
                >
                  Get Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
