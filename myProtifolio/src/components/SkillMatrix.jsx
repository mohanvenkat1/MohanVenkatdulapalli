import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Database, Brain, Wrench, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const CATEGORY_META = {
  all: { label: 'ALL SYSTEMS', icon: Layers },
  programming: { label: 'PROGRAMMING', icon: Code2 },
  web: { label: 'WEB DEVELOPMENT', icon: Globe },
  database: { label: 'DATABASE', icon: Database },
  ai: { label: 'AI & ML', icon: Brain },
  tools: { label: 'TOOLS', icon: Wrench },
};

export function SkillMatrix() {
  const [filter, setFilter] = useState('all');

  const entries = Object.entries(portfolioData.skills).filter(
    ([key]) => filter === 'all' || key === filter
  );

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 space-y-3">
          <div className="dragon-section-tag">THE TECHNOLOGY MATRIX</div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Core Capabilities
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Languages, frameworks, databases, and AI/ML tools powering my engineering work.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {Object.entries(CATEGORY_META).map(([key, meta]) => {
            const Icon = meta.icon;
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs tracking-wider transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/50 shadow-lg shadow-cyan-500/10'
                    : 'dragon-glass text-slate-400 hover:text-white border border-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>

        {/* Matrix Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {entries.map(([key, group], idx) => {
            const Icon = CATEGORY_META[key]?.icon || Code2;
            return (
              <motion.div
                key={key}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="dragon-glass dragon-glass-hover rounded-2xl p-6 relative overflow-hidden"
              >
                {/* Connector Accent Bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: `linear-gradient(90deg, transparent, ${group.accent}, transparent)` }}
                />

                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{
                        background: `${group.accent}18`,
                        border: `1px solid ${group.accent}45`,
                        color: group.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-mono text-xs font-bold tracking-[0.18em] text-white">
                        {group.label}
                      </h3>
                      <span className="font-mono text-[10px] text-slate-500">
                        {group.items.length} NODES ACTIVE
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {group.items.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ x: 4 }}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#050814]/80 border border-white/5 hover:border-cyan-400/30 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: group.accent, boxShadow: `0 0 8px ${group.accent}` }}
                        />
                        <span className="text-sm font-semibold text-slate-100">{skill.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-slate-400">{skill.tag}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
