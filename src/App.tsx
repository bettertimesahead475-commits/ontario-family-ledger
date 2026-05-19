import React, { useState, useEffect, Suspense, lazy } from 'react';
import { analytics } from './lib/analytics';

// Lazy load components for performance
const LandingPage = lazy(() => import('./components/LandingPage').then(m => ({ default: m.LandingPage })));
const RoadmapApp = lazy(() => import('./components/RoadmapApp').then(m => ({ default: m.RoadmapApp })));

// Simple Loading View
const LoadingScreen = () => (
  <div className="min-h-screen bg-ink flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize and Track Page View
  useEffect(() => {
    const unlocked = localStorage.getItem('opd_roadmap_unlocked') === 'true';
    if (unlocked) {
      setIsUnlocked(true);
      analytics.pageView('App Home');
    } else {
      analytics.pageView('Landing Page');
    }
    setIsLoading(false);
  }, []);

  const handleUnlock = () => {
    setIsUnlocked(true);
    analytics.pageView('App Home');
  };

  const handleLogout = () => {
    setIsUnlocked(false);
    localStorage.removeItem('opd_roadmap_unlocked');
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-ink text-txt font-sans selection:bg-gold/30">
      <Suspense fallback={<LoadingScreen />}>
        {!isUnlocked ? (
          <LandingPage onUnlock={handleUnlock} />
        ) : (
          <RoadmapApp onLogout={handleLogout} />
        )}
      </Suspense>
    </div>
  );
}
