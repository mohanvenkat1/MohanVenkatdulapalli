import { Suspense, lazy, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  FolderGit2,
  FileDown,
  Github,
  Linkedin,
  Code2,
  ArrowDown,
  Activity,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const DragonScene = lazy(() => import('../scenes/DragonScene'));

export function HeroSection({ mousePos, onOpenResume }) {
  const { developer, brand } = portfolioData;
  const [subIndex, setSubIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSubIndex((prev) => (prev + 1) % developer.subtitles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [developer.subtitles.length]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* 3D Dragon Scene Background */}
      <Suspense
        fallback={
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#050814] via-[#03050a] to-[#03050a]" />
        }
      >
        <DragonScene mousePos={mousePos} />
      </Suspense>

      {/* Readability gradient scrim on left side so foreground typography stays crisp */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            'linear-gradient(90deg, rgba(3,5,10,0.9) 0%, rgba(3,5,10,0.68) 48%, rgba(3,5,10,0.22) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-12 gap-10 items-center">
        {/* Foreground Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Identity Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full dragon-glass border border-cyan-400/30">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-[11px] tracking-[0.22em] text-cyan-300 uppercase">
              {brand.systemName} // {developer.name}
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[1.03] text-white">
              {developer.headline.split(' ').slice(0, 2).join(' ')}{' '}
              <span className="dragon-holo-text block sm:inline">
                {developer.headline.split(' ').slice(2).join(' ')}
              </span>
            </h1>

            {/* Animated Subtitle Sequence */}
            <div className="h-8 flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={developer.subtitles[subIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="font-mono text-sm sm:text-base tracking-[0.22em] text-cyan-300 font-semibold"
                >
                  &gt; {developer.subtitles[subIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
            {developer.heroDescription}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3.5 pt-2">
            <a href="#about" className="dragon-btn-primary">
              <Compass className="w-4 h-4" />
              <span>Explore My World</span>
            </a>
            <a href="#projects" className="dragon-btn-secondary">
              <FolderGit2 className="w-4 h-4 text-cyan-400" />
              <span>View Projects</span>
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="dragon-btn-crimson cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
              Direct Nodes:
            </span>
            <a
              href={developer.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl dragon-glass text-xs font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={developer.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl dragon-glass text-xs font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={developer.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl dragon-glass text-xs font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            >
              <Code2 className="w-4 h-4" />
              <span>LeetCode</span>
            </a>
          </div>
        </motion.div>

        {/* Right Side: Futuristic Floating Status Panel */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex lg:justify-end"
        >
          <div className="dragon-glass rounded-2xl p-5 w-full max-w-sm border border-cyan-500/25 relative overflow-hidden">
            <div className="dragon-scanline" />
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-cyan-500/15">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-300">
                  CORE TELEMETRY
                </span>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {brand.status}
              </span>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">SYSTEM STATUS:</span>
                <span className="text-cyan-300 font-semibold">{brand.status}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">DEVELOPER:</span>
                <span className="text-white font-semibold">{developer.shortName.toUpperCase()}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">CORE:</span>
                <span className="text-violet-300 font-semibold">{brand.coreStack}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">ENVIRONMENT:</span>
                <span className="text-rose-300 font-semibold">{brand.environment}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 group"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] text-cyan-300/80 group-hover:text-cyan-300 uppercase">
          Descend Into The Core
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-7 h-7 rounded-full border border-cyan-400/35 flex items-center justify-center text-cyan-400"
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.div>
      </a>
    </section>
  );
}
