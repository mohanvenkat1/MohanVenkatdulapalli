import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ProjectCard3D } from './ProjectCard3D';

export function ProjectLab() {
  const [selectedProject, setSelectedProject] = useState(portfolioData.projects[0]);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 space-y-3">
          <div className="dragon-section-tag">PROJECT ARCHIVE // THE DRAGON LAB</div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Engineered Artifacts
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Select any holographic artifact to inspect its architecture, stack, and repository links.
          </p>
        </div>

        {/* Interactive Holographic Stage Preview (Desktop & Tablet) */}
        <motion.div
          key={selectedProject.id}
          initial={{ opacity: 0.7, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="hidden md:grid grid-cols-12 gap-6 mb-10 dragon-glass rounded-2xl p-6 border border-cyan-500/25 relative overflow-hidden"
        >
          <div className="dragon-scanline" />
          <div className="col-span-8 space-y-3">
            <div className="flex items-center gap-3">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span className="font-mono text-xs tracking-[0.2em] text-cyan-300">
                ACTIVE HOLOGRAM // {selectedProject.code}
              </span>
            </div>
            <h3 className="text-2xl font-black text-white">
              {selectedProject.title} — <span className="text-cyan-300 font-semibold">{selectedProject.subtitle}</span>
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {selectedProject.details}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {selectedProject.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#050814] border border-cyan-500/25 text-cyan-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="col-span-4 flex flex-col justify-center items-end gap-3 border-l border-cyan-500/15 pl-6">
            {selectedProject.github && (
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="dragon-btn-secondary w-full"
              >
                <Github className="w-4 h-4" />
                <span>Inspect Source</span>
              </a>
            )}
            {selectedProject.live && (
              <a
                href={selectedProject.live}
                target="_blank"
                rel="noopener noreferrer"
                className="dragon-btn-primary w-full"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Live Demo</span>
              </a>
            )}
          </div>
        </motion.div>

        {/* Responsive 3D Artifact Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.projects.map((project) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              isSelected={selectedProject.id === project.id}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
