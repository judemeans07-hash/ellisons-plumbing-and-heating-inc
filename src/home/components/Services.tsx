import { motion } from 'framer-motion';
import { AlertCircle, Waves, Flame, Wrench, Droplets, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 18 },
    },
  };

  const capabilities = [
    {
      num: '01',
      title: 'Residential & Commercial Plumbing',
      description:
        'Rapid response for burst pipes, sudden leaks, overflowing fixtures, and no-water emergencies — day or night, across West Long Branch and the surrounding Monmouth County neighborhoods.',
      icon: AlertCircle,
      features: ['Around-the-clock dispatch', 'Careful, clean repairs', 'Estimate before work begins'],
    },
    {
      num: '02',
      title: 'Rapid Drain Cleaning',
      description:
        'Clearing stubborn kitchen sinks, backed-up toilets, and main lines using professional drain snakes and clearing equipment that gets water flowing smoothly again.',
      icon: Waves,
      features: ['Camera inspections when needed', 'Thorough blockage removal', 'Practical advice to prevent clogs'],
    },
    {
      num: '03',
      title: 'Shower & Bathtub Clogs',
      description:
        'Standing water and slow-draining tubs cleared fast. We remove hair and soap buildup, clear the trap and branch lines, and make sure your shower and tub drain freely again.',
      icon: Droplets,
      features: ['Thorough blockage removal', 'Trap and branch line clearing', 'Practical advice to prevent clogs'],
    },
    {
      num: '04',
      title: 'Water Heater Repairs & Leak Detection',
      description:
        'Fast repairs for gas, electric, and tankless water heaters, plus professional leak detection using inspection tools that pinpoint hidden pipe issues without unnecessary damage.',
      icon: Flame,
      features: ['Repairs on popular models', 'Accurate leak detection', 'Tested for safety and leaks'],
    },
    {
      num: '04',
      title: 'Faucet & Fixture Replacement',
      description:
        'Installation and replacement of faucets, showerheads, toilets, shut-off valves, and piping connections.',
      icon: Wrench,
      features: ['Quality fixtures and fittings', 'Tidy, respectful technicians', 'Neat and durable workmanship'],
    },
  ];

  return (
    <section id="services" className="py-32 md:py-40 bg-[#070D14] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with generous whitespace */}
        <div className="max-w-2xl mb-24">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-400">
              What We Do
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Reliable plumbing services for homes, apartments, and businesses.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            From sudden leaks to stubborn clogs and water heater trouble, we aim to diagnose the issue, explain the fix clearly, and keep your space clean.
          </p>
        </div>

        {/* Large numbered editorial list layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="divide-y divide-white/10"
        >
          {capabilities.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.num}
                variants={itemVariants}
                className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start group"
              >
                {/* Number & Icon */}
                <div className="lg:col-span-2 flex items-center gap-4">
                  <span className="font-mono text-3xl md:text-4xl font-bold text-slate-600 group-hover:text-sky-400 transition-colors">
                    {service.num}
                  </span>
                  <div className="p-2.5 rounded-md bg-slate-900 border border-white/10 text-slate-400 group-hover:text-sky-400 group-hover:border-sky-500/40 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Title & Description */}
                <div className="lg:col-span-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-4 group-hover:text-sky-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                    {service.description}
                  </p>
                </div>

                {/* Bullet Features & CTA trigger */}
                <div className="lg:col-span-4 flex flex-col justify-between h-full pt-1">
                  <ul className="space-y-2.5 mb-6">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs text-slate-300 font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="tel:+17327413547"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400 hover:text-sky-300 transition-colors pt-2"
                  >
                    <span>Request Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}