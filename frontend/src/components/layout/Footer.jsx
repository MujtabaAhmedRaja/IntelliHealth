import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-outline-variant/30 py-d-xxl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      
      <div className="max-w-d-container-max mx-auto px-d-gutter grid grid-cols-1 md:grid-cols-12 gap-d-xxl relative z-10">
        <div className="md:col-span-4">
          <Link to="/" className="font-display text-2xl font-bold text-primary mb-d-lg glow-text flex items-center gap-d-md group">
            <div className="w-8 h-8 border-2 border-primary rounded-sm rotate-45 flex items-center justify-center group-hover:bg-primary/10 transition-all">
              <div className="w-4 h-4 bg-primary rotate-[-45deg]"></div>
            </div>
            IntelliHealth-AI
          </Link>
          <p className="font-body text-on-surface-variant max-w-sm mb-d-lg leading-relaxed">
            Engineering the next frontier of clinical diagnostics. 
            Providing high-fidelity AI infrastructure for the future of Pakistani healthcare.
          </p>
          <div className="flex gap-d-lg">
            {['share', 'public', 'mail'].map((icon) => (
              <motion.div 
                key={icon}
                whileHover={{ y: -5, color: '#44dee3' }}
                className="w-10 h-10 border border-outline-variant flex items-center justify-center cursor-pointer text-on-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">{icon}</span>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="md:col-span-2">
          <h4 className="font-mono text-[10px] text-white/30 tracking-[0.4em] uppercase mb-d-xl">Systems</h4>
          <ul className="space-y-d-md font-body text-sm text-on-surface-variant">
            <li>
              <Link to="/product" className="hover:text-primary transition-colors flex items-center gap-2">
                <span className="w-1 h-1 bg-primary/40 rounded-full"></span> Chest X-Ray V2
              </Link>
            </li>
            <li className="flex items-center gap-2 opacity-50 cursor-not-allowed">
              <span className="w-1 h-1 bg-white/20 rounded-full"></span> PACS Interface
            </li>
            <li className="flex items-center gap-2 opacity-50 cursor-not-allowed">
              <span className="w-1 h-1 bg-white/20 rounded-full"></span> Research API
            </li>
          </ul>
        </div>
        
        <div className="md:col-span-2">
          <h4 className="font-mono text-[10px] text-white/30 tracking-[0.4em] uppercase mb-d-xl">Org</h4>
          <ul className="space-y-d-md font-body text-sm text-on-surface-variant">
            <li><Link to="/about" className="hover:text-primary transition-colors">About Mission</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Connect</Link></li>
            <li className="opacity-50 cursor-not-allowed">Clinical Papers</li>
            <li className="opacity-50 cursor-not-allowed">Privacy Protocol</li>
          </ul>
        </div>
        
        <div className="md:col-span-4 bg-surface/30 p-d-xl border border-outline-variant tech-border">
          <h4 className="font-mono text-[10px] text-primary tracking-[0.4em] uppercase mb-d-lg">System Status</h4>
          <div className="flex items-center gap-d-md mb-d-md">
            <div className="w-2 h-2 bg-secondary rounded-full animate-pulse shadow-[0_0_10px_#47dfa4]"></div>
            <span className="font-mono text-[10px] text-secondary tracking-widest uppercase">Nodes_Operational</span>
          </div>
          <div className="font-mono text-[9px] text-white/20 space-y-1">
            <p>LOC: ISLAMABAD_HQ_PK</p>
            <p>AUTO_SYNC: ENABLED</p>
            <p>© 2024 INTELLIHEALTH_AI_SYSTEMS</p>
          </div>
        </div>
      </div>
      
      {/* HUD Bottom Line */}
      <div className="max-w-d-container-max mx-auto px-d-gutter mt-d-xxl pt-d-lg border-t border-white/5 flex justify-between items-center font-mono text-[8px] text-white/10 uppercase tracking-[0.5em]">
        <span>Precision_Diagnostics_Infrastructure</span>
        <span>v.4.0.92_Alpha</span>
      </div>
    </footer>
  );
};

export default Footer;
