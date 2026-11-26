import { motion } from 'framer-motion';
import { Award, Trophy, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function AchievementArchive({ onViewCert }) {
  return (
    <section id="achievements" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 space-y-3">
          <div className="dragon-section-tag">ACHIEVEMENT ARCHIVE</div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Trophy & Certification Vault
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Verified technical certifications, hackathon milestones, mentoring, and student leadership.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Certifications */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-5 h-5 text-cyan-400" />
              <h3 className="font-mono text-sm font-bold tracking-[0.2em] text-white uppercase">
                Certifications ({portfolioData.certifications.length})
              </h3>
              <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent" />
            </div>

            <div className="space-y-2.5">
              {portfolioData.certifications.map((cert, idx) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: idx * 0.03 }}
                  onClick={() => cert.image && onViewCert(cert.image, cert.name)}
                  role={cert.image ? 'button' : undefined}
                  tabIndex={cert.image ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (cert.image && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      onViewCert(cert.image, cert.name);
                    }
                  }}
                  className={`dragon-glass rounded-xl p-3.5 flex items-center gap-3.5 transition-all ${
                    cert.image
                      ? 'cursor-pointer hover:border-cyan-400/45'
                      : 'border-white/5 opacity-90'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      cert.image
                        ? 'bg-cyan-500/10 border border-cyan-400/30 text-cyan-300'
                        : 'bg-white/5 border border-white/10 text-slate-400'
                    }`}
                  >
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-100 truncate">{cert.name}</p>
                    <p className="font-mono text-[10px] text-slate-400">
                      {cert.issuer} · {cert.category}
                    </p>
                  </div>
                  {cert.image && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300 shrink-0">
                      <span>VIEW</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Hackathons, Mentoring & Leadership */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="w-5 h-5 text-rose-400" />
              <h3 className="font-mono text-sm font-bold tracking-[0.2em] text-white uppercase">
                Hackathons & Leadership
              </h3>
              <div className="flex-1 h-px bg-gradient-to-r from-rose-500/30 to-transparent" />
            </div>

            <div className="space-y-3">
              {portfolioData.activities.map((act, idx) => (
                <motion.div
                  key={act.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => act.image && onViewCert(act.image, act.title)}
                  role={act.image ? 'button' : undefined}
                  tabIndex={act.image ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (act.image && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      onViewCert(act.image, act.title);
                    }
                  }}
                  className={`dragon-glass rounded-xl p-4 flex items-start gap-4 transition-all ${
                    act.image
                      ? 'cursor-pointer hover:border-rose-400/45'
                      : 'border-white/5'
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-rose-500/10 border border-rose-500/25 text-rose-300">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-widest text-rose-300 uppercase">
                        {act.category}
                      </span>
                      {act.image && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300">
                          <span>VERIFY</span>
                          <ExternalLink className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-sm text-white mt-0.5">{act.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mt-1">{act.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
