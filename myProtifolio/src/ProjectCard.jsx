import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { Github, ExternalLink, Code2 } from 'lucide-react';

export const ProjectCard = ({ title, description, tags, github, live, featured = false }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 25 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX);
    y.set(mouseY);
    const rotX = -((mouseY - rect.height / 2) / (rect.height / 2)) * 7;
    const rotY = ((mouseX - rect.width / 2) / (rect.width / 2)) * 7;
    rotateX.set(rotX);
    rotateY.set(rotY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    x.set(-500);
    y.set(-500);
  };

  const glowBg = useMotionTemplate`radial-gradient(circle 250px at ${x}px ${y}px, rgba(0, 245, 255, 0.12), rgba(124, 58, 237, 0.06), transparent 70%)`;

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  return (
    <div className="perspective-1000 w-full h-full">
      <motion.div
        ref={cardRef}
        variants={cardVariants}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: rotateXSpring,
          rotateY: rotateYSpring,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.03, z: 20 }}
        className="relative flex flex-col h-full rounded-2xl overflow-hidden group cursor-pointer"
      >
        {/* Glass base */}
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: 'rgba(8, 11, 20, 0.7)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(0, 245, 255, 0.12)',
            transition: 'border-color 0.3s ease',
          }}
        />

        {/* Hover border glow */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ boxShadow: '0 0 30px rgba(0, 245, 255, 0.08), inset 0 0 30px rgba(0, 245, 255, 0.03)', border: '1px solid rgba(0, 245, 255, 0.3)' }} />

        {/* Mouse-reactive radial glow */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl overflow-hidden"
          style={{ background: glowBg }}
        />

        {/* Scan line on hover */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.div
            className="absolute left-0 right-0 h-px"
            style={{ background: 'linear-gradient(to right, transparent, rgba(0,245,255,0.5), transparent)' }}
            animate={isHovered ? { top: ['0%', '100%'] } : { top: '0%' }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 0.5 }}
          />
        </div>

        {/* Featured indicator */}
        {featured && (
          <div className="absolute top-4 right-4 z-20">
            <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.3)', color: '#00f5ff' }}>
              Featured
            </span>
          </div>
        )}

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full p-6" style={{ transformStyle: 'preserve-3d' }}>

          {/* Top: Icon + header area */}
          <div style={{ transform: 'translateZ(20px)' }}>
            {/* Visual header */}
            <div className="relative w-full h-40 mb-5 rounded-xl overflow-hidden flex items-center justify-center"
              style={{ background: 'rgba(0,245,255,0.03)', border: '1px solid rgba(0,245,255,0.08)' }}>
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.05) 0%, rgba(124,58,237,0.08) 50%, rgba(168,85,247,0.05) 100%)' }} />
              {/* Circuit decoration */}
              <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 80 H80 V30 H120 V80 H180 V50 H220 V80 H280" stroke="#00f5ff" strokeWidth="0.8" strokeDasharray="4 4" />
                <path d="M20 110 H60 V130 H140 V110 H200 V140 H260 V110" stroke="#7c3aed" strokeWidth="0.8" strokeDasharray="4 4" />
                <circle cx="80" cy="80" r="3" fill="#00f5ff" fillOpacity="0.6" />
                <circle cx="120" cy="30" r="2" fill="#00f5ff" fillOpacity="0.4" />
                <circle cx="180" cy="80" r="3" fill="#7c3aed" fillOpacity="0.6" />
                <circle cx="220" cy="50" r="2" fill="#a855f7" fillOpacity="0.4" />
                <circle cx="60" cy="110" r="3" fill="#7c3aed" fillOpacity="0.6" />
                <circle cx="200" cy="110" r="2" fill="#00f5ff" fillOpacity="0.4" />
              </svg>
              <div className="relative z-10 flex items-center justify-center">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110"
                  style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.2)' }}>
                  <Code2 className="w-7 h-7" style={{ color: '#00f5ff' }} />
                </div>
              </div>
              {/* Corner decorations */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l" style={{ borderColor: 'rgba(0,245,255,0.4)' }} />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r" style={{ borderColor: 'rgba(0,245,255,0.4)' }} />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l" style={{ borderColor: 'rgba(124,58,237,0.4)' }} />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r" style={{ borderColor: 'rgba(124,58,237,0.4)' }} />
            </div>
          </div>

          {/* Title */}
          <h3 style={{ transform: 'translateZ(30px)' }}
            className="text-lg font-bold mb-3 tracking-tight transition-all duration-300"
            style2={{ transformStyle: 'preserve-3d' }}>
            <span className="group-hover:text-transparent group-hover:bg-clip-text"
              style={{ color: '#f1f5f9' }}>
              <span
                className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text"
                style={{ WebkitTextFillColor: isHovered ? 'transparent' : '#f1f5f9', transition: 'all 0.3s' }}>
                {title}
              </span>
            </span>
          </h3>

          {/* Description */}
          <p style={{ transform: 'translateZ(15px)' }}
            className="text-sm leading-relaxed flex-grow mb-5"
            style2={{ color: '#94a3b8' }}>
            <span style={{ color: '#94a3b8' }}>{description}</span>
          </p>

          {/* Tags */}
          <div style={{ transform: 'translateZ(20px)' }} className="flex flex-wrap gap-2 mb-5">
            {tags.map((tag) => (
              <span key={tag}
                className="text-xs px-2.5 py-1 rounded-md font-mono transition-all duration-300 group-hover:border-cyan-500/30"
                style={{ background: 'rgba(0,245,255,0.05)', border: '1px solid rgba(0,245,255,0.12)', color: '#7dd3fc', letterSpacing: '0.03em' }}>
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div style={{ transform: 'translateZ(25px)' }} className="flex items-center gap-4 mt-auto pt-4"
            style2={{ borderTop: '1px solid rgba(0,245,255,0.08)' }}>
            <div style={{ borderTop: '1px solid rgba(0,245,255,0.08)', paddingTop: '12px', width: '100%', display: 'flex', gap: '16px' }}>
              {github && github !== '#' && (
                <a href={github} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm font-medium transition-all duration-300 hover:text-cyan-300"
                  style={{ color: '#94a3b8' }}
                  onClick={(e) => e.stopPropagation()}>
                  <Github className="w-4 h-4" />
                  <span>Source</span>
                </a>
              )}
              {live && live !== '#' && (
                <a href={live} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm font-semibold transition-all duration-300"
                  style={{ color: '#00f5ff' }}
                  onClick={(e) => e.stopPropagation()}>
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
              {(!live || live === '#') && (!github || github === '#') && (
                <span className="text-xs font-mono" style={{ color: '#475569' }}>Private Repository</span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
