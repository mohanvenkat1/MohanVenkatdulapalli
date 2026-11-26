import { useState } from 'react';
import { Mail, Phone, Github, Linkedin, ExternalLink, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function ContactSection() {
  const { developer } = portfolioData;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [notice, setNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[DRAGON CORE] Message from ${form.name}`);
    const body = encodeURIComponent(
      `Sender: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${developer.email}?subject=${subject}&body=${body}`;
    setNotice('Email draft opened in your default mail client.');
  };

  const channels = [
    {
      label: 'EMAIL',
      value: developer.email,
      href: `mailto:${developer.email}`,
      icon: Mail,
      accent: '#00f5ff',
      external: false,
    },
    {
      label: 'PHONE',
      value: developer.phone,
      href: `tel:${developer.phone}`,
      icon: Phone,
      accent: '#38bdf8',
      external: false,
    },
    {
      label: 'LINKEDIN',
      value: 'in/mohanvenkatdulapalli',
      href: developer.linkedin,
      icon: Linkedin,
      accent: '#818cf8',
      external: true,
    },
    {
      label: 'GITHUB',
      value: 'github.com/mohanvenkat1',
      href: developer.github,
      icon: Github,
      accent: '#e11d48',
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 space-y-3">
          <div className="dragon-section-tag">ESTABLISH CONNECTION</div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Connect With Mohan
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Open to software development internships, AI/ML collaborations, and engineering roles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Direct Channels */}
          <div className="dragon-glass rounded-2xl p-6 space-y-4 border border-cyan-500/20">
            <h3 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase mb-2">
              DIRECT COMMUNICATION NODES
            </h3>
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.external ? '_blank' : undefined}
                  rel={ch.external ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#050814]/85 border border-white/10 hover:border-cyan-400/40 transition-all group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${ch.accent}15`,
                      border: `1px solid ${ch.accent}35`,
                      color: ch.accent,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] tracking-widest text-slate-500">
                      {ch.label}
                    </span>
                    <span className="block text-sm text-slate-200 truncate group-hover:text-white">
                      {ch.value}
                    </span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-300 shrink-0" />
                </a>
              );
            })}
          </div>

          {/* Mailto Form (no fake server submission) */}
          <div className="dragon-glass rounded-2xl p-6 border border-cyan-500/20">
            <h3 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase mb-4">
              COMPOSE TRANSMISSION (VIA EMAIL CLIENT)
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="dragon-input"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="dragon-input"
                />
              </div>

              <div>
                <label htmlFor="contact-msg" className="block font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message..."
                  className="dragon-input resize-none"
                />
              </div>

              {notice && (
                <p className="font-mono text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 rounded-lg p-2.5">
                  {notice}
                </p>
              )}

              <button type="submit" className="dragon-btn-primary w-full cursor-pointer">
                <Send className="w-4 h-4" />
                <span>Open Email Draft</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
