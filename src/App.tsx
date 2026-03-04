import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppScreen } from './types';
import { Onboarding } from './screens/Onboarding';
import { Home } from './screens/Home';
import { LiveSession } from './screens/LiveSession';
import { FailureMode } from './screens/FailureMode';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('onboarding');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <Onboarding onComplete={() => setCurrentScreen('home')} />;
      case 'home':
        return <Home onStart={() => setCurrentScreen('live')} />;
      case 'live':
        return <LiveSession onEnd={() => setCurrentScreen('home')} />;
      case 'failure':
        return <FailureMode onRetry={() => setCurrentScreen('onboarding')} />;
      default:
        return <Home onStart={() => setCurrentScreen('live')} />;
    }
  };

  return (
    <div className="h-screen w-full max-w-md mx-auto overflow-hidden shadow-2xl bg-background-dark">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="h-full w-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
