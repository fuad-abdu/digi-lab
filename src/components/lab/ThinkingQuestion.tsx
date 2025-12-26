import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { HelpCircle, ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface ThinkingQuestionProps {
  onContinue: () => void;
  className?: string;
}

const ThinkingQuestion: React.FC<ThinkingQuestionProps> = ({ onContinue, className }) => {
  const [answer, setAnswer] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (answer.trim()) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className={cn("max-w-2xl mx-auto p-6", className)}>
      <div className="lab-card animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
            <HelpCircle className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            ചിന്തിക്കൂ! 🤔
          </h2>
        </div>

        {/* Question */}
        <div className="p-6 bg-secondary rounded-xl mb-6">
          <p className="text-lg text-foreground font-medium leading-relaxed">
            ഈ പരീക്ഷണത്തിൽ നിങ്ങൾ എന്താണ് കണ്ടത്?
            <br />
            <span className="text-muted-foreground text-base">
              ലായനിയുടെ നിറം മാറിയത് എങ്ങനെയാണ് സംഭവിച്ചത്?
            </span>
          </p>
        </div>

        {!isSubmitted ? (
          <>
            {/* Answer Input */}
            <div className="mb-6">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                നിങ്ങളുടെ ഉത്തരം എഴുതുക:
              </label>
              <Textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="ഉദാഹരണം: ലായനിയുടെ നിറം സുതാര്യത്തിൽ നിന്ന് പിങ്ക് ആയി..."
                className="min-h-[100px] text-base"
              />
            </div>

            <div className="flex gap-4">
              <Button
                onClick={handleSubmit}
                disabled={!answer.trim()}
                className="lab-button flex-1"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                സമർപ്പിക്കുക
              </Button>
              <Button
                onClick={onContinue}
                variant="outline"
                className="flex-1"
              >
                ക്വിസിലേക്ക്
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </>
        ) : (
          <div className="animate-scale-in">
            <div className="p-4 bg-success/10 border border-success/30 rounded-xl mb-6">
              <p className="text-success font-medium mb-2">
                നല്ല ശ്രമം! 🌟
              </p>
              <p className="text-foreground">
                നിങ്ങളുടെ ഉത്തരം: "{answer}"
              </p>
            </div>

            <div className="p-4 bg-accent rounded-xl mb-6">
              <p className="text-accent-foreground font-medium mb-2">
                ശരിയായ ഉത്തരം:
              </p>
              <p className="text-foreground">
                NaOH ഒരു ക്ഷാരമാണ്. Phenolphthalein ക്ഷാരത്തിൽ പിങ്ക് നിറമാകുന്നു. 
                അതുകൊണ്ട് ലായനി സുതാര്യത്തിൽ നിന്ന് പിങ്ക് ആയി മാറി.
              </p>
            </div>

            <Button onClick={onContinue} className="lab-button w-full">
              ക്വിസ് എഴുതാം
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThinkingQuestion;
