import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 1.1]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Background Layer with Parallax */}
      <motion.div 
        style={{ y: y1, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background z-10"></div>
        <div className="grid-bg absolute inset-0 z-0 opacity-30"></div>
        <img 
          className="w-full h-full object-cover reveal-img brightness-50" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIERUJRsY2wvRxtCTt7bifVFALIvQcsBfuW5aO-LGZFnP3FD9j-yse_mJd9HdlCxpaG3cNtFLLjqOg8rXC4JvfC2ArqkmFWv9qM3p_EKH8bN3E-sbCJfGHYdDOBHhtNDYViENNHNzR7G_R0jV7RcK_yQuId8WNDnuSbVqc2CCHvhxxhxkrOo4AbDpAKyzFXwCwhtd9kuOtBkPRrDIclpGTX1KtMo0-zAEj9Z6bEhFfvPA3ejYGhN9F9oh3gJbxZoEEB_qwZIMU_sI" 
          alt="High-tech medical visualization"
        />
        <div className="scanline"></div>
      </motion.div>
      
      {/* HUD Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none border-[1px] border-white/5 m-d-lg">
        <div className="absolute top-0 left-0 w-24 h-[1px] bg-primary/40"></div>
        <div className="absolute top-0 left-0 h-24 w-[1px] bg-primary/40"></div>
        <div className="absolute bottom-0 right-0 w-24 h-[1px] bg-primary/40"></div>
        <div className="absolute bottom-0 right-0 h-24 w-[1px] bg-primary/40"></div>
        
        <div className="absolute top-d-xl right-d-xl text-primary/20 font-mono text-[10px] tracking-[0.5em] vertical-text hidden lg:block">
          SYS_READY // AUTH_VERIFIED // AI_INIT_04
        </div>
      </div>

      <div className="relative z-20 px-d-gutter max-w-d-container-max mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-d-lg items-center">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-8 lg:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-d-sm mb-d-md"
            >
              <div className="w-12 h-[1px] bg-primary"></div>
              <span className="font-mono text-primary text-[12px] tracking-[0.3em] uppercase">Intelligence Paradigm</span>
            </motion.div>

            <h1 className="font-display text-[clamp(2.5rem,8vw,5rem)] leading-[0.95] text-on-surface mb-d-lg font-bold">
              Precision <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient-flow glow-text">
                Redefined.
              </span>
            </h1>

            <p className="font-body text-xl text-on-surface-variant mb-d-xl max-w-xl leading-relaxed">
              Engineering the next frontier of clinical diagnostics. IntelliHealth-AI merges aerospace-grade computational precision with medical imaging excellence.
            </p>

            <div className="flex flex-wrap gap-d-lg items-center">
              <Button as={Link} to="/product" variant="large" className="group relative overflow-hidden px-d-xxl!">
                <span className="relative z-10">Initialize System</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </Button>
              <Link to="/contact" className="flex items-center gap-d-sm text-primary font-mono text-sm tracking-widest hover:gap-d-md transition-all group">
                VIEW SPECIFICATIONS
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-d-xl left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-d-sm"
      >
        <span className="font-mono text-[10px] text-white/40 tracking-[0.4em] uppercase">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/60 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
