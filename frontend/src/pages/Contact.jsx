import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import { apiClient } from '../api/client';

const Contact = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    organization: '',
    clinical_role: 'Radiologist',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });
    
    try {
      const response = await apiClient.submitDemoRequest(formData);
      setStatus({ type: 'success', message: response.message });
      setFormData({ full_name: '', organization: '', clinical_role: 'Radiologist', email: '', phone: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to submit request. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-background text-on-background min-h-screen">
      <div className="max-w-d-container-max mx-auto px-d-gutter grid grid-cols-1 lg:grid-cols-12 gap-d-xxl py-d-xxl">
        {/* Left Column */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5 flex flex-col gap-d-xl"
        >
          <div className="flex flex-col gap-d-md">
            <span className="text-secondary font-label-caps tracking-[0.2em] uppercase">Clinical Excellence</span>
            <h1 className="font-display-lg text-display-lg text-on-surface">
              Precision Diagnostics <br/><span className="text-primary">Starts Here.</span>
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-lg">
              Transform your radiology workflow with AI-driven insights. Our team is ready to provide a customized walkthrough of our diagnostic suite.
            </p>
          </div>

          <div className="flex flex-col gap-d-lg bg-surface-container-low p-d-xl rounded-d-xl border border-outline-variant/30">
            <h3 className="font-headline-sm text-on-surface flex items-center gap-d-sm">
              <span className="material-symbols-outlined text-primary">clinical_notes</span>
              What Happens Next
            </h3>
            <div className="flex flex-col gap-d-lg relative">
              {[
                { step: 1, title: 'Initial Review', desc: "Our clinical analysts review your organization's specific diagnostic requirements and volume.", active: true },
                { step: 2, title: 'Expert Consultation', desc: 'A specialist reaches out within 24 hours to align on technical integration and use cases.', active: false },
                { step: 3, title: 'Live Systems Demo', desc: 'A deep-dive session showcasing our AI models running on your specific dataset types.', active: false },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-d-md relative z-10">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-d-full flex items-center justify-center font-bold text-sm ${
                      item.active ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-highest border border-outline-variant text-on-surface-variant'
                    }`}>
                      {item.step}
                    </div>
                    {idx < 2 && <div className="w-[1px] h-full bg-outline-variant/50 my-d-xs"></div>}
                  </div>
                  <div className={idx < 2 ? 'pb-d-md' : ''}>
                    <p className={`font-headline-sm text-base ${item.active ? 'text-primary' : 'text-on-surface'}`}>{item.title}</p>
                    <p className="font-body-sm text-on-surface-variant">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-d-lg">
            <div className="flex flex-col gap-d-xs">
              <span className="font-label-caps text-on-tertiary-fixed-variant uppercase tracking-widest">Office</span>
              <p className="font-body-md text-on-surface">Sector F-7, Jinnah Avenue<br/>Islamabad, Pakistan 44000</p>
            </div>
            <div className="flex flex-col gap-d-xs">
              <span className="font-label-caps text-on-tertiary-fixed-variant uppercase tracking-widest">Contact</span>
              <p className="font-body-md text-on-surface">+92 (51) 555-0192</p>
              <p className="font-body-md text-primary">hello@intellihealth-ai.com</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-7"
        >
          <div className="bg-surface-container p-d-xl rounded-d-xl border border-outline-variant glow-hover transition-all duration-300">
            <div className="mb-d-xl">
              <h2 className="font-headline-lg text-on-surface">Request a Technical Demo</h2>
              <p className="text-on-surface-variant font-body-md">Fill out the clinical intake form below.</p>
            </div>
            
            {status.message && (
              <div className={`mb-d-lg p-d-md rounded border ${status.type === 'success' ? 'bg-secondary/10 border-secondary text-secondary' : 'bg-error/10 border-error text-error'}`}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-d-lg">
              <div className="flex flex-col gap-d-xs">
                <label className="font-label-caps text-on-surface-variant uppercase">Full Name</label>
                <input 
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  className="bg-surface-container-low border border-outline-variant/30 rounded-d-lg px-d-md py-d-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                  placeholder="Dr. Sarah Chen" 
                  type="text"
                />
              </div>
              <div className="flex flex-col gap-d-xs">
                <label className="font-label-caps text-on-surface-variant uppercase">Organization</label>
                <input 
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  required
                  className="bg-surface-container-low border border-outline-variant/30 rounded-d-lg px-d-md py-d-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                  placeholder="Global Health Diagnostics" 
                  type="text"
                />
              </div>
              <div className="flex flex-col gap-d-xs">
                <label className="font-label-caps text-on-surface-variant uppercase">Clinical Role</label>
                <select 
                  name="clinical_role"
                  value={formData.clinical_role}
                  onChange={handleChange}
                  className="bg-surface-container-low border border-outline-variant/30 rounded-d-lg px-d-md py-d-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none appearance-none"
                >
                  <option>Radiologist</option>
                  <option>IT Administrator</option>
                  <option>Executive Management</option>
                  <option>Clinical Researcher</option>
                </select>
              </div>
              <div className="flex flex-col gap-d-xs">
                <label className="font-label-caps text-on-surface-variant uppercase">Professional Email</label>
                <input 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-surface-container-low border border-outline-variant/30 rounded-d-lg px-d-md py-d-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                  placeholder="s.chen@hospital.org" 
                  type="email"
                />
              </div>
              <div className="flex flex-col gap-d-xs md:col-span-2">
                <label className="font-label-caps text-on-surface-variant uppercase">Phone / WhatsApp</label>
                <input 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="bg-surface-container-low border border-outline-variant/30 rounded-d-lg px-d-md py-d-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" 
                  placeholder="+92 300 000 0000" 
                  type="tel"
                />
              </div>
              <div className="flex flex-col gap-d-xs md:col-span-2">
                <label className="font-label-caps text-on-surface-variant uppercase">Specific Clinical Focus or Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="bg-surface-container-low border border-outline-variant/30 rounded-d-lg px-d-md py-d-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none resize-none" 
                  placeholder="Briefly describe your diagnostic volume or specific AI interests (e.g., Chest X-ray, MRI Brain)..." 
                  rows="4"
                ></textarea>
              </div>
              <div className="md:col-span-2 mt-d-md">
                <Button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-d-md flex items-center justify-center gap-d-sm"
                >
                  {loading ? (
                    <span className="animate-spin material-symbols-outlined">sync</span>
                  ) : (
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
                  )}
                  {loading ? 'Processing...' : 'Submit Demo Request'}
                </Button>
                <p className="text-center font-body-sm text-on-surface-variant mt-d-md">By submitting, you agree to our privacy protocols for medical data handling.</p>
              </div>
            </form>
          </div>

          <div className="mt-d-xl rounded-d-xl overflow-hidden border border-outline-variant group relative aspect-video">
            <div className="absolute inset-0 bg-surface-container-high flex items-center justify-center">
              <div className="text-center p-d-xl z-10">
                <span className="material-symbols-outlined text-primary text-xxl mb-d-sm" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                <p className="font-headline-sm text-on-surface">Islamabad HQ</p>
                <p className="font-body-sm text-on-surface-variant">Jinnah Avenue, Blue Area</p>
              </div>
              <div 
                className="absolute inset-0 opacity-40 mix-blend-luminosity grayscale group-hover:grayscale-0 transition-all duration-500 bg-cover bg-center"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA5cNPd0vtxxOSUveBjUUmuTyrn1QhWv-iF3L-v_1iVC85NjqNdtwfxzBeSfcQxPxshllQLvTA1VsnOVSS1FK2AnGGKoRyhnBkGVEqp1q6mE8Zie3yJ0M6IpuQn1MWWublBuVim2RWgoKfWtEHPiQa_Q2eQuAHKPDTZKjVZNW1t9EXkk_jvwgmVCVCGOZTRmsSjkdfRVvAJY2OWaRnWc-U7nNNQVwS_dJf_UThl4KP06PbgXLkcrZPd8q8_w2JBOeS6yneEGIUJ0S4')" }}
              ></div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
