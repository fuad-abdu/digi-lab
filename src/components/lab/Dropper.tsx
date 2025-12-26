import React from 'react';
import { cn } from '@/lib/utils';

interface DropperProps {
  label: string;
  color: string;
  isActive?: boolean;
  isDropping?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const Dropper: React.FC<DropperProps> = ({
  label,
  color,
  isActive = false,
  isDropping = false,
  onClick,
  disabled = false,
  className,
}) => {
  return (
    <div className={cn("relative flex flex-col items-center gap-2", className)}>
      {/* Label */}
      <div className="bg-card px-3 py-1 rounded-full text-sm font-medium text-foreground shadow-soft whitespace-nowrap">
        {label}
      </div>

      {/* Dropper */}
      <button
        onClick={onClick}
        disabled={disabled}
        className={cn(
          "relative transition-all duration-300 cursor-pointer group",
          disabled && "opacity-50 cursor-not-allowed",
          isActive && "animate-glow-pulse"
        )}
      >
        <svg viewBox="0 0 40 100" className="w-12 h-24">
          {/* Rubber bulb */}
          <ellipse
            cx="20"
            cy="15"
            rx="12"
            ry="12"
            className={cn(
              "transition-all duration-200",
              disabled ? "fill-muted" : "fill-lab-dropper group-hover:fill-warning"
            )}
          />
          
          {/* Glass tube */}
          <rect
            x="15"
            y="25"
            width="10"
            height="50"
            rx="2"
            fill="hsl(var(--lab-glass))"
            stroke="hsl(var(--lab-beaker))"
            strokeWidth="1"
          />
          
          {/* Liquid inside dropper */}
          <rect
            x="16"
            y="30"
            width="8"
            height="40"
            rx="1"
            fill={color}
            opacity="0.8"
          />
          
          {/* Tip */}
          <path
            d="M18 75 L20 85 L22 75"
            fill="hsl(var(--lab-glass))"
            stroke="hsl(var(--lab-beaker))"
            strokeWidth="1"
          />
          
          {/* Glass reflection */}
          <rect
            x="17"
            y="30"
            width="2"
            height="35"
            fill="white"
            opacity="0.4"
            rx="1"
          />
        </svg>

        {/* Falling drop */}
        {isDropping && (
          <div
            className="absolute left-1/2 -translate-x-1/2 top-[85%] w-3 h-4 rounded-full animate-drop-fall"
            style={{ backgroundColor: color }}
          />
        )}
      </button>
    </div>
  );
};

export default Dropper;
