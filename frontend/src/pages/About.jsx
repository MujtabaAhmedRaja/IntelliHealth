import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const team = [
    { name: 'Dr. Arshad Khan', role: 'Chief Medical Officer', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0TQ4qKkN5XGPGtpdCJzQIpWA9A2g9p2xnZC6gv9sEOjQPatYnkYDe7y44rrKnz85dPMwz635aI0MGnK_IvH5AJuwDm5K7QkOWzMsbqy847oY5FK-i9fvMquT_PXMVsA2XgVRPOjzEdzsAjAd6iE3Tb1K4cStP0kyr17zqFzPymrtwfkfXUXnt47jMu3m-URjl_y_zZy3QC8Lo5GGLBE1hrMPfcBf41h3HBePvLKiFaR_3-565YhvG6wXZuLKobGfBfvrQOMp8et0' },
    { name: 'Zainab Malik', role: 'Head of AI Research', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5XvAsXrgwt2xrr7v1ihcPTddSvAOzOF5Woq2_5NcNcbxUABYPGwVci5X9IDoU49gqSchCyZiKNjmVodFq00Az0IY5oYkjcoa33vcxgCeQvPBHqBI18q1dOJONsewrdr6T_Bls6wj9IkP4n74rg9FDLhKeDvpV1Le7vvVGRearKONOTWWLtRJ1i0Tl8RLJWKD1QJfiHnzRqKlKWZxIlvVS-mYcbaYW0YfPh83lt1l_ig_-7-faXYC4jL1fg2PkN_W5KB5Z-lJ9aq8' },
    { name: 'Omar Farooq', role: 'CEO & Co-Founder', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdx3jfTpxE8ERJ5f6BilFG6BGOGWNxNyl9s40eoYgz1syjmtU5GO6WXFZg2FD6pqJVBDeu8HVImR3AEbkr_7pChWz0awKaAchuekxMRsnWxynAVzjTkCupYyzt4q4nyxqtDwVnk50iL5yJrCJ76vRCdhxkD1vIC5wq1sowIWnWiurpzuicodGueQyuXohwHzAR7BTfvizQlks3MeIjzWQhXceciB9Qc-ZSh352-jqo3UpXAqYGDSJHzagXvmoRb2qU_gwehP6JYCI' },
    { name: 'Sana Ahmed', role: 'Lead Software Architect', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBd-D8dyVu0hoBrAaFb2IveRN6gm2N1hCz8jmPqdjkO1ZTnilamuLC-uJC6eKG2cfmffRSIIJcNVFIYwaFf-qAenw-3wl4i-8qk4E6LXEAneffAULEagp5PQwd8XOEu49l096dI-hatlEgfeI6nzZX2ODtGFVHIPTUfKBiqDTySTShh_zQxCyWKVvsNB9KglIOayvsKAZdsqnJzl2-CwyQwmq25yL3ShDtJTxmn8Ss1AmYALNBxlL00wuoWzvozQ4AAf6X4PmEFUA' },
  ];

  return (
    <div className="bg-background text-on-background">
      {/* Mission Hero */}
      <section className="relative py-d-xxl px-d-gutter bg-surface-container-lowest overflow-hidden">
        <div className="scan-line-overlay absolute inset-0 pointer-events-none opacity-20"></div>
        <div className="max-w-d-container-max mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-d-lg items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-7"
          >
            <span className="font-label-caps text-label-caps text-primary tracking-widest block mb-d-md">OUR MISSION</span>
            <h1 className="font-display-lg text-display-lg mb-d-lg text-on-surface">
              Bridging Pakistan's <span className="text-primary">Diagnostic Gap</span> through Clinical Intelligence.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-d-xl max-w-2xl">
              IntelliHealth-AI is dedicated to decentralizing high-fidelity radiology expertise. We empower clinical workflows across Pakistan with AI-driven precision, ensuring every patient receives world-class diagnostic insights regardless of their geography.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="md:col-span-5 relative"
          >
            <div className="aspect-square rounded-d-xl bg-surface-container-high border border-outline-variant p-d-md relative overflow-hidden">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7lLITkv_j1MHhsS-KZdFbUnpKLqDuunAR3_a15MdQEwWqjLB-HaR7pRoC2zBlyBKEBQTFnT74wTGOMsBMaf0rbLo6rYcS7O1bFOLl7zCobMHM9KOllRUdQXKHYCSpU_N3WnMw7giLCa3JS99PoPSDQL_ccPK92uYSiZgpzk_nCwIbY-jZXkMrw3KxiUBN-BwdeSNFAF3eKL5k1Jnrf7WrhkmmcCpEhzm7_kkqdk6qfeenFxFMyf7Jc_FkLhqnb9oUOFPlc4J3Arw" 
                alt="Medical Diagnostic Visualization" 
                className="w-full h-full object-cover rounded shadow-2xl opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-40"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problems Bento */}
      <section className="py-d-xxl px-d-gutter max-w-d-container-max mx-auto">
        <div className="mb-d-xl">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-d-sm">The Crisis of Diagnostics</h2>
          <p className="text-on-surface-variant max-w-xl">Pakistan faces an acute shortage of specialized radiologists, leading to critical delays in patient care.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-d-lg">
          {[
            { icon: 'groups', title: 'Radiologist Shortage', desc: 'There is only one qualified radiologist for every 100,000 citizens in rural Pakistan, creating massive backlogs in life-saving screenings.' },
            { icon: 'distance', title: 'Geographic Barriers', desc: 'Patients often travel hundreds of miles to urban centers just for basic diagnostic reports, increasing mortality risks during wait times.' },
            { icon: 'database', title: 'Infrastructure Lag', desc: 'Legacy healthcare systems lack the computational infrastructure required to handle modern high-resolution medical imaging at scale.' },
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-surface-container-low border border-outline-variant p-d-lg rounded-d-xl glow-hover transition-all"
            >
              <span className="material-symbols-outlined text-primary mb-d-md text-4xl">{item.icon}</span>
              <h3 className="font-headline-sm text-headline-sm mb-d-sm text-on-surface">{item.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-d-xxl px-d-gutter bg-surface-container-lowest">
        <div className="max-w-d-container-max mx-auto">
          <div className="text-center mb-d-xxl">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-d-sm">The Minds Behind the Tech</h2>
            <p className="text-on-surface-variant">A multidisciplinary team of engineers, doctors, and visionaries.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-d-lg">
            {team.map((member, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-surface-container-low border border-outline-variant p-d-md rounded-d-xl text-center group transition-all"
              >
                <div className="aspect-square rounded-d-lg mb-d-md overflow-hidden bg-surface-variant border border-outline-variant/30">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
                </div>
                <h5 className="font-headline-sm text-on-surface">{member.name}</h5>
                <p className="font-label-caps text-label-caps text-primary mb-d-md">{member.role}</p>
                <a className="text-on-surface-variant hover:text-primary" href="#"><span className="material-symbols-outlined">link</span></a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pakistan-First Note */}
      <section className="py-d-xxl px-d-gutter max-w-d-container-max mx-auto mb-d-xxl">
        <div className="bg-primary/5 border-l-4 border-primary p-d-xl rounded-r-d-xl">
          <div className="flex items-start gap-d-lg">
            <span className="material-symbols-outlined text-primary text-4xl mt-1">verified</span>
            <div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-d-sm">Pakistan-First Clinical Framework</h3>
              <p className="font-body-md text-on-surface-variant mb-d-md max-w-3xl">
                Our diagnostic engines are developed and hosted locally in Pakistan, adhering strictly to **PMDC (Pakistan Medical & Dental Council)** guidelines and local patient data privacy laws. We don't just "adapt" Western models; we build for the unique pathologies and clinical workflows found in Pakistani tertiary care hospitals.
              </p>
              <div className="flex flex-wrap gap-d-md">
                <span className="bg-surface-container-high text-on-surface-variant px-d-md py-1 rounded-d-full text-label-caps border border-outline-variant">PMDC COMPLIANT</span>
                <span className="bg-surface-container-high text-on-surface-variant px-d-md py-1 rounded-d-full text-label-caps border border-outline-variant">LOCAL DATA HOSTING</span>
                <span className="bg-surface-container-high text-on-surface-variant px-d-md py-1 rounded-d-full text-label-caps border border-outline-variant">ISO 13485 CERTIFIED</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
