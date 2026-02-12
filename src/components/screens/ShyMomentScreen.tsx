import { useState, useEffect } from 'react';
import CuteMascot from '../CuteMascot';
import GentleButton from '../GentleButton';
import KissAnimation from '../KissAnimation';
import FallingPetals from '../FallingPetals';

interface ShyMomentScreenProps {
  onContinue: () => void;
}

const ShyMomentScreen = ({ onContinue }: ShyMomentScreenProps) => {
  const [textStep, setTextStep] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const [showPetals, setShowPetals] = useState(false);

  const textLines = [
    "This isn't a loud kind of kiss.",
    "It's the quiet one,",
    "the kind you don't rush,",
    "and don't need to explain."
  ];

  useEffect(() => {
    // Reveal text lines one by one
    const timers: NodeJS.Timeout[] = [];
    textLines.forEach((_, index) => {
      const timer = setTimeout(() => {
        setTextStep(index + 1);
      }, 800 + index * 1200);
      timers.push(timer);
    });

    // Show button after all text
    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 800 + textLines.length * 1200 + 500);
    timers.push(buttonTimer);

    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  const handleTap = () => {
    setIsTapped(true);
    setShowPetals(true);
    
    // Move to next screen after animation
    setTimeout(() => {
      onContinue();
    }, 2500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative z-10">
      <FallingPetals isActive={showPetals} />
      
      <div className="text-center max-w-md">
        {/* Mascot */}
        <div className="mb-8 flex justify-center animate-fade-in-up">
          <CuteMascot isBlushing={isTapped} isLeaning={isTapped} showLily={true} />
        </div>

        <KissAnimation isActive={isTapped} />

        {/* Text appearing slowly */}
        <div className="space-y-3 mb-10 min-h-[140px]">
          {textLines.map((line, index) => (
            <p
              key={index}
              className={`font-gentle text-lg text-foreground/80 leading-relaxed transition-all duration-700 ${
                textStep > index 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-4'
              }`}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Button */}
        <div className={`transition-all duration-500 ${showButton && !isTapped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <GentleButton onClick={handleTap}>
            Tap Gently 🤍
          </GentleButton>
        </div>
      </div>
    </div>
  );
};

export default ShyMomentScreen;
