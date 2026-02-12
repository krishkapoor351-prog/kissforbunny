import GentleButton from '../GentleButton';

interface LandingScreenProps {
  onContinue: () => void;
}

const LandingScreen = ({ onContinue }: LandingScreenProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative z-10">
      <div className="text-center max-w-md animate-fade-in-up">
        {/* Title */}
        <h1 className="font-handwritten text-5xl md:text-6xl text-foreground mb-4 leading-tight">
          Happy Kiss Day, Avni 💋
        </h1>

        {/* Subtitle */}
        <p className="font-gentle text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed">
          A very small one… just for you
        </p>

        {/* Decorative hearts */}
        <div className="flex justify-center gap-3 mb-10 opacity-60">
          <span className="text-2xl animate-gentle-pulse">💕</span>
          <span className="text-xl animate-gentle-pulse animation-delay-200">🌸</span>
          <span className="text-2xl animate-gentle-pulse animation-delay-500">💗</span>
        </div>

        {/* Button */}
        <GentleButton onClick={onContinue}>
          Come a Little Closer 💕
        </GentleButton>
      </div>
    </div>
  );
};

export default LandingScreen;
