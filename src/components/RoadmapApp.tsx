import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, Clock, ArrowRight, Info } from 'lucide-react';
import { PHASES } from '../constants';
import { Button, CheckItem } from './CommonUI';
import { analytics } from '../lib/analytics';

interface RoadmapAppProps {
  onLogout: () => void;
}

export const RoadmapApp: React.FC<RoadmapAppProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('phase1');
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('opd_roadmap_progress');
    return saved ? JSON.parse(saved) : {};
  });

  const toggleItem = useCallback((itemId: string) => {
    setCompletedItems(prev => {
      const newState = { ...prev, [itemId]: !prev[itemId] };
      localStorage.setItem('opd_roadmap_progress', JSON.stringify(newState));
      analytics.taskToggle(itemId, newState[itemId]);
      return newState;
    });
  }, []);

  const { progressPct, estimatedDay } = useMemo(() => {
    const total = PHASES.reduce((acc, phase) => acc + phase.items.length, 0);
    const done = Object.values(completedItems).filter(Boolean).length;
    return {
      progressPct: Math.round((done / total) * 100),
      estimatedDay: Math.round((done / total) * 45)
    };
  }, [completedItems]);

  const currentPhaseIndex = useMemo(() => PHASES.findIndex(p => p.id === activeTab), [activeTab]);
  const currentPhase = PHASES[currentPhaseIndex] || PHASES[0];

  return (
    <div className="flex flex-col min-h-screen optimize-gpu">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-ink-2/80 backdrop-blur-md border-b border-white/5 px-6 h-16 flex items-center justify-between">
        <div className="font-serif text-[18px] font-semibold text-gold-lt">
          45-Day <em className="italic font-light">CAS Roadmap</em>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-4">
            <div className="w-32 h-1.5 bg-ink-4 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-linear-to-r from-gold to-gold-lt"
                animate={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-[11px] text-txt-2 tracking-widest uppercase">{progressPct}% Complete</span>
          </div>
          <button 
            onClick={() => {
              onLogout();
              analytics.pageView('Landing Page');
            }} 
            className="bg-white/5 border border-white/10 p-2 rounded-lg text-txt-3 hover:text-white transition-colors"
            aria-label="Return to landing page"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto w-full grow">
        {/* Progress Summary Mobile */}
        <div className="lg:hidden mb-8 bg-ink-2 border border-white/5 rounded-xl p-5 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-txt-3 tracking-widest uppercase mb-1">Your Progress</div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-serif text-white">{progressPct}%</span>
              <span className="text-[10px] text-txt-3 uppercase tracking-tighter">Done</span>
            </div>
          </div>
          <div className="w-32 h-2 bg-ink-4 rounded-full overflow-hidden">
             <motion.div 
                className="h-full bg-linear-to-r from-gold to-gold-lt"
                animate={{ width: `${progressPct}%` }}
              />
          </div>
        </div>

        {/* Phase Header */}
        <div className="mb-12 relative p-8 bg-ink-2 border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 glow-gradient pointer-events-none" />
          <h1 className="font-serif text-3xl md:text-4xl text-white mb-2 relative">Build Your Defense</h1>
          <p className="text-sm text-txt-2 max-w-xl leading-relaxed relative">
            Work through each phase in order. These steps are your shield — progress saves automatically.
          </p>
          <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 bg-ink-3/50 rounded-lg border border-white/5 text-xs text-txt-2 relative">
            <Clock size={14} className="text-gold-lt" />
            Day tracker: <strong className="text-gold-lt">Day {estimatedDay} of 45</strong>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-4 scrollbar-hide">
          {PHASES.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                analytics.phaseSwitch(activeTab, p.id);
                setActiveTab(p.id);
              }}
              className={`shrink-0 px-4 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200 border
                ${activeTab === p.id 
                  ? 'bg-gold/10 border-gold text-gold-lt' 
                  : 'bg-ink-2 border-white/5 text-txt-3 hover:text-txt-2 hover:border-white/10'
                }
              `}
            >
              {p.days}
            </button>
          ))}
        </div>

        {/* Active Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-12"
          >
            <section>
              <div className="mb-8">
                 <div className={`inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border mb-4
                    ${currentPhaseIndex < 2 ? 'bg-red/10 border-red text-red-lt' : currentPhaseIndex < 4 ? 'bg-gold/10 border-gold text-gold-lt' : 'bg-green/10 border-green text-green-lt'}
                 `}>
                  {activeTab.toUpperCase()}
                 </div>
                 <h2 className="font-serif text-3xl text-white mb-3">{currentPhase.title}</h2>
                 <p className="text-sm text-txt-2 leading-relaxed max-w-2xl">{currentPhase.description}</p>
              </div>

              {currentPhase.alert && (
                <div className="bg-red/5 border border-red/20 p-5 rounded-xl flex gap-4 items-start mb-8">
                  <div className="mt-1 shrink-0">{currentPhase.alert.icon}</div>
                  <div className="text-[13px] text-txt-2 leading-relaxed">{currentPhase.alert.text}</div>
                </div>
              )}

              <div className="space-y-3">
                {currentPhase.items.map((item) => (
                  <CheckItem 
                    key={item.id}
                    item={item}
                    isDone={!!completedItems[item.id]}
                    onToggle={toggleItem}
                  />
                ))}
              </div>
            </section>

            {currentPhase.script && (
              <section>
                <div className="h-px bg-white/5 mb-8" />
                <div className="text-[11px] font-bold tracking-widest text-txt-3 uppercase mb-4">{currentPhase.script.label}</div>
                <div className="bg-ink-3 border border-white/10 rounded-xl p-8">
                   <p className="font-serif text-xl italic text-txt-2 leading-relaxed">
                     {currentPhase.script.text}
                   </p>
                </div>
              </section>
            )}

            {currentPhase.info && (
              <div className="bg-gold/10 border border-gold/30 p-6 rounded-xl text-sm text-txt-2 leading-relaxed flex items-start gap-4">
                <Info className="text-gold-lt shrink-0 mt-1" size={18} />
                <div>{currentPhase.info}</div>
              </div>
            )}

            <div className="pt-12 flex justify-between">
               <Button 
                  variant="ghost" 
                  onClick={() => {
                    if (currentPhaseIndex > 0) setActiveTab(PHASES[currentPhaseIndex - 1].id);
                  }}
                  className={currentPhaseIndex === 0 ? 'invisible' : ''}
                >
                  Previous
               </Button>
               <Button 
                  onClick={() => {
                    if (currentPhaseIndex < PHASES.length - 1) setActiveTab(PHASES[currentPhaseIndex + 1].id);
                  }}
                  className={currentPhaseIndex === PHASES.length - 1 ? 'invisible' : ''}
                  icon={<ArrowRight size={16} />}
                >
                  Next Phase
               </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="mt-auto border-t border-white/5 py-8 px-6 text-center text-[10px] text-txt-3 tracking-widest uppercase">
        Ontario Parent Defense &copy; 2024 · Secure Training Resources
      </footer>
    </div>
  );
};
