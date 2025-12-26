import React from 'react';
import { cn } from '@/lib/utils';
import { Lightbulb, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ExplanationCardProps {
  onContinue: () => void;
  className?: string;
}

const ExplanationCard: React.FC<ExplanationCardProps> = ({ onContinue, className }) => {
  return (
    <div className={cn("max-w-2xl mx-auto p-6", className)}>
      <div className="lab-card animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-warning/20 flex items-center justify-center">
            <Lightbulb className="w-6 h-6 text-warning" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            എന്തുകൊണ്ട് ഇങ്ങനെ സംഭവിച്ചു?
          </h2>
        </div>

        {/* Explanation */}
        <div className="space-y-4 mb-8">
          <div className="p-4 bg-secondary rounded-xl">
            <h3 className="font-semibold text-secondary-foreground mb-2">
              Phenolphthalein എന്താണ്?
            </h3>
            <p className="text-foreground leading-relaxed">
              Phenolphthalein ഒരു <span className="font-semibold text-primary">സൂചിക (Indicator)</span> ആണ്. 
              ഇത് ആസിഡിക്, ക്ഷാര സ്വഭാവം തിരിച്ചറിയാൻ സഹായിക്കുന്നു.
            </p>
          </div>

          <div className="p-4 bg-accent rounded-xl">
            <h3 className="font-semibold text-accent-foreground mb-2">
              നിറം മാറിയത് എന്തുകൊണ്ട്?
            </h3>
            <p className="text-foreground leading-relaxed">
              NaOH (സോഡിയം ഹൈഡ്രോക്‌സൈഡ്) ഒരു <span className="font-semibold text-primary">ക്ഷാരം (Base)</span> ആണ്. 
              ക്ഷാര സ്വഭാവം കാണുമ്പോൾ Phenolphthalein <span className="font-semibold text-lab-liquid-pink">പിങ്ക് നിറം</span> ആകുന്നു.
            </p>
          </div>

          <div className="p-4 bg-muted rounded-xl border-l-4 border-primary">
            <h3 className="font-semibold text-foreground mb-2">
              ഓർക്കുക! 📝
            </h3>
            <ul className="text-muted-foreground space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-success font-bold">•</span>
                <span>ക്ഷാരത്തിൽ → <span className="text-lab-liquid-pink font-semibold">പിങ്ക്</span></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-muted-foreground font-bold">•</span>
                <span>ആസിഡിൽ → <span className="font-semibold">നിറമില്ല (സുതാര്യം)</span></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>നിഷ്പക്ഷത്തിൽ → <span className="font-semibold">നിറമില്ല</span></span>
              </li>
            </ul>
          </div>
        </div>

        {/* Continue Button */}
        <Button onClick={onContinue} className="lab-button w-full">
          ഒരു ചോദ്യത്തിന് ഉത്തരം പറയാം
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default ExplanationCard;
