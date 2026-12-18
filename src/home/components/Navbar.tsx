import { useState, useEffect } from 'react';
import { Phone, ShieldCheck, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#standards' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Direct Dispatch', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300">
      {/* Top micro-bar: Emergency status */}
      <div className="w-full bg-[#05090E] border-b border-white/5 py-1.5 px-4 text-xs font-mono tracking-wider text-slate-400">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-slate-300 uppercase tracking-widest font-semibold text-[10px]">Monmouth County Active Dispatch</span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline text-slate-400">Based in West Long Branch, Monmouth County — Serving West Long Branch & Surrounding Monmouth County Neighborhoods</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="hidden sm:inline text-slate-400">Upfront Estimates • Honest Pricing</span>
            <span className="text-amber-400/90 font-medium font-sans">Licensed Master Plumbers • Call or Text</span>
          </div>
        </div>
      </div>

      {/* Main dark dramatic navigation */}
      <nav
        className={`w-full transition-all duration-200 border-b ${
          isScrolled
            ? 'bg-[#070D14]/95 backdrop-blur-md border-white/10 shadow-2xl py-3.5'
            : 'bg-[#070D14]/85 backdrop-blur-sm border-white/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand mark */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="h-10 w-10 bg-slate-900 border border-white/15 flex items-center justify-center rounded-lg group-hover:border-sky-500 transition-colors">
              <ShieldCheck className="w-5 h-5 text-sky-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base lg:text-lg tracking-tight text-white flex items-center gap-1.5">
                Ellison’s Plumbing & Heating Inc.
              </span>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest -mt-1">
                8 Locust Ave • West Long Branch, Monmouth County
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.16em] font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Call to action & Direct Phone */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:+17327413547"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs tracking-wide transition-all shadow-lg shadow-sky-500/20 active:scale-95"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              <span>(732) 741-3547</span>
            </a>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white rounded-md bg-slate-900/60 border border-white/10"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden w-full bg-[#070D14] border-b border-white/10 px-6 py-8 shadow-2xl"
          >
            <div className="flex flex-col space-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm uppercase tracking-widest font-semibold text-slate-200 hover:text-sky-400 flex items-center justify-between border-b border-white/5 pb-3"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500" />
                </a>
              ))}
              <div className="pt-2">
                <a
                  href="tel:+17327413547"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-3 py-3.5 rounded-lg bg-sky-500 text-slate-950 font-bold text-sm tracking-wide"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>(732) 741-3547</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}