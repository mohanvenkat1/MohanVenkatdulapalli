import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16 space-y-3">
          <div className="dragon-section-tag">MISSION LOG</div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Experience & Internships
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Applied software engineering and cloud AI/ML missions executed in industry and academic programs.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Progression Beam */}
          <div
            className="hidden md:block absolute left-8 top-0 bottom-0 w-px"
            style={{
              background: 'linear-gradient(to bottom, transparent, #00f5ff66, #e11d4866, transparent)',
            }}
          />

          <div className="space-y-8">
            {portfolioData.experience.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative md:pl-20"
              >
                {/* Timeline Node */}
                <div
                  className="hidden md:flex absolute left-5 top-8 w-6 h-6 rounded-full items-center justify-center z-10"
                  style={{
                    background: '#03050a',
                    border: `2px solid ${exp.accent}`,
                    boxShadow: `0 0 18px ${exp.accent}66`,
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: exp.accent }}
                  />
                </div>

                {/* Mission Card */}
                <div className="dragon-glass dragon-glass-hover rounded-2xl p-6 sm:p-7 relative overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-mono text-[10px] font-bold tracking-[0.22em] px-2.5 py-1 rounded-md"
                        style={{
                          background: `${exp.accent}18`,
                          border: `1px solid ${exp.accent}45`,
                          color: exp.accent,
                        }}
                      >
                        {exp.code} // {exp.category}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                      <Briefcase className="w-5 h-5 shrink-0" style={{ color: exp.accent }} />
                      <span>{exp.role}</span>
                    </h3>
                    <p className="text-sm font-medium mt-1" style={{ color: exp.accent }}>
                      {exp.company}
                    </p>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                        <ChevronRight className="w-4 h-4 shrink-0 mt-1" style={{ color: exp.accent }} />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#050814] border border-cyan-500/20 text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
