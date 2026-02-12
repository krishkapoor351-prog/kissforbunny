import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface KissAnimationProps {
  isActive: boolean;
  onComplete?: () => void;
}

const KissAnimation = ({ isActive, onComplete }: KissAnimationProps) => {
  const [showMwah, setShowMwah] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  useEffect(() => {
    if (isActive) {
      const mwahTimer = setTimeout(() => setShowMwah(true), 300);
      const heartTimer = setTimeout(() => setShowHeart(true), 500);
      const completeTimer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 2000);

      return () => {
        clearTimeout(mwahTimer);
        clearTimeout(heartTimer);
        clearTimeout(completeTimer);
      };
    } else {
      setShowMwah(false);
      setShowHeart(false);
    }
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
      {/* Mwah text */}
      {showMwah && (
        <div className="absolute top-1/3 animate-mwah">
          <span className="font-handwritten text-4xl text-rose italic">
            mwah~
          </span>
        </div>
      )}

      {/* Floating heart */}
      {showHeart && (
        <div className="absolute top-1/2 animate-heart-float">
          <Heart
            size={32}
            className="text-heart-pink fill-heart-pink"
          />
        </div>
      )}
    </div>
  );
};

export default KissAnimation;
