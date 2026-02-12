import { useState, useEffect } from 'react';
import GentleButton from '../GentleButton';

interface FinalMessageScreenProps {
  onReplay: () => void;
}

const FinalMessageScreen = ({ onReplay }: FinalMessageScreenProps) => {
  const [showContent, setShowContent] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showClosing, setShowClosing] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [smiled, setSmiled] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setShowContent(true), 300),
      setTimeout(() => setShowMessage(true), 800),
      setTimeout(() => setShowClosing(true), 2500),
      setTimeout(() => setShowButtons(true), 3500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative z-10">
      <div className="text-center max-w-lg">
        {/* Title */}
        <div className={`transition-all duration-700 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="font-handwritten text-4xl md:text-5xl text-foreground mb-8">
            A Kiss, From Far Away 🤍
          </h2>
        </div>

        {/* Main message */}
        <div className={`transition-all duration-700 delay-300 ${showMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="space-y-6 mb-10 text-foreground/80 font-gentle text-lg leading-relaxed">
            <p>
              If I were there,<br />
              this would probably be a shy smile first.
            </p>
            
            <p>
              Not rushed.<br />
              Not dramatic.<br />
              Just something soft and real.
            </p>
            
            <p>
              So this is my little Kiss Day way<br />
              of saying you're special to me,<br />
              and that I like what we have —<br />
              just the way it is.
            </p>
          </div>
        </div>

        {/* Closing */}
        <div className={`transition-all duration-700 ${showClosing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="font-handwritten text-2xl text-rose mb-6">
            Happy Kiss Day, Avni 💋🌸
          </p>
          
          <div className="text-muted-foreground font-gentle">
            <p className="text-lg italic mb-1">— Krish</p>
            <p className="text-sm">13 Feb</p>
          </div>
        </div>

        {/* Decorative element */}
        <div className={`my-10 flex justify-center gap-2 transition-all duration-500 ${showClosing ? 'opacity-60' : 'opacity-0'}`}>
          <span className="text-xl">🌸</span>
          <span className="text-lg">✨</span>
          <span className="text-xl">💕</span>
          <span className="text-lg">✨</span>
          <span className="text-xl">🌸</span>
        </div>

        {/* Buttons */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 ${showButtons ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <GentleButton
            onClick={() => setSmiled(true)}
            variant={smiled ? 'secondary' : 'primary'}
          >
            {smiled ? 'You smiled! 🥰' : 'That Made Me Smile 😊'}
          </GentleButton>
          
          <GentleButton onClick={onReplay} variant="secondary">
            Replay the Moment 💗
          </GentleButton>
        </div>

        {/* Extra message if smiled */}
        {smiled && (
          <p className="mt-8 font-gentle text-muted-foreground animate-fade-in-up">
            And that smile is all I ever wanted 💕
          </p>
        )}
      </div>
    </div>
  );
};

export default FinalMessageScreen;
