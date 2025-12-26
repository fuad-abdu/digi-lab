import React from 'react';
import { cn } from '@/lib/utils';
import { Check, Lock, Circle } from 'lucide-react';

interface Step {
  id: number;
  title: string;
  isCompleted: boolean;
  isCurrent: boolean;
  isLocked: boolean;
}

interface StepIndicatorProps {
  steps: Step[];
  className?: string;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ steps, className }) => {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center gap-3">
          {/* Step circle */}
          <div
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
              step.isCompleted && "bg-success text-success-foreground shadow-soft",
              step.isCurrent && "bg-primary text-primary-foreground animate-glow-pulse",
              step.isLocked && "bg-muted text-muted-foreground"
            )}
          >
            {step.isCompleted ? (
              <Check className="w-5 h-5" />
            ) : step.isLocked ? (
              <Lock className="w-4 h-4" />
            ) : (
              <Circle className="w-4 h-4" />
            )}
          </div>

          {/* Step title */}
          <span
            className={cn(
              "text-sm font-medium transition-all duration-300",
              step.isCompleted && "text-success",
              step.isCurrent && "text-primary font-semibold",
              step.isLocked && "text-muted-foreground"
            )}
          >
            {step.title}
          </span>

          {/* Connector line */}
          {index < steps.length - 1 && (
            <div
              className={cn(
                "absolute left-5 w-0.5 h-6 -translate-x-1/2",
                step.isCompleted ? "bg-success" : "bg-muted"
              )}
              style={{ top: `${(index + 1) * 52 + 40}px` }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default StepIndicator;
