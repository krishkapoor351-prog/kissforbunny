import { useState } from 'react';
import FloatingHearts from '@/components/FloatingHearts';
import LilyBackground from '@/components/LilyBackground';
import LandingScreen from '@/components/screens/LandingScreen';
import ShyMomentScreen from '@/components/screens/ShyMomentScreen';
import FinalMessageScreen from '@/components/screens/FinalMessageScreen';

type Screen = 'landing' | 'shy-moment' | 'final';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');

  const handleReplay = () => {
    setCurrentScreen('landing');
  };

  return (
    <div className="min-h-screen bg-gradient-blush overflow-hidden relative">
      {/* Background elements */}
      <FloatingHearts />
      <LilyBackground />

      {/* Screen transitions */}
      <div className="relative z-10">
        {currentScreen === 'landing' && (
          <LandingScreen onContinue={() => setCurrentScreen('shy-moment')} />
        )}
        
        {currentScreen === 'shy-moment' && (
          <ShyMomentScreen onContinue={() => setCurrentScreen('final')} />
        )}
        
        {currentScreen === 'final' && (
          <FinalMessageScreen onReplay={handleReplay} />
        )}
      </div>
    </div>
  );
};

export default Index;
