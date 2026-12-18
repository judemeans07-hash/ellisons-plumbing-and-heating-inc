import { motion } from 'framer-motion';
import { Award, Zap, Shield, FileText } from 'lucide-react';

export default function WhyUs() {
  const pillars = [
    {
      icon: Zap,
      title: 'Fast Local Response',
      text: 'Based in West Long Branch, we serve West Long Branch and surrounding Monmouth County neighborhoods and aim to get a technician to you quickly when you have a plumbing problem.',
    },
    {
      icon: Award,
      title: 'Careful, Respectful Service',
      text: 'Our goal is tidy, respectful work in your home — protecting your space and cleaning up when the job is done.',
    },
    {
      icon: FileText,
      title: 'Transparent, Upfront Pricing',
      text: 'We provide clear estimates for your approval before starting any work, focused on quality workmanship.',
    },
    {
      icon: Shield,
      title: 'Leak & Drain Diagnostics',
      text: 'We use professional inspection tools to locate blockages and hidden pipe issues, helping avoid unnecessary drywall or floor damage.',
    },
  ];

  return (
    <section id="standards" className="py-32 md:py-40 bg-[#0A101A] relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Bold Editorial Statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-400 block mb-4">
              Our Commitment
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-8 leading-tight">
              Straightforward plumbing you can depend on, day or night.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed mb-8">
              Plumbing problems are stressful enough without dealing with late arrivals, surprise charges, or messy work. We built our company around prompt dispatch, honest communication, and doing the job right.
            </p>
          </div>

          {/* Right Column: Clean Grid of Pillars with Restrained Corners */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 100,
                    damping: 18,
                    delay: index * 0.1,
                  }}
                  className="p-8 rounded-xl bg-[#080E17] border border-white/10 hover:border-sky-500/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="h-10 w-10 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center text-sky-400 mb-6">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-white mb-3 tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
                      Standard #{index + 1}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}