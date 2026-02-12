import { ReactNode } from 'react';

interface GentleButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const GentleButton = ({ children, onClick, variant = 'primary', className = '' }: GentleButtonProps) => {
  const baseStyles = "px-8 py-4 rounded-full font-gentle font-medium text-lg transition-all duration-300 shadow-md hover:shadow-lg active:scale-95";
  
  const variants = {
    primary: "bg-blush text-foreground hover:bg-blush-dark animate-blush-glow",
    secondary: "bg-cream text-foreground hover:bg-cream-dark border border-blush/30",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default GentleButton;
