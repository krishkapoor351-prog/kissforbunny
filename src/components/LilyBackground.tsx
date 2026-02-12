const LilyBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top right lily cluster */}
      <div className="absolute -top-10 -right-10 opacity-20">
        <svg width="200" height="200" viewBox="0 0 200 200" className="animate-gentle-pulse">
          <g fill="none" stroke="hsl(330 50% 85%)" strokeWidth="1">
            {/* Lily petals */}
            <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(-30 100 100)" />
            <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(30 100 100)" />
            <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(90 100 100)" />
            <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(150 100 100)" />
            <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(210 100 100)" />
            <ellipse cx="100" cy="60" rx="25" ry="50" transform="rotate(270 100 100)" />
            <circle cx="100" cy="100" r="8" fill="hsl(45 80% 85%)" />
          </g>
        </svg>
      </div>

      {/* Bottom left lily */}
      <div className="absolute -bottom-20 -left-10 opacity-15 rotate-45">
        <svg width="180" height="180" viewBox="0 0 200 200" className="animate-gentle-pulse animation-delay-500">
          <g fill="none" stroke="hsl(330 40% 88%)" strokeWidth="1">
            <ellipse cx="100" cy="60" rx="22" ry="45" transform="rotate(-30 100 100)" />
            <ellipse cx="100" cy="60" rx="22" ry="45" transform="rotate(30 100 100)" />
            <ellipse cx="100" cy="60" rx="22" ry="45" transform="rotate(90 100 100)" />
            <ellipse cx="100" cy="60" rx="22" ry="45" transform="rotate(150 100 100)" />
            <ellipse cx="100" cy="60" rx="22" ry="45" transform="rotate(210 100 100)" />
            <ellipse cx="100" cy="60" rx="22" ry="45" transform="rotate(270 100 100)" />
            <circle cx="100" cy="100" r="6" fill="hsl(45 70% 88%)" />
          </g>
        </svg>
      </div>

      {/* Small accent lily - middle right */}
      <div className="absolute top-1/2 -right-5 opacity-10 -rotate-12">
        <svg width="120" height="120" viewBox="0 0 200 200" className="animate-gentle-pulse animation-delay-1000">
          <g fill="none" stroke="hsl(350 50% 90%)" strokeWidth="1">
            <ellipse cx="100" cy="60" rx="20" ry="40" transform="rotate(-30 100 100)" />
            <ellipse cx="100" cy="60" rx="20" ry="40" transform="rotate(30 100 100)" />
            <ellipse cx="100" cy="60" rx="20" ry="40" transform="rotate(90 100 100)" />
            <ellipse cx="100" cy="60" rx="20" ry="40" transform="rotate(150 100 100)" />
            <ellipse cx="100" cy="60" rx="20" ry="40" transform="rotate(210 100 100)" />
            <ellipse cx="100" cy="60" rx="20" ry="40" transform="rotate(270 100 100)" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default LilyBackground;
