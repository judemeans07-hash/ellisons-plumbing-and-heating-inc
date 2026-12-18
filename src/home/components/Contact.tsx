import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Zap } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 md:py-40 bg-[#09101C] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-wider mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6"
          >
            Need a Plumber Right Now?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed"
          >
            Don't let a small leak turn into costly water damage. Call our direct line for fast dispatch and upfront estimates in West Long Branch & surrounding Monmouth County neighborhoods.
          </motion.p>
        </div>

        {/* Big Action Call Box (NO FORMS OR INPUTS) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto p-8 sm:p-12 rounded-2xl bg-[#060B12] border border-white/15 shadow-2xl text-center relative"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="h-12 w-12 rounded-full bg-sky-500 text-slate-950 flex items-center justify-center shadow-lg shadow-sky-500/30">
              <Phone className="w-5 h-5 fill-current" />
            </div>
          </div>

          <div className="pt-2 mb-4">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
              Direct Phone Line
            </span>
          </div>

          <div className="mb-8">
            <a
              href="tel:+17327413547"
              className="font-display text-3xl sm:text-5xl font-extrabold text-white hover:text-sky-400 transition-colors tracking-tight block py-2"
            >
              (732) 741-3547
            </a>
            <span className="text-xs text-emerald-400 font-mono flex items-center justify-center gap-1.5 mt-2">
              <Zap className="w-3.5 h-3.5 fill-current" />
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
            <a
              href="tel:+17327413547"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-3 py-4 px-6 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm tracking-wider uppercase transition-all shadow-xl shadow-sky-500/25 active:scale-98"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call (732) 741-3547</span>
            </a>

            <a
              href="sms:+17327413547"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 py-4 px-6 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-white/15 font-semibold text-sm tracking-wider uppercase transition-all"
            >
              <span>Text (732) 741-3547</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10 text-left">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-sky-400 mt-1 shrink-0" />
              <div>
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Physical Address</p>
                <p className="text-sm font-semibold text-slate-200">8 Locust Ave, West Long Branch, NJ 0744</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-sky-400 mt-1 shrink-0" />
              <div>
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Service Area</p>
                <p className="text-sm font-semibold text-slate-200">West Long Branch & Surrounding Monmouth County Neighborhoods</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-sky-400 mt-1 shrink-0" />
              <div>
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Hours of Operation</p>
                <p className="text-sm font-semibold text-slate-200">Prompt Local Service • 5 Days a Week</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}