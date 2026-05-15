import React from 'react';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon, title, description, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    viewport={{ once: true }}
    className="group relative glass-panel p-d-xl tech-border overflow-hidden transition-all duration-500 hover:bg-primary/5"
  >
    {/* Animated background on hover */}
    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    
    <div className="relative z-10">
      <div className="w-14 h-14 rounded-d-lg bg-surface border border-outline-variant flex items-center justify-center mb-d-lg group-hover:border-primary/50 transition-colors duration-500">
        <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform duration-500">{icon}</span>
      </div>
      <h3 className="font-display text-2xl font-bold mb-d-md text-on-surface group-hover:text-primary transition-colors">{title}</h3>
      <p className="font-body text-on-surface-variant leading-relaxed mb-d-lg group-hover:text-on-surface transition-colors">{description}</p>
      
      <div className="flex items-center gap-d-sm font-mono text-[10px] tracking-[0.2em] text-primary/40 group-hover:text-primary transition-colors">
        <span className="w-4 h-[1px] bg-current"></span>
        MODULE_READY
      </div>
    </div>

    {/* Decorative Tech Corner */}
    <div className="absolute top-0 right-0 p-d-md">
      <div className="w-2 h-2 border-t border-r border-white/20"></div>
    </div>
  </motion.div>
);

const Features = () => {
  const features = [
    { icon: 'biotech', title: 'Neural Diagnostics', description: 'Advanced computer vision models trained on millions of clinical data points for unmatched precision.' },
    { icon: 'terminal', title: 'PMDC Integration', description: 'Engineered to fit seamlessly into Pakistan’s medical infrastructure with full compliance.' },
    { icon: 'bolt', title: 'Real-time Analytics', description: 'Diagnostic inference delivered in under 60 seconds, enabling critical care triage decisions.' },
    { icon: 'hub', title: 'Enterprise API', description: 'Robust, aerospace-grade architecture built for high-volume hospital imaging networks.' },
  ];

  return (
    <section className="py-d-xxl relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      
      <div className="max-w-d-container-max mx-auto px-d-gutter">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-d-lg">
          {features.map((feature, index) => (
            <FeatureCard key={index} index={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
