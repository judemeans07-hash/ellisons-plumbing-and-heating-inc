import { motion } from 'framer-motion';
import { Phone, Clock, DollarSign, MapPin, ArrowRight } from 'lucide-react';

export default function Hero() {
  const springTransition = {
    type: 'spring' as const,
    stiffness: 100,
    damping: 18,
  };

  return (
    <section className="relative min-h-screen bg-[#070D14] flex flex-col justify-between overflow-hidden">
      {/* Background with dark gradient overlay and industrial structural texture */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/nyc-plumbing-pipes-mechanics/1920/1080"
          alt="Clean modern commercial water valves and copper pipe connections"
          onError={(e) => {
            e.currentTarget.src = 'https://picsum.photos/seed/fallback/1920/1080';
          }}
          className="w-full h-full object-cover object-center brightness-40 contrast-125 opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070D14]/90 via-[#070D14]/85 to-[#070D14]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
      </div>

      {/* Main hero content container - compensated for fixed navbar */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 pb-20 flex-1 flex flex-col justify-center">
        <div className="max-w-4xl">
          {/* Decorative accent line & micro-tag above headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springTransition, delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-[2px] w-12 bg-sky-500 inline-block" />
            <span className="text-xs uppercase tracking-[0.25em] font-mono text-sky-400 font-semibold">
              Fast & Dependable Plumbing • West Long Branch, Monmouth County
            </span>
          </motion.div>

          {/* Primary readable headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springTransition, delay: 0.2 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-8"
          >
            40+ years of trusted Monmouth County plumbing, heating, and boiler service.
          </motion.h1>

          {/* Subtitle / Value proposition */}
          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springTransition, delay: 0.3 }}
            className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mb-10"
          >
            Dependable, prompt, and trusted scheduled plumbing based in West Long Branch, Monmouth County. From sudden leaks to drain clogs and water heaters, we provide upfront quotes and clean, reliable work.
          </motion.p>

          {/* Primary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springTransition, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <a
              href="tel:+17327413547"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm tracking-wider uppercase transition-all shadow-xl shadow-sky-500/25 active:scale-95"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call (732) 741-3547</span>
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-white/10 font-semibold text-sm tracking-wide transition-all"
            >
              <span>View Our Services</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating stats badges anchored at bottom */}
      <div className="relative z-10 w-full border-t border-white/10 bg-[#080E18]/70 backdrop-blur-sm py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-sky-400 mt-1 shrink-0" />
              <div>
                <p className="font-display text-xl font-bold text-white tracking-tight">8AM - 5PM • Mon. - Fri.</p>
                <p className="text-xs text-slate-400 font-mono">Prompt, Quality Local Response</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <DollarSign className="w-5 h-5 text-sky-400 mt-1 shrink-0" />
              <div>
                <p className="font-display text-xl font-bold text-white tracking-tight">Upfront Quotes</p>
                <p className="text-xs text-slate-400 font-mono">Clear, Honest Pricing</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-sky-400 mt-1 shrink-0" />
              <div>
                <p className="font-display text-xl font-bold text-white tracking-tight">5.0★ Rated</p>
                <p className="text-xs text-slate-400 font-mono">Verified Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}