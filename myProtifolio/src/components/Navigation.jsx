import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  User,
  Cpu,
  Briefcase,
  FolderGit2,
  Trophy,
  Mail,
  Menu,
  X,
  Github,
  Linkedin,
  Shield,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', icon: Home },
  { id: 'about', label: 'ABOUT', icon: User },
  { id: 'skills', label: 'SKILLS', icon: Cpu },
  { id: 'experience', label: 'EXPERIENCE', icon: Briefcase },
  { id: 'projects', label: 'PROJECTS', icon: FolderGit2 },
  { id: 'achievements', label: 'ACHIEVEMENTS', icon: Trophy },
  { id: 'contact', label: 'CONTACT', icon: Mail },
];

export function Navigation({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4">
      <div className="max-w-7xl mx-auto dragon-glass rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between border border-cyan-500/20">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
        >
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-rose-500/20 border border-cyan-400/40 group-hover:border-cyan-300 transition-colors">
            <Shield className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="leading-tight">
            <span className="block font-mono text-xs font-bold tracking-[0.22em] text-white">
              DRAGON CORE
            </span>
            <span className="hidden sm:block font-mono text-[10px] tracking-[0.18em] text-cyan-400/80">
              MOHAN VENKAT
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3 py-2 rounded-lg font-mono text-[11px] tracking-[0.14em] flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? 'text-cyan-300'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-lg bg-cyan-500/10 border border-cyan-400/35 -z-10"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Social & Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <a
            href={portfolioData.developer.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hidden sm:flex w-9 h-9 rounded-xl items-center justify-center bg-white/5 border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={portfolioData.developer.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="hidden sm:flex w-9 h-9 rounded-xl items-center justify-center bg-white/5 border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="lg:hidden max-w-7xl mx-auto mt-2 dragon-glass rounded-2xl p-3 space-y-1 border border-cyan-500/25"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-xs tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
