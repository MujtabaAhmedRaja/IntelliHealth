import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ProductHighlight = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0.3, 0.6], [100, -100]);

  return (
    <section className="py-d-xxl relative overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-d-container-max mx-auto px-d-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-d-xxl items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative group"
          >
            {/* The "Scanner" Frame */}
            <div className="relative glass-panel p-d-xs tech-border overflow-hidden rounded-d-lg">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              <img 
                className="w-full h-auto grayscale brightness-110 opacity-80 group-hover:opacity-100 transition-all duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC04iCxjemFU3I4y-9Js5sNSgL6gQWRTk4cENKoCiW02sz6R-mFEd0MvrnqHqncRTsoXdF2WbDVKjq_f4_zGvmminmDZC6axdbltugcPxV_99sVN25eB01JNeRzwh2UZlKG1BVVT8SmB7veuOVf94t3ScPhPoeY4zrbVuwnbW8QyXYqdDf1HO3-SqX_3DDDy4Lu5iwI5rfZxnLnSYDH0R4uVHFc5QnTHGyOJ9itb60NTL3wpEcBIqHnZ5ESxs68qgttWUEENk8Q2s4" 
                alt="Chest X-ray AI visualization"
              />

              {/* Scanning Line Animation */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-primary shadow-[0_0_20px_#44dee3] animate-scan-y"></div>
              
              {/* Data Overlays */}
              <div className="absolute top-d-md left-d-md flex flex-col gap-d-xs pointer-events-none">
                <div className="bg-surface/80 backdrop-blur-md px-d-sm py-1 border border-primary/40 rounded flex items-center gap-d-sm">
                  <div className="w-1 h-1 bg-primary rounded-full animate-pulse"></div>
                  <span className="font-mono text-[9px] text-primary tracking-[0.2em] uppercase">PNEUMONIA_DETECTOR_V2</span>
                </div>
                <div className="bg-surface/80 backdrop-blur-md px-d-sm py-1 border border-secondary/40 rounded flex items-center gap-d-sm">
                  <div className="w-1 h-1 bg-secondary rounded-full animate-pulse"></div>
                  <span className="font-mono text-[9px] text-secondary tracking-[0.2em] uppercase">CONFIDENCE_SCORE: 98.4%</span>
                </div>
              </div>

              {/* Decorative HUD corners */}
              <div className="absolute bottom-d-md right-d-md font-mono text-[8px] text-white/20 text-right">
                SCAN_ID: #4092-AX<br />
                LAT: 33.6844° N<br />
                LNG: 73.0479° E
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-d-md mb-d-lg">
              <span className="font-mono text-primary text-xs tracking-widest uppercase">Clinical Workflow</span>
              <div className="h-[1px] flex-grow bg-gradient-to-r from-primary to-transparent"></div>
            </div>
            
            <h2 className="font-display text-4xl font-bold mb-d-lg text-on-surface">
              Autonomous Imaging <br />
              <span className="text-primary glow-text">Inference Engine.</span>
            </h2>
            
            <div className="space-y-d-lg">
              {[
                { title: 'Pathology Mapping', icon: 'grid_view', desc: 'Spatially-aware identification of anomalies.' },
                { icon: 'description', title: 'PMDC Drafting', desc: 'Automated clinical report generation.' },
                { icon: 'verified', title: 'Verification Layer', desc: 'Multi-stage validation for diagnostic safety.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-d-lg group cursor-default">
                  <div className="w-10 h-10 shrink-0 border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-on-surface group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="font-body text-sm text-on-surface-variant">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProductHighlight;
