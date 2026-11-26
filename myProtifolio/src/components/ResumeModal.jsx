import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function ResumeModal({ open, onClose }) {
  const { developer, education, experience, skills, projects, certifications } = portfolioData;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] bg-[#03050a]/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            id="dragon-resume-printable"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="dragon-glass rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 border border-cyan-400/35 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cyan-500/20 pb-4">
              <div>
                <h2 className="text-2xl font-black text-white">{developer.displayName}</h2>
                <p className="font-mono text-xs text-cyan-300 mt-1">
                  {developer.email} · {developer.phone} · {developer.location}
                </p>
              </div>
              <div className="flex items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="dragon-btn-primary py-2 px-4 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/5 border border-white/15 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <section className="space-y-2">
              <h3 className="font-mono text-xs tracking-widest text-cyan-400 uppercase">Objective</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{developer.objective}</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-mono text-xs tracking-widest text-cyan-400 uppercase">Education</h3>
              <div className="space-y-2">
                {education.map((ed, i) => (
                  <div key={i} className="flex flex-wrap justify-between text-sm text-slate-200">
                    <div>
                      <span className="font-bold">{ed.degree}</span> — {ed.institution}, {ed.location}
                    </div>
                    <span className="font-mono text-xs text-cyan-300">
                      {ed.duration} | {ed.details}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="font-mono text-xs tracking-widest text-cyan-400 uppercase">Experience</h3>
              {experience.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-wrap justify-between text-sm">
                    <span className="font-bold text-white">{exp.role} — {exp.company}</span>
                    <span className="font-mono text-xs text-slate-400">{exp.duration}</span>
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-slate-300 space-y-1">
                    {exp.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </div>
              ))}
            </section>

            <section className="space-y-2">
              <h3 className="font-mono text-xs tracking-widest text-cyan-400 uppercase">Technical Skills</h3>
              <div className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
                {Object.values(skills).map((cat) => (
                  <p key={cat.label}>
                    <span className="font-bold text-white">{cat.label}:</span>{' '}
                    {cat.items.map((i) => i.name).join(', ')}
                  </p>
                ))}
              </div>
            </section>

            <section className="space-y-2">
              <h3 className="font-mono text-xs tracking-widest text-cyan-400 uppercase">Projects</h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                {projects.map((p) => (
                  <li key={p.id}>
                    <span className="font-bold text-white">{p.title}</span> — {p.subtitle}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-2">
              <h3 className="font-mono text-xs tracking-widest text-cyan-400 uppercase">Certifications</h3>
              <p className="text-xs sm:text-sm text-slate-300">
                {certifications.map((c) => c.name).join(' · ')}
              </p>
            </section>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
