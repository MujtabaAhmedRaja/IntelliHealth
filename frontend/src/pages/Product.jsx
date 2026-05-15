import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/common/Button';
import { apiClient } from '../api/client';

const Product = () => {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setScanning(true);
    setResult(null);
    
    try {
      const data = await apiClient.uploadScan(file);
      setResult(data);
    } catch (error) {
      console.error('Scan failed:', error);
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="bg-background text-on-background">
      {/* Product Overview */}
      <section className="relative min-h-[716px] flex items-center px-d-gutter max-w-d-container-max mx-auto overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-d-lg w-full items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-6 z-10"
          >
            <span className="bg-secondary/10 text-secondary border border-secondary/20 px-d-sm py-d-xs rounded-d-full font-label-caps text-label-caps inline-block mb-d-md uppercase tracking-widest">Clinical Precision AI</span>
            <h1 className="font-display-lg text-display-lg mb-d-lg">Next-Generation Chest X-Ray Diagnostics</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-d-xl max-w-xl leading-relaxed">
              IntelliHealth-AI provides high-fidelity, automated chest X-ray analysis for modern clinical workflows. Reducing diagnostic fatigue and increasing accuracy through advanced computer vision.
            </p>
            <div className="flex gap-d-md">
              <label className="cursor-pointer">
                <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
                <Button as="span" variant="large" className="pointer-events-none">Initialize System</Button>
              </label>
              <Button variant="secondary" className="px-d-xl py-d-md">Technical Specs</Button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="md:col-span-6 relative flex justify-center"
          >
            <div className="relative w-full aspect-square max-w-md bg-surface-container rounded-d-xl border border-outline-variant overflow-hidden glow-hover transition-all group">
              <img 
                className={`w-full h-full object-cover transition-all duration-700 ${scanning ? 'brightness-50' : 'opacity-80 group-hover:opacity-100'}`} 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuApqSga-ohfgI3FJMxHtnLmFvmgWxhKLWzgU2Sph9yfel1PGKU79R6GaHdrvWAVHW1N-bgiz9nvQyOAjoqXBlrEHTjjabcrBTveCtga3y--vCSXithxRRK-y8Uc5sTB-xp6W_HCzITDrecU8iN_LgsLqjDUuXlUAw0Y7UssAAz63ENdhZH7rzXjwoUV1Hj4kf0FHqQfgIzzI4iabXOvElIoO8YUaPwGnA9rc31WXqb1rmXyxmHf1P-DWfeNInyqZWZonIXZXqxwXag" 
                alt="Chest X-ray analysis"
              />
              
              <AnimatePresence>
                {scanning && (
                  <motion.div 
                    initial={{ top: '-10%' }}
                    animate={{ top: '110%' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="absolute left-0 w-full h-[2px] bg-primary shadow-[0_0_20px_#44dee3] z-20"
                  />
                )}
              </AnimatePresence>

              {scanning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <div className="bg-surface/80 backdrop-blur-md px-d-lg py-d-md border border-primary/40 rounded-d-lg flex flex-col items-center">
                    <span className="animate-spin material-symbols-outlined text-primary text-4xl mb-d-sm">sync</span>
                    <span className="font-mono text-xs text-primary tracking-[0.2em]">INFERENCE_IN_PROGRESS</span>
                  </div>
                </div>
              )}

              <AnimatePresence>
                {result && !scanning && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-d-md left-d-md right-d-md bg-surface/90 border border-primary/40 p-d-md rounded-d-lg backdrop-blur-sm z-30"
                  >
                    <div className="flex justify-between items-center mb-d-sm">
                      <div className="flex items-center gap-d-sm">
                        <span className="material-symbols-outlined text-primary">verified_user</span>
                        <span className="font-label-caps text-label-caps text-primary">AI DIAGNOSIS: {result.diagnosis}</span>
                      </div>
                      <span className="font-mono text-[10px] text-on-surface-variant">ID: {result.scan_id}</span>
                    </div>
                    <div className="h-1 bg-outline-variant rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence * 100}%` }}
                        className="h-full bg-secondary"
                      />
                    </div>
                    <div className="flex justify-between mt-1 font-mono text-[9px] text-secondary">
                      <span>CONFIDENCE</span>
                      <span>{(result.confidence * 100).toFixed(1)}%</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {!result && !scanning && (
                <div className="absolute bottom-d-md left-d-md bg-surface/90 border border-primary/40 p-d-md rounded-d-lg backdrop-blur-sm">
                  <div className="flex items-center gap-d-sm">
                    <span className="material-symbols-outlined text-primary">clinical_notes</span>
                    <span className="font-label-caps text-label-caps text-primary">SYSTEM READY FOR UPLOAD</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-surface-container-low py-d-xxl border-y border-outline-variant">
        <div className="max-w-d-container-max mx-auto px-d-gutter">
          <div className="text-center mb-d-xxl">
            <h2 className="font-headline-lg text-headline-lg mb-d-md">Seamless Clinical Workflow</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-d-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-d-xl relative">
            {[
              { icon: 'upload_file', title: '1. Upload Scan', desc: 'Securely transmit DICOM images via local gateway or encrypted cloud upload.' },
              { icon: 'psychology', title: '2. AI Analyzes', desc: 'Deep neural networks process scans in seconds, identifying key pathological markers.' },
              { icon: 'description', title: '3. Report Generated', desc: 'Receive a structured report with confidence scores and interactive heatmaps.' },
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-d-full bg-surface-container-high border border-outline-variant flex items-center justify-center mb-d-lg group-hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-primary text-3xl">{step.icon}</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-d-sm">{step.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant px-d-md">{step.desc}</p>
              </motion.div>
            ))}
            <div className="hidden md:block absolute top-8 left-[33%] w-[15%] h-[1px] bg-outline-variant"></div>
            <div className="hidden md:block absolute top-8 right-[33%] w-[15%] h-[1px] bg-outline-variant"></div>
          </div>
        </div>
      </section>

      {/* Diagnostic Modules */}
      <section className="py-d-xxl px-d-gutter max-w-d-container-max mx-auto">
        <h2 className="font-headline-lg text-headline-lg mb-d-xl">Diagnostic Modules</h2>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-d-lg">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="lg:col-span-2 bg-surface-container-high border border-primary p-d-lg rounded-d-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-d-md">
              <span className="bg-secondary/20 text-secondary border border-secondary/40 px-d-sm py-d-xs rounded-d-base font-label-caps text-[10px] tracking-widest uppercase">Active Module</span>
            </div>
            <span className="material-symbols-outlined text-primary text-4xl mb-d-md">Record</span>
            <h3 className="font-headline-md text-headline-md mb-d-md">Chest X-Ray Engine</h3>
            <ul className="space-y-d-sm mb-d-xl">
              <li className="flex items-center gap-d-sm text-on-surface">
                <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                <span className="font-body-md text-body-md">Normal/Abnormal Screening</span>
              </li>
              <li className="flex items-center gap-d-sm text-on-surface">
                <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                <span className="font-body-md text-body-md">Pneumonia & TB Detection</span>
              </li>
              <li className="flex items-center gap-d-sm text-on-surface">
                <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                <span className="font-body-md text-body-md">Automated Clinical Reports</span>
              </li>
            </ul>
            <Button className="w-full py-d-md font-bold">Configure Integration</Button>
          </motion.div>
          
          <div className="bg-surface-container border border-outline-variant p-d-lg rounded-d-xl flex flex-col justify-between opacity-70">
            <div>
              <div className="flex justify-between items-start mb-d-md">
                <span className="material-symbols-outlined text-outline text-3xl">Faders</span>
                <span className="material-symbols-outlined text-outline">lock</span>
              </div>
              <h4 className="font-headline-sm text-headline-sm mb-d-sm text-on-surface">Kidney CT</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">Automated stone detection and renal mass screening.</p>
            </div>
            <span className="font-label-caps text-label-caps text-outline mt-d-lg tracking-widest uppercase">Coming Soon</span>
          </div>
          
          <div className="bg-surface-container border border-outline-variant p-d-lg rounded-d-xl flex flex-col justify-between opacity-70">
            <div>
              <div className="flex justify-between items-start mb-d-md">
                <span className="material-symbols-outlined text-outline text-3xl">psychology</span>
                <span className="material-symbols-outlined text-outline">lock</span>
              </div>
              <h4 className="font-headline-sm text-headline-sm mb-d-sm text-on-surface">Brain MRI</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">White matter lesion tracking and ischemic stroke alerts.</p>
            </div>
            <span className="font-label-caps text-label-caps text-outline mt-d-lg tracking-widest uppercase">Coming Soon</span>
          </div>
        </div>
      </section>

      {/* Product CTA */}
      <section className="py-d-xxl px-d-gutter">
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="max-w-d-container-max mx-auto bg-primary rounded-d-xl p-d-xxl text-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
          <h2 className="font-display-lg text-display-lg text-on-primary-container mb-d-lg relative z-10">Revolutionize Your Diagnostic Workflow</h2>
          <p className="font-body-lg text-body-lg text-on-primary-container/80 mb-d-xl max-w-2xl mx-auto relative z-10 leading-relaxed">
            Join leading medical institutions reducing time-to-report and improving clinical outcomes with IntelliHealth-AI.
          </p>
          <Button className="bg-on-primary-container text-primary-container px-d-xxl py-d-lg rounded-d-full font-bold text-headline-sm hover:scale-105 shadow-xl relative z-10">
            Request a Demo
          </Button>
        </motion.div>
      </section>
    </div>
  );
};

export default Product;
