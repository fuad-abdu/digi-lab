import React, { useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import Beaker from './Beaker';
import Dropper from './Dropper';
import StepIndicator from './StepIndicator';
import { Button } from '@/components/ui/button';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

interface ExperimentLabProps {
  onComplete: () => void;
  className?: string;
}

type LiquidColor = 'clear' | 'light-pink' | 'pink';

const ExperimentLab: React.FC<ExperimentLabProps> = ({ onComplete, className }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [liquidColor, setLiquidColor] = useState<LiquidColor>('clear');
  const [isDroppingPhenol, setIsDroppingPhenol] = useState(false);
  const [isDroppingNaCl, setIsDroppingNaCl] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [showRipple, setShowRipple] = useState(false);
  const [showBubbles, setShowBubbles] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const steps = [
    { id: 1, title: 'Phenolphthalein ചേർക്കുക', isCompleted: currentStep > 0, isCurrent: currentStep === 0, isLocked: false },
    { id: 2, title: 'NaOH ലായനി ചേർക്കുക', isCompleted: currentStep > 1, isCurrent: currentStep === 1, isLocked: currentStep < 1 },
    { id: 3, title: 'കുലുക്കുക', isCompleted: currentStep > 2, isCurrent: currentStep === 2, isLocked: currentStep < 2 },
  ];

  const showWrongOrderMessage = () => {
    toast.error('ആദ്യം ശരിയായ ഘട്ടം പൂർത്തിയാക്കൂ 😊', {
      description: 'ഓരോ ഘട്ടവും ക്രമത്തിൽ ചെയ്യണം',
      duration: 2000,
    });
  };

  const handlePhenolClick = useCallback(() => {
    if (currentStep !== 0) {
      showWrongOrderMessage();
      return;
    }

    setIsDroppingPhenol(true);
    
    setTimeout(() => {
      setShowRipple(true);
      setTimeout(() => setShowRipple(false), 1000);
    }, 600);

    setTimeout(() => {
      setIsDroppingPhenol(false);
      setCurrentStep(1);
      toast.success('Phenolphthalein ചേർത്തു! 👍', { duration: 1500 });
    }, 1000);
  }, [currentStep]);

  const handleNaClClick = useCallback(() => {
    if (currentStep !== 1) {
      showWrongOrderMessage();
      return;
    }

    setIsDroppingNaCl(true);
    
    setTimeout(() => {
      setShowRipple(true);
      setTimeout(() => setShowRipple(false), 1000);
    }, 600);

    setTimeout(() => {
      setIsDroppingNaCl(false);
      setCurrentStep(2);
      toast.success('NaOH ലായനി ചേർത്തു! 👍', { duration: 1500 });
    }, 1000);
  }, [currentStep]);

  const handleShake = useCallback(() => {
    if (currentStep !== 2) {
      showWrongOrderMessage();
      return;
    }

    setIsShaking(true);
    setShowBubbles(true);

    // Start color change after shake begins
    setTimeout(() => {
      setLiquidColor('light-pink');
    }, 300);

    setTimeout(() => {
      setLiquidColor('pink');
    }, 1500);

    setTimeout(() => {
      setIsShaking(false);
      setShowBubbles(false);
      setCurrentStep(3);
    }, 2500);

    setTimeout(() => {
      setShowResult(true);
    }, 3000);
  }, [currentStep]);

  const handleReset = () => {
    setCurrentStep(0);
    setLiquidColor('clear');
    setShowResult(false);
    setShowRipple(false);
    setShowBubbles(false);
  };

  return (
    <div className={cn("flex flex-col items-center gap-8 p-6", className)}>
      {/* Title */}
      <div className="text-center animate-fade-in">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Phenolphthalein + NaOH പരീക്ഷണം
        </h2>
        <p className="text-muted-foreground">
          ഓരോ ഘട്ടവും ക്രമത്തിൽ ചെയ്യുക
        </p>
      </div>

      {/* Lab Area */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-16 w-full max-w-4xl">
        {/* Steps */}
        <div className="lab-card p-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-lg font-semibold mb-4 text-foreground">പരീക്ഷണ ഘട്ടങ്ങൾ</h3>
          <StepIndicator steps={steps} />
        </div>

        {/* Lab Equipment */}
        <div className="flex-1 flex flex-col items-center gap-8">
          {/* Droppers */}
          <div className="flex gap-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Dropper
              label="Phenolphthalein"
              color="hsl(280, 60%, 70%)"
              isActive={currentStep === 0}
              isDropping={isDroppingPhenol}
              onClick={handlePhenolClick}
              disabled={currentStep !== 0}
            />
            <Dropper
              label="NaOH ലായനി"
              color="hsl(200, 60%, 80%)"
              isActive={currentStep === 1}
              isDropping={isDroppingNaCl}
              onClick={handleNaClClick}
              disabled={currentStep !== 1}
            />
          </div>

          {/* Beaker */}
          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Beaker
              liquidColor={liquidColor}
              isShaking={isShaking}
              showRipple={showRipple}
              showBubbles={showBubbles}
            />
          </div>

          {/* Shake Button */}
          {currentStep === 2 && !showResult && (
            <Button
              onClick={handleShake}
              className="lab-button animate-bounce-soft"
              size="lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              കുലുക്കുക
            </Button>
          )}

          {/* Reset Button */}
          {currentStep > 0 && !showResult && (
            <Button
              onClick={handleReset}
              variant="outline"
              size="sm"
              className="text-muted-foreground"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              വീണ്ടും തുടങ്ങുക
            </Button>
          )}
        </div>
      </div>

      {/* Result */}
      {showResult && (
        <div className="lab-card text-center max-w-lg animate-scale-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-warning" />
            <h3 className="text-xl font-bold text-foreground">
              നിങ്ങൾ ശ്രദ്ധിച്ചോ? നിറം മാറി!
            </h3>
            <Sparkles className="w-6 h-6 text-warning" />
          </div>
          <p className="text-muted-foreground mb-6">
            ലായനിയുടെ നിറം സുതാര്യത്തിൽ നിന്ന് പിങ്ക് ആയി മാറി.
          </p>
          <Button onClick={onComplete} className="lab-button">
            കാരണം അറിയാൻ
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default ExperimentLab;
