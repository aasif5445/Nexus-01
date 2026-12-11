import { FormEvent, useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESEARCH_TRACKS = [
  'Neural Interfaces',
  'Artificial Intelligence',
  'Advanced Robotics',
  'Campus Ambassador Exchange',
];

interface FieldErrors {
  fullName?: string;
  email?: string;
}

export function ConnectionModal({ isOpen, onClose }: ConnectionModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState(RESEARCH_TRACKS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  // Lock background scroll & handle Escape + initial focus for keyboard accessibility
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmitted(false);
        setErrors({});
        setFullName('');
        setEmail('');
        setNotes('');
        onClose();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const validateFields = (nameVal: string, emailVal: string): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const trimmedName = nameVal.trim();
    const trimmedEmail = emailVal.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!trimmedName) {
      nextErrors.fullName = 'Full name is required.';
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter at least 2 characters.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateFields(fullName, email);

    if (validation.fullName || validation.email) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    setFullName('');
    setEmail('');
    setTrack(RESEARCH_TRACKS[0]);
    setNotes('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="connection-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-lg border border-white/15 bg-[#0A0D14] p-5 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4 mb-6">
              <div>
                <div className="text-xs font-mono text-cyan-300">NEXUS 01 Briefing</div>
                <h3
                  id="connection-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white mt-1"
                >
                  Initialize Connection
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close dialog"
                className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-md border border-white/10 text-slate-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-4 text-center">
                <div className="w-12 h-12 rounded-full bg-cyan-400/15 border border-cyan-400/40 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-cyan-300" />
                </div>
                <h4 className="font-display text-xl font-bold text-white">
                  Connection Initialized
                </h4>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed max-w-sm mx-auto">
                  Thank you, <span className="text-white font-medium">{fullName.trim()}</span>. Your{' '}
                  <span className="text-cyan-300">{track}</span> briefing configuration has been
                  validated locally for this demonstration.
                </p>

                <div className="mt-5 rounded-md border border-white/10 bg-[#06070A] p-4 text-left text-xs font-mono space-y-1.5">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Track</span>
                    <span className="text-slate-200">{track}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Contact</span>
                    <span className="text-slate-200 truncate">{email.trim()}</span>
                  </div>
                  <div className="pt-2 border-t border-white/8 text-[11px] text-slate-500">
                    Local demonstration mode: no data was transmitted to an external server.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 min-h-[44px] px-6 py-2.5 rounded-md bg-white/10 hover:bg-white/15 text-sm font-medium text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Return to Laboratory
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="nexus-name" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Full Name <span className="text-cyan-300">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="nexus-name"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFullName(val);
                      if (errors.fullName) {
                        setErrors((prev) => ({
                          ...prev,
                          fullName: validateFields(val, email).fullName,
                        }));
                      }
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'nexus-name-error' : undefined}
                    placeholder="Enter your full name"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#06070A] border text-sm text-white placeholder:text-slate-600 focus:outline-none transition-colors ${
                      errors.fullName
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-white/15 focus:border-cyan-400'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="nexus-name-error" role="alert" className="mt-1.5 text-xs font-mono text-rose-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="nexus-email" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Email Address <span className="text-cyan-300">*</span>
                  </label>
                  <input
                    id="nexus-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEmail(val);
                      if (errors.email) {
                        setErrors((prev) => ({
                          ...prev,
                          email: validateFields(fullName, val).email,
                        }));
                      }
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'nexus-email-error' : undefined}
                    placeholder="Enter your email address"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#06070A] border text-sm text-white placeholder:text-slate-600 focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-white/15 focus:border-cyan-400'
                    }`}
                  />
                  {errors.email && (
                    <p id="nexus-email-error" role="alert" className="mt-1.5 text-xs font-mono text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-mono text-slate-300 mb-2">
                    Research Track
                  </span>
                  <div
                    role="group"
                    aria-label="Research Track Selection"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                  >
                    {RESEARCH_TRACKS.map((option) => {
                      const active = track === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTrack(option)}
                          className={`min-h-[42px] px-3 py-2 rounded-md border text-xs font-medium text-left flex items-center justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                            active
                              ? 'bg-cyan-400/15 border-cyan-400/60 text-white'
                              : 'bg-[#06070A] border-white/12 text-slate-400 hover:text-white hover:border-white/25'
                          }`}
                        >
                          <span>{option}</span>
                          {active && <Check className="w-3.5 h-3.5 text-cyan-300 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="nexus-notes" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Briefing Scope (Optional)
                  </label>
                  <textarea
                    id="nexus-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe your research focus, technical interest, or questions..."
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#06070A] border border-white/15 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder:text-slate-600 resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="min-h-[44px] px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 py-2.5 rounded-md bg-cyan-400 hover:bg-cyan-300 active:scale-[0.98] text-[#06070A] text-xs font-bold tracking-wider uppercase transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14]"
                  >
                    Initialize Request
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
