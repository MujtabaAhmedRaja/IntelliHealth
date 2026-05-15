import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../common/Button';
import { apiClient } from '../../api/client';

const Navbar = () => {
  const location = useLocation();
  const [status, setStatus] = useState({ net_status: 'SYNCING', node_id: '...' });

  useEffect(() => {
    const fetchStatus = async () => {
      const data = await apiClient.getSystemStatus();
      if (data) setStatus(data);
    };
    fetchStatus();
    const interval = setInterval(fetchStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: 'SYSTEM', path: '/product' },
    { name: 'MISSION', path: '/about' },
    { name: 'CONNECT', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
      <div className="max-w-d-container-max mx-auto px-d-gutter h-20 flex justify-between items-center relative">
        
        {/* Decorative HUD line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

        <Link to="/" className="flex items-center gap-d-md group">
          <div className="w-8 h-8 border border-primary/40 rounded-sm rotate-45 flex items-center justify-center group-hover:border-primary transition-all">
            <div className="w-4 h-4 bg-primary/20 rotate-[-45deg] group-hover:bg-primary/40 transition-all"></div>
          </div>
          <span className="font-display text-xl font-bold text-on-surface tracking-tighter group-hover:text-primary transition-colors">
            IntelliHealth-AI
          </span>
        </Link>
        
        <div className="hidden md:flex gap-d-xl items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="relative group"
            >
              <span className={`font-mono text-[11px] tracking-[0.3em] transition-colors duration-300 ${
                location.pathname === link.path
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}>
                {link.name}
              </span>
              {location.pathname === link.path && (
                <motion.div 
                  layoutId="nav-glow"
                  className="absolute -bottom-[26px] left-0 w-full h-[2px] bg-primary shadow-[0_0_15px_#44dee3]"
                />
              )}
              <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300"></div>
            </Link>
          ))}
          
          <div className="w-px h-6 bg-outline-variant/30 mx-d-md"></div>
          
          <Button variant="primary" className="font-mono text-[10px] tracking-widest px-d-xl py-2 rounded-none border border-primary/20 hover:border-primary group">
            <span className="flex items-center gap-d-sm">
              <span className="w-1 h-1 bg-current rounded-full animate-pulse"></span>
              INITIALIZE_DEMO
            </span>
          </Button>
        </div>

        {/* HUD Elements */}
        <div className="absolute top-0 right-d-gutter font-mono text-[7px] text-white/10 hidden lg:block text-right">
          NET_STATUS: {status.net_status}<br />
          NODE: {status.node_id}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
