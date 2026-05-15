import React from 'react';
import { motion } from 'framer-motion';

const ProblemStatement = () => {
  return (
    <section className="py-d-xxl relative bg-background overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-px bg-primary/5 -translate-y-1/2"></div>
      
      <div className="max-w-d-container-max mx-auto px-d-gutter">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-d-xl items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="md:col-span-5 relative"
          >
            <div className="inline-flex items-center gap-d-md px-d-md py-1 border border-primary/20 bg-primary/5 rounded-d-full mb-d-lg">
              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
              <span className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase">Critical Data Node</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-none font-bold mb-d-md text-on-surface">
              Addressing <br />
              <span className="text-primary">Clinical Scarcity.</span>
            </h2>
            <div className="w-24 h-px bg-primary/40 mt-d-lg"></div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:col-span-7 relative"
          >
            <div className="glass-panel p-d-xl tech-border">
              <p className="font-body text-xl text-on-surface-variant leading-relaxed">
                Pakistan faces a critical imbalance: one radiologist for every <span className="text-primary font-bold">100,000</span> citizens. 
                Our infrastructure mitigates this shortage by deploying autonomous clinical intelligence to every node, 
                ensuring <span className="text-on-surface font-semibold">high-fidelity diagnostics</span> reach every corner of the nation.
              </p>
              
              <div className="mt-d-xl flex items-center gap-d-xl">
                <div>
                  <div className="font-display text-3xl font-bold text-primary">100K:1</div>
                  <div className="font-mono text-[10px] text-on-surface-variant tracking-widest mt-1 uppercase">Surgeon Ratio</div>
                </div>
                <div className="w-px h-10 bg-outline-variant"></div>
                <div>
                  <div className="font-display text-3xl font-bold text-secondary">0.02s</div>
                  <div className="font-mono text-[10px] text-on-surface-variant tracking-widest mt-1 uppercase">Inference Speed</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;
