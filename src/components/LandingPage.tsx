import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, CheckCircle2, Copy, X } from 'lucide-react';
import { PHASES, UNLOCK_CODE } from '../constants';
import { Badge, Button } from './CommonUI';
import { analytics } from '../lib/analytics';

interface LandingPageProps {
  onUnlock: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onUnlock }) => {
  const [showModal, setShowModal] = React.useState(false);
  const [codeInput, setCodeInput] = React.useState('');
  const [codeError, setCodeError] = React.useState(false);
  const [copyFeedback, setCopyFeedback] = React.useState(false);

  const handleUnlock = () => {
    if (codeInput.trim().toUpperCase() === UNLOCK_CODE) {
      localStorage.setItem('opd_roadmap_unlocked', 'true');
      analytics.accessAttempt(true);
      onUnlock();
    } else {
      setCodeError(true);
      analytics.accessAttempt(false);
      setTimeout(() => setCodeError(false), 2000);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('ontarioparentassist@gmail.com');
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  return (
    <div className="relative optimize-gpu">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center p-6 hero-gradient overflow-hidden">
        <Badge className="mb-8">Ontario Parent Defense — Tactical Guide</Badge>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-8xl font-light tracking-tight text-white max-w-4xl leading-[1.1] mb-4">
          Your first 45 days<br />
          <em className="italic text-gold-lt">will define everything.</em>
        </h1>
        <p className="text-lg md:text-xl text-txt-2 max-w-[560px] font-light leading-relaxed mb-12">
          A step-by-step action plan for Ontario parents facing a CAS investigation. Know exactly what to do — and when.
        </p>
        
        <div className="flex flex-col items-center gap-4">
          <Button onClick={() => {
            setShowModal(true);
            analytics.ctaClick('Get the Roadmap');
          }}>
            Get the Roadmap — $14.99 CAD
          </Button>
          <Button variant="ghost" onClick={() => {
            document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' });
            analytics.ctaClick('See Preview');
          }}>
            See what's inside ↓
          </Button>
        </div>
        
        <p className="mt-16 text-[11px] text-txt-3 tracking-widest uppercase">
          One-time purchase · Instant digital delivery
        </p>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-txt-3 text-[10px] tracking-widest uppercase">
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-[1px] h-10 bg-linear-to-b from-transparent to-txt-3" 
          />
          Scroll
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink-2 border-y border-white/5 py-12 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { n: '45', l: 'Days Covered' },
            { n: '6', l: 'Critical Phases' },
            { n: '80+', l: 'Action Items' }
          ].map((stat, i) => (
            <div key={i} className="text-center md:border-r last:border-0 border-white/10 px-4">
              <div className="font-serif text-5xl font-semibold text-gold-lt mb-1">{stat.n}</div>
              <div className="text-xs text-txt-3 tracking-wider uppercase">{stat.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="preview" className="py-24 px-6 max-w-6xl mx-auto content-auto">
        <div className="text-center mb-16">
          <div className="text-gold text-[11px] font-bold tracking-[0.2em] uppercase mb-4">What's inside</div>
          <h2 className="font-serif text-4xl md:text-5xl text-white">Every phase. <em className="italic text-gold-lt">Nothing missed.</em></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PHASES.map((phase) => (
            <div key={phase.id} className="group optimize-gpu bg-ink-2 border border-white/5 p-8 rounded-xl hover:border-gold/30 transition-colors relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-3xl mb-4 relative z-10">{phase.icon}</div>
              <h3 className="font-serif text-xl font-semibold text-white mb-2 relative z-10">{phase.title}</h3>
              <p className="text-[13px] text-txt-2 leading-relaxed relative z-10">{phase.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing / CTA */}
      <section className="bg-ink-2 border-y border-white/5 py-24 px-6 content-auto">
        <div className="max-w-xl mx-auto text-center">
          <div className="text-gold text-[11px] font-bold tracking-[0.2em] uppercase mb-4">Pricing</div>
          <h2 className="font-serif text-4xl text-white mb-10">Less than one hour<br /><em className="italic text-gold-lt">of paralegal time.</em></h2>

          <div className="bg-ink-3 border border-gold rounded-2xl p-10 relative overflow-hidden">
             <div className="font-serif text-6xl font-bold text-gold-lt mb-1">$14.99</div>
             <div className="text-[13px] text-txt-3 mb-8">One-time payment · Access forever</div>
             <Button className="w-full" onClick={() => setShowModal(true)}>Get the Roadmap</Button>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-ink-2 border border-white/10 rounded-2xl w-full max-w-lg p-10 overflow-hidden shadow-2xl"
            >
              <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 text-txt-3 hover:text-white transition-colors">
                <X size={20} />
              </button>
              
              <h2 className="font-serif text-3xl text-white mb-2">Get Your Roadmap</h2>
              <p className="text-sm text-txt-2 mb-8 leading-relaxed">
                Unlock the complete 45-day tactical guide for Ontario parents.
              </p>

              <div className="bg-gold/5 border border-gold/20 rounded-xl p-6 mb-8">
                <h3 className="font-serif text-xl text-white mb-4">Already have a code?</h3>
                <div className="flex gap-2 mb-2">
                  <input 
                    type="text" 
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                    placeholder="ENTER CODE"
                    className="grow bg-ink-3 border border-white/10 rounded-lg px-4 py-3 text-white tracking-widest placeholder:text-txt-3 focus:outline-none focus:border-gold transition-colors"
                  />
                  <Button variant="unlock" onClick={handleUnlock}>Unlock</Button>
                </div>
                {codeError && (
                  <p className="text-xs text-red-lt flex items-center gap-1 mt-2">
                    <AlertTriangle size={12} /> Incorrect code. Check your email.
                  </p>
                )}
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="h-px grow bg-white/5" />
                <span className="text-[10px] font-bold text-txt-3 uppercase tracking-[0.2em]">or purchase access</span>
                <div className="h-px grow bg-white/5" />
              </div>

              <div className="space-y-px bg-white/5 border border-white/5 rounded-xl overflow-hidden mb-2">
                {[
                  { l: 'Amount to send', v: <strong className="text-white text-lg">$14.99 CAD</strong> },
                  { l: 'Send e-Transfer to', v: (
                    <div className="group relative">
                      <code className="bg-ink-3 border border-white/10 px-3 py-1.5 rounded-md text-gold-lt font-mono block break-all">
                        ontarioparentassist@gmail.com
                      </code>
                      <button 
                        onClick={copyEmail}
                        className={`mt-2 text-[10px] flex items-center gap-1 transition-colors ${copyFeedback ? 'text-green-lt' : 'text-txt-3 hover:text-gold-lt'}`}
                        aria-label="Copy email address"
                      >
                        {copyFeedback ? 'Copied!' : 'Tap to copy email'}
                      </button>
                    </div>
                  )},
                  { l: 'Message / Note', v: <span className="text-xs">Include your email + "CAS Roadmap"</span> }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-ink-2/50 backdrop-blur-sm">
                    <div className="w-7 h-7 rounded-full bg-gold/10 border border-gold text-gold-lt text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-txt-3 tracking-widest uppercase mb-1">{step.l}</div>
                      <div className="text-txt">{step.v}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
