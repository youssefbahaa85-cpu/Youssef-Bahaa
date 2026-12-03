import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Download, Mail, MapPin, MessageCircle, Phone, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [projectBrief, setProjectBrief] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleQuickSend = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      name.trim() ? `Project Inquiry from ${name.trim()}` : 'Project Inquiry — Portfolio'
    );
    const body = encodeURIComponent(
      projectBrief.trim() ||
        'Hi Youssef, I saw your portfolio and would love to discuss a brand strategy or marketing campaign.'
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/20 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BBCCD7]/70">
              {PROFILE.location}
            </p>
            <h2
              id="contact-modal-title"
              className="hero-heading mt-1 text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none"
            >
              Let&apos;s Work Together
            </h2>
            <p className="mt-3 text-sm sm:text-base font-light text-[#D7E2EA]/75 leading-relaxed">
              Ready to turn consumer research and data into an impactful strategy? Reach out directly or send a quick brief.
            </p>

            {/* Direct Channels */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex cursor-pointer items-center justify-between gap-2 rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-[#D7E2EA]/40"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#BBCCD7]" />
                  <span className="truncate text-sm font-normal">{PROFILE.email}</span>
                </span>
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0 text-[#D7E2EA]/50" />
                )}
              </button>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-3 transition-colors hover:border-[#D7E2EA]/40"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#BBCCD7]" />
                  <span className="truncate text-sm font-normal">WhatsApp Chat</span>
                </span>
                <span className="text-xs uppercase tracking-wider text-[#BBCCD7]/70">Open</span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-2.5 rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-3 text-sm font-normal transition-colors hover:border-[#D7E2EA]/40"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#BBCCD7]" />
                <span>{PROFILE.phoneDisplay}</span>
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-3 text-sm font-normal transition-colors hover:border-[#D7E2EA]/40"
              >
                <span className="flex items-center gap-2.5">
                  <Download className="h-4 w-4 shrink-0 text-[#BBCCD7]" />
                  <span>Resume / CV</span>
                </span>
                <span className="text-xs uppercase tracking-wider text-[#BBCCD7]/70">PDF</span>
              </a>
            </div>

            {/* Quick Brief Form */}
            <form onSubmit={handleQuickSend} className="mt-6 space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or company"
                className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.04] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#BBCCD7] focus:outline-none"
              />
              <textarea
                rows={3}
                value={projectBrief}
                onChange={(e) => setProjectBrief(e.target.value)}
                placeholder="Tell me briefly about your brand, campaign, or role..."
                className="w-full resize-none rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.04] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#BBCCD7] focus:outline-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#D7E2EA]/60">
                  <MapPin className="h-3.5 w-3.5" />
                  {sentNotice ? 'Opening your email client...' : PROFILE.location}
                </span>
                <button
                  type="submit"
                  className="contact-pill-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-widest text-white transition-all duration-200"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Brief
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
