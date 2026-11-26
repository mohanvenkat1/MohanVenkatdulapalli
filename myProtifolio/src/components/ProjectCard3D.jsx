import { useState } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ChevronDown, ChevronUp, Cpu } from 'lucide-react';
import { useReducedMotion } from '../hooks/useSystemCapabilities';

export function ProjectCard3D({ project, isSelected, onSelect }) {
  const reducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);

  const smoothRotX = useSpring(rotX, { stiffness: 150, damping: 22 });
  const smoothRotY = useSpring(rotY, { stiffness: 150, damping: 22 });

  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(0, 245, 255, 0.14), rgba(124, 58, 237, 0.06), transparent 75%)`;

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    rotX.set(-((y - rect.height / 2) / (rect.height / 2)) * 6);
    rotY.set(((x - rect.width / 2) / (rect.width / 2)) * 6);
  };

  const handleMouseLeave = () => {
    rotX.set(0);
    rotY.set(0);
    mouseX.set(-400);
    mouseY.set(-400);
  };

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect && onSelect(project)}
      style={
        reducedMotion
          ? {}
          : {
              rotateX: smoothRotX,
              rotateY: smoothRotY,
              transformStyle: 'preserve-3d',
            }
      }
      className={`dragon-glass rounded-2xl p-6 flex flex-col h-full relative overflow-hidden transition-all duration-300 cursor-pointer ${
        isSelected
          ? 'border-cyan-400/60 shadow-xl shadow-cyan-500/10'
          : 'border-cyan-500/15 hover:border-cyan-400/40'
      }`}
    >
      {/* Mouse-Responsive Holographic Spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: spotlight }}
      />

      {/* Top Accent */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
        <span
          className="font-mono text-[10px] tracking-[0.2em] px-2.5 py-1 rounded-md"
          style={{
            background: `${project.accent}18`,
            border: `1px solid ${project.accent}40`,
            color: project.accent,
          }}
        >
          {project.category}
        </span>
        <span className="font-mono text-[10px] text-slate-500">{project.code}</span>
      </div>

      {/* Holographic Visual Header */}
      <div className="relative z-10 h-32 mb-5 rounded-xl bg-[#050814]/90 border border-white/10 flex items-center justify-center overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 280 120" fill="none">
          <path d="M10 60 H70 V25 H130 V60 H190 V90 H270" stroke={project.accent} strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="70" cy="60" r="3" fill={project.accent} />
          <circle cx="190" cy="60" r="3" fill="#e11d48" />
        </svg>
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center relative z-10"
          style={{
            background: `${project.accent}15`,
            border: `1px solid ${project.accent}45`,
            color: project.accent,
          }}
        >
          <Cpu className="w-6 h-6" />
        </div>
      </div>

      {/* Title & Description */}
      <div className="relative z-10 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
        <p className="font-mono text-xs mb-3" style={{ color: project.accent }}>
          {project.subtitle}
        </p>
        <p className="text-sm text-slate-300 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Expandable Details */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-4"
            >
              <div className="p-3 rounded-xl bg-[#03050a]/80 border border-cyan-500/20 text-xs text-slate-300 leading-relaxed">
                {project.details}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-cyan-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 hover:text-cyan-300 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setExpanded((prev) => !prev);
            }}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400 hover:text-white cursor-pointer"
            aria-expanded={expanded}
          >
            <span>{expanded ? 'Less' : 'Details'}</span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
