import { useState, useEffect } from 'react';

interface CuteMascotProps {
  isBlushing?: boolean;
  isLeaning?: boolean;
  showLily?: boolean;
}

const CuteMascot = ({ isBlushing = false, isLeaning = false, showLily = true }: CuteMascotProps) => {
  const [blushIntensity, setBlushIntensity] = useState(0.3);

  useEffect(() => {
    if (isBlushing) {
      const interval = setInterval(() => {
        setBlushIntensity(prev => 0.4 + Math.sin(Date.now() / 500) * 0.2);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isBlushing]);

  return (
    <div className={`relative transition-transform duration-500 ${isLeaning ? 'animate-shy-lean' : ''}`}>
      <svg
        width="200"
        height="220"
        viewBox="0 0 200 220"
        className="drop-shadow-lg"
      >
        {/* Body */}
        <ellipse
          cx="100"
          cy="160"
          rx="50"
          ry="45"
          fill="hsl(30 50% 96%)"
          stroke="hsl(30 40% 85%)"
          strokeWidth="2"
        />

        {/* Head */}
        <circle
          cx="100"
          cy="85"
          r="55"
          fill="hsl(30 50% 96%)"
          stroke="hsl(30 40% 85%)"
          strokeWidth="2"
        />

        {/* Ears */}
        <ellipse
          cx="55"
          cy="50"
          rx="18"
          ry="22"
          fill="hsl(30 50% 96%)"
          stroke="hsl(30 40% 85%)"
          strokeWidth="2"
        />
        <ellipse
          cx="55"
          cy="50"
          rx="10"
          ry="14"
          fill="hsl(350 60% 88%)"
        />
        <ellipse
          cx="145"
          cy="50"
          rx="18"
          ry="22"
          fill="hsl(30 50% 96%)"
          stroke="hsl(30 40% 85%)"
          strokeWidth="2"
        />
        <ellipse
          cx="145"
          cy="50"
          rx="10"
          ry="14"
          fill="hsl(350 60% 88%)"
        />

        {/* Blush circles */}
        <ellipse
          cx="60"
          cy="95"
          rx="15"
          ry="10"
          fill={`hsl(350 70% 85% / ${isBlushing ? blushIntensity + 0.3 : blushIntensity})`}
          className="transition-all duration-300"
        />
        <ellipse
          cx="140"
          cy="95"
          rx="15"
          ry="10"
          fill={`hsl(350 70% 85% / ${isBlushing ? blushIntensity + 0.3 : blushIntensity})`}
          className="transition-all duration-300"
        />

        {/* Eyes - shy/closed when blushing */}
        {isBlushing ? (
          <>
            <path
              d="M 75 80 Q 82 75 89 80"
              fill="none"
              stroke="hsl(350 30% 30%)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M 111 80 Q 118 75 125 80"
              fill="none"
              stroke="hsl(350 30% 30%)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="82" cy="78" r="8" fill="hsl(350 30% 20%)" />
            <circle cx="118" cy="78" r="8" fill="hsl(350 30% 20%)" />
            <circle cx="84" cy="76" r="3" fill="white" />
            <circle cx="120" cy="76" r="3" fill="white" />
          </>
        )}

        {/* Cute small mouth */}
        <path
          d="M 92 105 Q 100 112 108 105"
          fill="none"
          stroke="hsl(350 40% 50%)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Arms */}
        <ellipse
          cx="55"
          cy="155"
          rx="15"
          ry="25"
          fill="hsl(30 50% 96%)"
          stroke="hsl(30 40% 85%)"
          strokeWidth="2"
          transform="rotate(-15 55 155)"
        />
        <ellipse
          cx="145"
          cy="155"
          rx="15"
          ry="25"
          fill="hsl(30 50% 96%)"
          stroke="hsl(30 40% 85%)"
          strokeWidth="2"
          transform="rotate(15 145 155)"
        />
      </svg>

      {/* Lily flower next to mascot */}
      {showLily && (
        <div className="absolute -right-6 top-1/2 -translate-y-1/2">
          <svg width="60" height="80" viewBox="0 0 60 80" className="animate-gentle-pulse">
            {/* Stem */}
            <path
              d="M 30 80 Q 32 50 30 30"
              fill="none"
              stroke="hsl(120 30% 60%)"
              strokeWidth="2"
            />
            {/* Lily petals */}
            <ellipse cx="30" cy="25" rx="10" ry="20" fill="hsl(330 40% 95%)" stroke="hsl(330 30% 85%)" strokeWidth="1" transform="rotate(-30 30 25)" />
            <ellipse cx="30" cy="25" rx="10" ry="20" fill="hsl(330 40% 95%)" stroke="hsl(330 30% 85%)" strokeWidth="1" transform="rotate(30 30 25)" />
            <ellipse cx="30" cy="25" rx="10" ry="20" fill="hsl(330 40% 95%)" stroke="hsl(330 30% 85%)" strokeWidth="1" transform="rotate(90 30 25)" />
            <ellipse cx="30" cy="25" rx="10" ry="20" fill="hsl(330 40% 95%)" stroke="hsl(330 30% 85%)" strokeWidth="1" transform="rotate(150 30 25)" />
            {/* Center */}
            <circle cx="30" cy="25" r="5" fill="hsl(45 80% 80%)" />
          </svg>
        </div>
      )}
    </div>
  );
};

export default CuteMascot;
