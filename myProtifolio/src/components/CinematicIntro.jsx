import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SkipForward } from 'lucide-react';
import { useReducedMotion } from '../hooks/useSystemCapabilities';

/**
 * 7-Frame Cinematic Intro Sequence:
 * 1: Dark screen & faint blue energy line
 * 2: Energy line expands & circular interface forms
 * 3: Dragon silhouette emerges & eyes glow
 * 4: Digital scan sweeps across scene
 * 5: DRAGON CORE // INITIALIZING DEVELOPER SYSTEM...
 * 6: MOHAN VENKAT DULAPALLI
 * 7: Smooth transition into Hero
 */
export function CinematicIntro({ onComplete }) {
  const reducedMotion = useReducedMotion();
  const [frame, setFrame] = useState(1);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const timers = [
      setTimeout(() => setFrame(2), 550),
      setTimeout(() => setFrame(3), 1150),
      setTimeout(() => setFrame(4), 1850),
      setTimeout(() => setFrame(5), 2450),
      setTimeout(() => setFrame(6), 3250),
      setTimeout(() => onComplete(), 4150),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete, reducedMotion]);

  return (
    <motion.div
      key="dragon-intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(14px)' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#03050a] px-6 overflow-hidden"
      role="dialog"
      aria-label="Dragon Core Intro Sequence"
    >
      {/* Subtle Ambient Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'radial-gradient(#00f5ff 1px, transparent 1px), radial-gradient(#7c3aed 1px, transparent 1px)',
          backgroundSize: '60px 60px, 90px 90px',
          backgroundPosition: '0 0, 30px 30px',
        }}
      />

      {/* Skip Button */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-6 right-6 z-30 flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs tracking-widest uppercase text-cyan-300 border border-cyan-500/30 bg-[#050814]/80 hover:border-cyan-400 hover:bg-cyan-500/10 transition-all cursor-pointer"
        aria-label="Skip intro animation"
      >
        <span>Skip Intro</span>
        <SkipForward className="w-3.5 h-3.5" />
      </button>

      {/* Frame 1 & 2: Expanding Blue Energy Line */}
      <motion.div
        className="absolute h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        initial={{ width: '0%', opacity: 0 }}
        animate={{
          width: frame >= 2 ? '85%' : '25%',
          opacity: frame >= 1 && frame < 6 ? 0.75 : 0.15,
        }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      />

      {/* Frame 2 & 3: Circular Interface + Dragon Silhouette + Glowing Eyes */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full border border-cyan-400/25"
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: frame >= 2 ? 1 : 0.2, opacity: frame >= 2 ? 1 : 0, rotate: 360 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <motion.div
          className="absolute inset-5 rounded-full border border-dashed border-violet-500/35"
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: frame >= 2 ? 1 : 0.3, opacity: frame >= 2 ? 1 : 0, rotate: -360 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />

        {/* Dragon Stylized Silhouette SVG */}
        <motion.svg
          viewBox="0 0 200 200"
          className="w-40 h-40 relative z-10"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: frame >= 3 ? 1 : 0, scale: frame >= 3 ? 1 : 0.85 }}
          transition={{ duration: 0.7 }}
        >
          <path
            d="M100 30 L76 62 L40 44 L58 88 L30 116 L76 118 L100 165 L124 118 L170 116 L142 88 L160 44 L124 62 Z"
            fill="#09132c"
            stroke="#00f5ff"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {/* Glowing Dragon Eyes */}
          <motion.polygon
            points="78,86 92,92 80,96"
            fill="#e11d48"
            initial={{ opacity: 0 }}
            animate={{ opacity: frame >= 3 ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
          <motion.polygon
            points="122,86 108,92 120,96"
            fill="#e11d48"
            initial={{ opacity: 0 }}
            animate={{ opacity: frame >= 3 ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </motion.svg>

        {/* Frame 4: Digital Scan Sweep */}
        {frame >= 4 && (
          <motion.div
            className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-20"
            initial={{ top: '5%', opacity: 0 }}
            animate={{ top: '95%', opacity: [0, 1, 0] }}
            transition={{ duration: 0.85, ease: 'easeInOut' }}
          />
        )}
      </div>

      {/* Frame 5 & 6: System Title & Developer Name */}
      <div className="mt-8 h-28 flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          {frame === 5 && (
            <motion.div
              key="f5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-2"
            >
              <p className="font-mono text-xs sm:text-sm tracking-[0.35em] text-cyan-400">
                DRAGON CORE
              </p>
              <p className="font-mono text-xs text-slate-400 tracking-[0.22em]">
                INITIALIZING DEVELOPER SYSTEM...
              </p>
            </motion.div>
          )}
          {frame >= 6 && (
            <motion.div
              key="f6"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="space-y-2"
            >
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight dragon-holo-text">
                MOHAN VENKAT DULAPALLI
              </h1>
              <p className="font-mono text-[11px] tracking-[0.35em] text-rose-400 uppercase">
                ACCESS GRANTED // ENTERING CORE
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
