import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle, ArrowRight, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
}

interface QuizProps {
  onComplete: (score: number) => void;
  className?: string;
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Phenolphthalein എന്താണ്?',
    options: ['ഒരു ആസിഡ്', 'ഒരു സൂചിക (Indicator)', 'ഒരു ക്ഷാരം', 'ഒരു ലവണം'],
    correctIndex: 1,
    hint: 'ഇത് നിറം മാറ്റത്തിലൂടെ ആസിഡ്-ക്ഷാര സ്വഭാവം കാണിക്കുന്നു.',
  },
  {
    id: 2,
    question: 'ക്ഷാരത്തിൽ Phenolphthalein ഏത് നിറമാകും?',
    options: ['മഞ്ഞ', 'നീല', 'പിങ്ക്', 'പച്ച'],
    correctIndex: 2,
    hint: 'ഈ പരീക്ഷണത്തിൽ നിങ്ങൾ കണ്ട നിറം ഓർക്കൂ!',
  },
  {
    id: 3,
    question: 'NaOH എന്തിന്റെ ഉദാഹരണമാണ്?',
    options: ['ആസിഡ്', 'ക്ഷാരം', 'ലവണം', 'ജലം'],
    correctIndex: 1,
    hint: 'ഇത് Phenolphthalein-ന്റെ നിറം മാറ്റി.',
  },
];

const Quiz: React.FC<QuizProps> = ({ onComplete, className }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const question = quizQuestions[currentQuestion];
  const isCorrect = selectedOption === question.correctIndex;

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    setShowHint(false);
    
    if (index === question.correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowHint(false);
    } else {
      onComplete(score + (isCorrect ? 1 : 0));
    }
  };

  return (
    <div className={cn("max-w-2xl mx-auto p-6", className)}>
      <div className="lab-card animate-fade-in-up">
        {/* Progress */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm text-muted-foreground">
            ചോദ്യം {currentQuestion + 1} / {quizQuestions.length}
          </span>
          <span className="text-sm font-medium text-success">
            സ്കോർ: {score}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-muted rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 rounded-full"
            style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>

        {/* Question */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            {question.question}
          </h3>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionClick(index)}
                disabled={isAnswered}
                className={cn(
                  "w-full p-4 rounded-xl text-left transition-all duration-300 border-2",
                  !isAnswered && "hover:bg-secondary hover:border-primary cursor-pointer",
                  isAnswered && index === question.correctIndex && "bg-success/10 border-success",
                  isAnswered && selectedOption === index && index !== question.correctIndex && "bg-destructive/10 border-destructive",
                  !isAnswered && "bg-card border-border"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{option}</span>
                  {isAnswered && index === question.correctIndex && (
                    <CheckCircle2 className="w-5 h-5 text-success animate-scale-in" />
                  )}
                  {isAnswered && selectedOption === index && index !== question.correctIndex && (
                    <XCircle className="w-5 h-5 text-destructive animate-scale-in" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Hint */}
        {!isAnswered && (
          <button
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
          >
            <HelpCircle className="w-4 h-4" />
            {showHint ? 'സൂചന മറയ്ക്കുക' : 'സൂചന വേണോ?'}
          </button>
        )}

        {showHint && !isAnswered && (
          <div className="p-3 bg-warning/10 border border-warning/30 rounded-lg mb-4 animate-fade-in">
            <p className="text-sm text-warning">💡 {question.hint}</p>
          </div>
        )}

        {/* Feedback */}
        {isAnswered && (
          <div
            className={cn(
              "p-4 rounded-xl mb-6 animate-fade-in",
              isCorrect ? "bg-success/10 border border-success/30" : "bg-destructive/10 border border-destructive/30"
            )}
          >
            <p className={cn("font-medium", isCorrect ? "text-success" : "text-destructive")}>
              {isCorrect ? '🎉 ശരിയാണ്!' : '❌ തെറ്റ്! വീണ്ടും ശ്രമിക്കൂ.'}
            </p>
            {!isCorrect && (
              <p className="text-sm text-muted-foreground mt-1">
                ശരിയായ ഉത്തരം: {question.options[question.correctIndex]}
              </p>
            )}
          </div>
        )}

        {/* Next Button */}
        {isAnswered && (
          <Button onClick={handleNext} className="lab-button w-full animate-fade-in">
            {currentQuestion < quizQuestions.length - 1 ? (
              <>
                അടുത്ത ചോദ്യം
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            ) : (
              <>
                ഫലം കാണുക
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
