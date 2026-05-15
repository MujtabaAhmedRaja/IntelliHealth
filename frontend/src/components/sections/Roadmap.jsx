import React from 'react';
import { motion } from 'framer-motion';

const RoadmapCard = ({ title, description, index }) => (
  <motion.div 
    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
    whileInView={{ opacity: 0.5, x: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className="group relative glass-panel p-d-xl border-dashed border-outline-variant/50 overflow-hidden grayscale hover:grayscale-0 transition-all duration-700"
  >
    <div className="absolute top-d-md right-d-md">
      <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">lock</span>
    </div>
    
    <div className="flex items-center gap-d-md mb-d-md">
      <div className="font-mono text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded">PHASE_0{index + 2}</div>
      <div className="h-px flex-grow bg-outline-variant/30"></div>
    </div>

    <h3 className="font-display text-2xl font-bold mb-d-md text-on-surface-variant group-hover:text-on-surface transition-colors">{title}</h3>
    <p className="font-body text-sm text-outline group-hover:text-on-surface-variant transition-colors">{description}</p>
    
    {/* Progress line placeholder */}
    <div className="mt-d-lg h-1 w-full bg-outline-variant/20 rounded-full overflow-hidden">
      <div className="h-full bg-primary/20 w-1/4"></div>
    </div>
  </motion.div>
);

const Roadmap = () => {
  const modules = [
    { title: 'Kidney CT', description: 'Automated renal calculi detection and volumetric mass analysis for urology suites.' },
    { title: 'Neuro MRI', description: 'Multi-sequence ischemic stroke detection and white matter lesion tracking.' },
    { title: 'Mammography', description: 'Advanced neural networks for micro-calcification classification and screening.' },
  ];

  return (
    <section className="py-d-xxl relative bg-background">
      <div className="max-w-d-container-max mx-auto px-d-gutter relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-d-xxl gap-d-lg">
          <div>
            <div className="font-mono text-primary text-xs tracking-[0.4em] uppercase mb-d-sm">Development Pipeline</div>
            <h2 className="font-display text-5xl font-bold text-on-surface">Expansion Nodes.</h2>
          </div>
          <div className="font-body text-on-surface-variant max-w-sm text-right">
            Our R&D pipeline is engineering specialized modules for Pakistan's most critical medical challenges.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-d-lg">
          {modules.map((module, index) => (
            <RoadmapCard key={index} index={index} {...module} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
