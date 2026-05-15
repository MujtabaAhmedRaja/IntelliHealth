import React from 'react';
import { motion } from 'framer-motion';

const StatItem = ({ value, label, description, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.2, duration: 0.8 }}
    viewport={{ once: true }}
    className="relative p-d-xl glass-panel tech-border"
  >
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
    
    <motion.div 
      initial={{ scale: 0.5 }}
      whileInView={{ scale: 1 }}
      transition={{ delay: index * 0.2 + 0.3, type: 'spring' }}
      className="font-display text-6xl font-bold text-primary mb-d-md glow-text"
    >
      {value}
    </motion.div>
    
    <div className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase mb-d-sm">{label}</div>
    <p className="font-body text-sm text-on-surface-variant max-w-[200px] mx-auto">{description}</p>
    
    <div className="absolute bottom-d-sm left-d-sm font-mono text-[8px] text-white/10 uppercase">
      DATA_PT_{index + 401}
    </div>
  </motion.div>
);

const Stats = () => {
  const stats = [
    { value: '98.4%', label: 'Precision Rate', description: 'Clinical-grade inference accuracy verified by senior radiologists.' },
    { value: '0.4s', label: 'Latent Speed', description: 'Real-time processing optimized for high-throughput hospitals.' },
    { value: '24/7', label: 'Availability', description: 'Decentralized AI infrastructure ensuring constant diagnostic uptime.' },
  ];

  return (
    <section className="py-d-xxl relative bg-background">
      <div className="grid-bg absolute inset-0 opacity-10"></div>
      
      <div className="max-w-d-container-max mx-auto px-d-gutter relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-d-lg text-center">
          {stats.map((stat, index) => (
            <StatItem key={index} index={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
