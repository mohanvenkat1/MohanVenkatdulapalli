import { useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { CinematicIntro } from './components/CinematicIntro';
import { InteractiveCursor } from './components/InteractiveCursor';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { DeveloperProfile } from './components/DeveloperProfile';
import { SkillMatrix } from './components/SkillMatrix';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ProjectLab } from './components/ProjectLab';
import { DeveloperTerminal } from './components/DeveloperTerminal';
import { AchievementArchive } from './components/AchievementArchive';
import { ContactSection } from './components/ContactSection';
import { DragonAssistant } from './components/DragonAssistant';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';

export function App() {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('dragon_core_intro_seen');
    } catch {
      return true;
    }
  });

  const [activeSection, setActiveSection] = useState('home');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [certModal, setCertModal] = useState({ open: false, img: '', title: '' });
  const [resumeOpen, setResumeOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 30 });

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem('dragon_core_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }
    setShowIntro(false);
  }, []);

  const handleMouseMove = useCallback((e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    });
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.28 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [showIntro]);

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#03050a] text-slate-100 overflow-x-hidden"
    >
      {/* Background Architectural Layers */}
      <div className="dragon-grid-bg" aria-hidden="true" />
      <InteractiveCursor />

      {/* Top Scroll Progress Beam */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-50 bg-gradient-to-r from-cyan-400 via-violet-500 to-rose-500"
      />

      {/* Optional First-Visit Cinematic Intro */}
      <AnimatePresence mode="wait">
        {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {/* Main Navigation */}
      <Navigation activeSection={activeSection} />

      {/* Main Content */}
      <main>
        <HeroSection
          mousePos={mousePos}
          onOpenResume={() => setResumeOpen(true)}
        />
        <DeveloperProfile />
        <SkillMatrix />
        <ExperienceTimeline />
        <ProjectLab />
        <DeveloperTerminal />
        <AchievementArchive
          onViewCert={(img, title) => setCertModal({ open: true, img, title })}
        />
        <ContactSection />
      </main>

      {/* Footer & Floating Dragon AI */}
      <Footer />
      <DragonAssistant />

      {/* Resume Dossier Modal */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Certification Viewer Modal */}
      <AnimatePresence>
        {certModal.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCertModal({ open: false, img: '', title: '' })}
            className="fixed inset-0 z-[160] bg-[#03050a]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative dragon-glass rounded-2xl p-4 sm:p-6 max-w-2xl w-full border border-cyan-400/35"
            >
              <button
                type="button"
                onClick={() => setCertModal({ open: false, img: '', title: '' })}
                aria-label="Close certificate preview"
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#050814] border border-cyan-400/40 text-cyan-300 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={`./${certModal.img}`}
                alt={certModal.title}
                className="max-w-full max-h-[70vh] object-contain rounded-xl mx-auto block border border-white/10"
              />
              <p className="mt-4 text-center font-semibold text-sm text-white">
                {certModal.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
