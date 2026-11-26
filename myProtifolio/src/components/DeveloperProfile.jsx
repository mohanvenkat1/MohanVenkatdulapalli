import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, GraduationCap, Sparkles, Target, Compass, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';

const TAB_ICONS = {
  profile: User,
  education: GraduationCap,
  interests: Sparkles,
  focus: Compass,
  goals: Target,
};

export function DeveloperProfile() {
  const [activeTab, setActiveTab] = useState('profile');
  const currentTab = portfolioData.profileTabs.find((t) => t.id === activeTab) || portfolioData.profileTabs[0];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 space-y-3">
          <div className="dragon-section-tag">IDENTITY // DEVELOPER PROFILE</div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            System Identity
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Core profile, academic foundation, and engineering focus of {portfolioData.developer.displayName}.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Holographic Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-4 dragon-glass rounded-2xl p-6 relative overflow-hidden border border-cyan-500/25"
          >
            <div className="dragon-scanline" />
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-cyan-400/40 shadow-lg shadow-cyan-500/10">
                <img
                  src={profileImg}
                  alt={portfolioData.developer.displayName}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  {portfolioData.developer.displayName}
                </h3>
                <p className="font-mono text-xs text-cyan-400 tracking-wider mt-1">
                  B.TECH CSE // CLASS OF 2027
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{portfolioData.developer.location}</span>
              </div>

              <div className="w-full pt-4 border-t border-cyan-500/15 grid grid-cols-2 gap-3 text-left font-mono">
                <div className="p-2.5 rounded-xl bg-cyan-500/5 border border-cyan-500/15">
                  <span className="block text-[10px] text-slate-500">B.TECH CGPA</span>
                  <span className="text-sm font-bold text-cyan-300">8.910 / 10</span>
                </div>
                <div className="p-2.5 rounded-xl bg-violet-500/5 border border-violet-500/15">
                  <span className="block text-[10px] text-slate-500">INTERMEDIATE</span>
                  <span className="text-sm font-bold text-violet-300">95.8%</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Terminal Profile Tabs + Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="dragon-glass rounded-2xl p-6 border border-cyan-500/20">
              {/* Tab Bar */}
              <div className="flex flex-wrap gap-2 pb-5 border-b border-cyan-500/15" role="tablist" aria-label="Developer Profile Sections">
                {portfolioData.profileTabs.map((tab) => {
                  const Icon = TAB_ICONS[tab.id] || User;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs tracking-wider transition-all cursor-pointer ${
                        active
                          ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/50'
                          : 'bg-white/[0.03] text-slate-400 border border-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="pt-5 space-y-4"
                >
                  <h3 className="text-xl font-bold text-white">{currentTab.title}</h3>
                  <ul className="space-y-3">
                    {currentTab.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Digital Education Timeline */}
            <div className="dragon-glass rounded-2xl p-6 border border-violet-500/20">
              <h3 className="font-mono text-xs tracking-[0.2em] text-violet-300 uppercase mb-4">
                ACADEMIC TIMELINE
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {portfolioData.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#050814]/80 border border-cyan-500/15 space-y-1.5"
                  >
                    <span className="font-mono text-[10px] text-cyan-400 tracking-widest">
                      {edu.duration}
                    </span>
                    <h4 className="font-bold text-white text-sm">{edu.degree}</h4>
                    <p className="text-xs text-slate-400">{edu.institution} · {edu.location}</p>
                    <p className="font-mono text-xs text-emerald-300 pt-1">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
