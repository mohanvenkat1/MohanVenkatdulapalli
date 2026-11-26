import { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'experience', 'contact', 'github', 'clear'];

export function DeveloperTerminal() {
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: `DRAGON CORE TERMINAL v2.7 — Type "help" to list available commands.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const outputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let response = '';
    const { developer, education, skills, projects, experience } = portfolioData;

    switch (cmd) {
      case 'help':
        response =
          `Available commands:\n` +
          `  help        - List supported commands\n` +
          `  about       - Display developer profile\n` +
          `  skills      - Display technical skills\n` +
          `  projects    - List portfolio projects\n` +
          `  experience  - Display internship history\n` +
          `  contact     - Display contact channels\n` +
          `  github      - Open GitHub profile in a new tab\n` +
          `  clear       - Clear terminal output`;
        break;
      case 'about':
        response =
          `${developer.displayName}\n` +
          `${education[0].degree} @ ${education[0].institution} (${education[0].duration}, ${education[0].details})\n` +
          `${developer.objective}`;
        break;
      case 'skills':
        response = Object.values(skills)
          .map((cat) => `${cat.label}: ${cat.items.map((i) => i.name).join(', ')}`)
          .join('\n');
        break;
      case 'projects':
        response = projects
          .map((p, idx) => `${idx + 1}. ${p.title} — ${p.subtitle} [${p.tags.join(', ')}]`)
          .join('\n');
        break;
      case 'experience':
        response = experience
          .map((e) => `• ${e.role} | ${e.company} (${e.duration})\n  - ${e.responsibilities.join('\n  - ')}`)
          .join('\n');
        break;
      case 'contact':
        response =
          `Email: ${developer.email}\n` +
          `Phone: ${developer.phone}\n` +
          `LinkedIn: ${developer.linkedin}\n` +
          `GitHub: ${developer.github}`;
        break;
      case 'github':
        window.open(developer.github, '_blank', 'noopener,noreferrer');
        response = `Opening GitHub profile: ${developer.github}`;
        break;
      default:
        response = `Unknown command: "${cmd}". Type "help" to view available commands.`;
    }

    setHistory((prev) => [
      ...prev,
      { type: 'input', text: `mohan@dragon-core:~$ ${raw}` },
      { type: 'output', text: response },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <section id="terminal" className="py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 space-y-3">
          <div className="dragon-section-tag">INTERACTIVE SHELL</div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Access The Terminal
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Query developer telemetry directly using classic command-line syntax.
          </p>
        </div>

        <div className="dragon-glass rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl">
          {/* Terminal Top Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#050814] border-b border-cyan-500/20">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
                dragon-core://shell
              </span>
            </div>
            <span className="font-mono text-[10px] text-cyan-400/80 hidden sm:inline">
              BASH // INTERACTIVE
            </span>
          </div>

          {/* Quick Command Chips */}
          <div className="flex flex-wrap gap-1.5 px-4 py-2.5 bg-[#040610] border-b border-white/5">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => executeCommand(cmd)}
                className="font-mono text-[11px] px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 hover:bg-cyan-500/20 transition-colors cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Output Area */}
          <div
            ref={outputRef}
            className="p-5 h-72 overflow-y-auto font-mono text-xs sm:text-sm space-y-3 bg-[#03050a]/95"
            aria-live="polite"
          >
            {history.map((entry, idx) => (
              <pre
                key={idx}
                className={`whitespace-pre-wrap font-mono leading-relaxed ${
                  entry.type === 'input'
                    ? 'text-cyan-300 font-semibold'
                    : entry.type === 'system'
                    ? 'text-rose-300'
                    : 'text-slate-300'
                }`}
              >
                {entry.text}
              </pre>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-4 py-3 bg-[#050814] border-t border-cyan-500/20"
          >
            <label htmlFor="dragon-terminal-input" className="font-mono text-xs text-cyan-400 shrink-0">
              mohan@core:~$
            </label>
            <input
              id="dragon-terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (e.g. help, skills, projects)..."
              autoComplete="off"
              className="flex-1 bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none placeholder:text-slate-600"
            />
            <button
              type="submit"
              aria-label="Run command"
              className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/25 cursor-pointer"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
