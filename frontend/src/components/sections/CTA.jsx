import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

const CTA = () => {
  return (
    <section className="py-d-xxl px-d-gutter bg-background relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] -translate-y-1/2 -translate-x-1/2 rounded-full"></div>
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[150px] -translate-y-1/2 translate-x-1/2 rounded-full"></div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-d-container-max mx-auto relative group"
      >
        <div className="glass-panel p-d-xxl rounded-d-xl tech-border text-center overflow-hidden border-primary/20">
          {/* Animated background lines */}
          <div className="absolute inset-0 grid-bg opacity-20 group-hover:opacity-30 transition-opacity"></div>
          
          <div className="relative z-10">
            <motion.div 
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="font-mono text-primary text-xs tracking-[0.4em] uppercase mb-d-lg"
            >
              System Initialization Sequence
            </motion.div>

            <h2 className="font-display text-[clamp(2rem,6vw,4rem)] leading-[1.1] font-bold mb-d-lg text-on-surface">
              Join the <span className="text-primary glow-text">Diagnostic</span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Revolution.</span>
            </h2>

            <p className="font-body text-xl text-on-surface-variant mb-d-xl max-w-2xl mx-auto leading-relaxed">
              We are onboarding visionary medical institutions to pioneer the next generation of Pakistani clinical intelligence.
            </p>

            <div className="flex flex-col sm:flex-row gap-d-lg justify-center items-center">
              <Button as={Link} to="/contact" variant="large" className="px-d-xxl! shadow-[0_0_30px_rgba(68,222,227,0.3)]">
                Apply for Clinical Access
              </Button>
              <Link to="/product" className="font-mono text-xs text-white/40 tracking-[0.2em] hover:text-primary transition-colors flex items-center gap-d-md">
                <span className="w-8 h-[1px] bg-current"></span>
                VIEW_DOCUMENTATION
              </Link>
            </div>
          </div>

          {/* Decorative Corner Numbers */}
          <div className="absolute top-d-lg left-d-lg font-mono text-[10px] text-white/10 select-none">
            00_INIT<br />01_SECURE<br />02_LOAD
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
