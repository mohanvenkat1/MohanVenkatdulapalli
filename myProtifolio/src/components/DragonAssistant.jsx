import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Flame } from 'lucide-react';
import { queryDragonAI, SUGGESTED_QUESTIONS } from '../services/dragonAiService';

const INITIAL_GREETING =
  "Greetings. I'm the digital assistant representing Mohan Venkat. Ask me about his projects, skills, experience, education, or technical interests.";

export function DragonAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: INITIAL_GREETING, mode: 'local' },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendQuery = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setThinking(true);

    const { reply, mode } = await queryDragonAI(trimmed);
    setMessages((prev) => [...prev, { role: 'assistant', text: reply, mode }]);
    setThinking(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            role="dialog"
            aria-label="DRAGON AI Assistant"
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-96 dragon-glass rounded-2xl overflow-hidden border border-cyan-400/35 shadow-2xl flex flex-col max-h-[75vh]"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-[#050814] border-b border-cyan-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/25 to-rose-500/25 border border-cyan-400/40 flex items-center justify-center">
                  <Flame className="w-4 h-4 text-cyan-300" />
                </div>
                <div>
                  <h3 className="font-mono text-xs font-bold tracking-[0.18em] text-white">
                    DRAGON AI
                  </h3>
                  <p className="font-mono text-[10px] text-cyan-400">
                    {import.meta.env.VITE_DRAGON_AI_API_URL ? 'NEURAL API' : 'PORTFOLIO KNOWLEDGE CORE'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close DRAGON AI"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="p-4 space-y-3 overflow-y-auto flex-1 min-h-[220px] max-h-72 bg-[#03050a]/90"
              aria-live="polite"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-cyan-500/20 border border-cyan-400/40 text-white'
                        : 'bg-[#0a1229]/90 border border-white/10 text-slate-200'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {thinking && (
                <div className="font-mono text-[11px] text-cyan-400 animate-pulse">
                  DRAGON AI // processing query...
                </div>
              )}
            </div>

            {/* Suggested Questions */}
            <div className="px-3 py-2 bg-[#050814]/90 border-t border-white/5 flex gap-1.5 overflow-x-auto">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuery(q)}
                  className="shrink-0 font-mono text-[10px] px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-[#050814] border-t border-cyan-500/20 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask DRAGON AI..."
                aria-label="Ask DRAGON AI a question"
                className="flex-1 bg-[#03050a] border border-cyan-500/20 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={thinking}
                aria-label="Send message to DRAGON AI"
                className="w-9 h-9 rounded-xl bg-cyan-400 text-[#03050a] flex items-center justify-center hover:bg-cyan-300 transition-colors cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button with Animated Energy Ring */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close DRAGON AI Assistant' : 'Open DRAGON AI Assistant'}
        className="relative w-14 h-14 rounded-full flex items-center justify-center dragon-glass border border-cyan-400/50 shadow-xl shadow-cyan-500/20 hover:scale-105 transition-transform cursor-pointer group ml-auto"
      >
        <span className="absolute -inset-1 rounded-full border border-cyan-400/35 animate-ping opacity-30 pointer-events-none" />
        <span className="absolute -inset-0.5 rounded-full border border-rose-500/40 pointer-events-none" />
        {open ? (
          <X className="w-5 h-5 text-cyan-300" />
        ) : (
          <div className="flex flex-col items-center">
            <Sparkles className="w-5 h-5 text-cyan-300 group-hover:text-rose-300 transition-colors" />
            <span className="font-mono text-[8px] tracking-widest text-cyan-200 mt-0.5">AI</span>
          </div>
        )}
      </button>
    </div>
  );
}
