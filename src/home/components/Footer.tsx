import { ShieldCheck, MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#05080E] border-t border-white/10 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand info */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 bg-slate-900 border border-white/15 flex items-center justify-center rounded-lg">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                Ellison’s Plumbing & Heating Inc.
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              Dependable, straightforward prompt plumbing services based in West Long Branch, Monmouth County. Upfront quotes and quality workmanship.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
              <span>Prompt Local Service</span>
              <span>•</span>
              <span>Upfront Estimates</span>
            </div>
          </div>

          {/* Anchor Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white font-semibold mb-4">
              Navigation
            </h4>
            <ul className="space-y-3 text-xs uppercase tracking-wider">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#standards" className="hover:text-white transition-colors">
                  Why Us
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact & Dispatch
                </a>
              </li>
            </ul>
          </div>

          {/* Quick contact summary */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white font-semibold mb-4">
              Dispatch Location
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>8 Locust Ave, West Long Branch, NJ 0744, United States</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Based in West Long Branch, Monmouth County — Serving West Long Branch & Surrounding Monmouth County Neighborhoods</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href="tel:+17327413547" className="hover:text-white font-mono transition-colors font-bold">
                  (732) 741-3547
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                <span className="text-xs font-mono uppercase tracking-wider">Prompt Local Service • 5 Days a Week</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright - strictly NO social media links */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-4">
          <p>© {currentYear} Ellison’s Plumbing & Heating Inc.. All rights reserved.</p>
          <div className="flex items-center gap-6 text-[11px]">
            <span>West Long Branch • Monmouth County, NJ Hub</span>
          </div>
        </div>
      </div>
    </footer>
  );
}