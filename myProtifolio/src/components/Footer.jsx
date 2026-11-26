import { ChevronUp, Shield } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { developer, brand } = portfolioData;

  return (
    <footer className="relative z-10 border-t border-cyan-500/15 bg-[#03050a]/90 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-white">
              {brand.systemName} // {developer.name}
            </p>
            <p className="font-mono text-[10px] text-slate-500">
              © {new Date().getFullYear()} {developer.displayName}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-slate-400">
          <a href={developer.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">
            GitHub
          </a>
          <a href={developer.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">
            LinkedIn
          </a>
          <a href={developer.leetcode} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">
            LeetCode
          </a>
          <a href={`mailto:${developer.email}`} className="hover:text-cyan-300 transition-colors">
            Email
          </a>
        </div>

        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl dragon-glass font-mono text-[11px] text-cyan-300 hover:border-cyan-400/50 transition-colors"
        >
          <span>TOP</span>
          <ChevronUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
