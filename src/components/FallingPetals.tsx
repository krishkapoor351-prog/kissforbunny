import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
}

interface FallingPetalsProps {
  isActive: boolean;
}

const FallingPetals = ({ isActive }: FallingPetalsProps) => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (isActive) {
      const newPetals: Petal[] = Array.from({ length: 20 }, (_, i) => ({
        id: Date.now() + i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 5 + Math.random() * 3,
        size: 10 + Math.random() * 15,
        rotation: Math.random() * 360,
      }));
      setPetals(prev => [...prev, ...newPetals]);

      // Clean up old petals after animation
      const cleanup = setTimeout(() => {
        setPetals(prev => prev.slice(-20));
      }, 8000);

      return () => clearTimeout(cleanup);
    }
  }, [isActive]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-petal-fall"
          style={{
            left: `${petal.left}%`,
            top: '-20px',
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.5}
            viewBox="0 0 20 30"
            style={{ transform: `rotate(${petal.rotation}deg)` }}
          >
            <ellipse
              cx="10"
              cy="15"
              rx="8"
              ry="12"
              fill="hsl(330 50% 93%)"
              stroke="hsl(330 40% 88%)"
              strokeWidth="0.5"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default FallingPetals;
