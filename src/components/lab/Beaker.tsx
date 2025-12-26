import React from 'react';
import { cn } from '@/lib/utils';

interface BeakerProps {
  liquidColor: 'clear' | 'light-pink' | 'pink';
  isShaking?: boolean;
  showRipple?: boolean;
  showBubbles?: boolean;
  className?: string;
}

const Beaker: React.FC<BeakerProps> = ({
  liquidColor,
  isShaking = false,
  showRipple = false,
  showBubbles = false,
  className,
}) => {
  const getLiquidColorClass = () => {
    switch (liquidColor) {
      case 'clear':
        return 'bg-lab-liquid-clear';
      case 'light-pink':
        return 'bg-pink-200';
      case 'pink':
        return 'bg-lab-liquid-pink';
      default:
        return 'bg-lab-liquid-clear';
    }
  };

  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      {/* Label */}
      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-card px-3 py-1 rounded-full text-sm font-medium text-foreground shadow-soft whitespace-nowrap">
        ബീക്കർ
      </div>

      {/* Beaker Container */}
      <div
        className={cn(
          "relative w-32 h-40 transition-all duration-300",
          isShaking && "animate-shake"
        )}
      >
        {/* Beaker Glass */}
        <svg viewBox="0 0 100 130" className="w-full h-full">
          {/* Beaker outline */}
          <path
            d="M15 10 L15 100 Q15 115 30 115 L70 115 Q85 115 85 100 L85 10"
            fill="none"
            stroke="hsl(var(--lab-beaker))"
            strokeWidth="3"
            strokeLinecap="round"
          />
          
          {/* Beaker rim */}
          <path
            d="M10 10 L15 10 M85 10 L90 10"
            fill="none"
            stroke="hsl(var(--lab-beaker))"
            strokeWidth="3"
            strokeLinecap="round"
          />
          
          {/* Measurement lines */}
          <line x1="18" y1="35" x2="25" y2="35" stroke="hsl(var(--muted-foreground))" strokeWidth="1" opacity="0.5" />
          <line x1="18" y1="55" x2="25" y2="55" stroke="hsl(var(--muted-foreground))" strokeWidth="1" opacity="0.5" />
          <line x1="18" y1="75" x2="25" y2="75" stroke="hsl(var(--muted-foreground))" strokeWidth="1" opacity="0.5" />

          {/* Liquid */}
          <clipPath id="beakerClip">
            <path d="M17 15 L17 100 Q17 113 30 113 L70 113 Q83 113 83 100 L83 15 Z" />
          </clipPath>
          
          <g clipPath="url(#beakerClip)">
            <rect
              x="17"
              y="40"
              width="66"
              height="75"
              className={cn(
                "transition-all duration-[2000ms] ease-in-out",
                getLiquidColorClass()
              )}
              style={{
                fill: liquidColor === 'clear' 
                  ? 'hsl(200 60% 95%)' 
                  : liquidColor === 'light-pink'
                  ? 'hsl(340 80% 85%)'
                  : 'hsl(340 80% 75%)',
              }}
            />
            
            {/* Liquid surface highlight */}
            <ellipse
              cx="50"
              cy="42"
              rx="30"
              ry="4"
              fill="white"
              opacity="0.3"
            />
          </g>

          {/* Glass reflection */}
          <line
            x1="22"
            y1="20"
            x2="22"
            y2="95"
            stroke="white"
            strokeWidth="2"
            opacity="0.4"
          />
        </svg>

        {/* Ripple effect */}
        {showRipple && (
          <div className="absolute top-[32%] left-1/2 -translate-x-1/2">
            <div className="w-8 h-2 bg-primary/30 rounded-full animate-ripple" />
          </div>
        )}

        {/* Bubbles */}
        {showBubbles && (
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute bottom-8 w-2 h-2 bg-white/50 rounded-full animate-bubble"
                style={{
                  left: `${30 + i * 10}%`,
                  animationDelay: `${i * 0.3}s`,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Beaker;
