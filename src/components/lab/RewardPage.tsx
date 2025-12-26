import React from 'react';
import { cn } from '@/lib/utils';
import { Star, Trophy, Home, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface RewardPageProps {
  score: number;
  totalQuestions: number;
  onGoHome: () => void;
  onRetry: () => void;
  className?: string;
}

const RewardPage: React.FC<RewardPageProps> = ({
  score,
  totalQuestions,
  onGoHome,
  onRetry,
  className,
}) => {
  const percentage = (score / totalQuestions) * 100;
  const isExcellent = percentage >= 80;
  const isGood = percentage >= 60 && percentage < 80;

  const getMessage = () => {
    if (isExcellent) return 'അസാധാരണം! നിങ്ങൾ ഒരു ശാസ്ത്രജ്ഞനാണ്! 🔬';
    if (isGood) return 'നല്ല ശ്രമം! കുറച്ചുകൂടി പഠിക്കൂ! 📚';
    return 'വീണ്ടും ശ്രമിക്കൂ! നിങ്ങൾക്ക് കഴിയും! 💪';
  };

  return (
    <div className={cn("max-w-2xl mx-auto p-6", className)}>
      <div className="lab-card text-center animate-scale-in">
        {/* Stars Animation */}
        <div className="relative h-32 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                "absolute w-10 h-10 animate-star-spin",
                i < Math.ceil(score / totalQuestions * 5)
                  ? "text-warning fill-warning"
                  : "text-muted"
              )}
              style={{
                left: `${15 + i * 17}%`,
                top: '40%',
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>

        {/* Trophy */}
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-warning/20 flex items-center justify-center">
          <Trophy className="w-12 h-12 text-warning" />
        </div>

        {/* Score */}
        <h2 className="text-3xl font-bold text-foreground mb-2">
          {score} / {totalQuestions}
        </h2>
        <p className="text-xl text-primary mb-6">{getMessage()}</p>

        {/* Progress Bar */}
        <div className="w-full max-w-xs mx-auto mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>പുരോഗതി</span>
            <span>{Math.round(percentage)}%</span>
          </div>
          <div className="w-full h-4 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-1000",
                isExcellent ? "bg-success" : isGood ? "bg-warning" : "bg-primary"
              )}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Badges */}
        {isExcellent && (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full mb-6 animate-bounce-soft">
            <Star className="w-5 h-5 text-success fill-success" />
            <span className="text-success font-semibold">പരീക്ഷണ വിദഗ്ധൻ!</span>
          </div>
        )}

        {/* Experiment Summary */}
        <div className="p-4 bg-secondary rounded-xl mb-8 text-left">
          <h3 className="font-semibold text-foreground mb-3">
            നിങ്ങൾ പഠിച്ചത്:
          </h3>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-success">✓</span>
              Phenolphthalein ഒരു ആസിഡ്-ബേസ് സൂചികയാണ്
            </li>
            <li className="flex items-start gap-2">
              <span className="text-success">✓</span>
              ക്ഷാരത്തിൽ Phenolphthalein പിങ്ക് നിറമാകുന്നു
            </li>
            <li className="flex items-start gap-2">
              <span className="text-success">✓</span>
              NaOH ഒരു ക്ഷാരമാണ്
            </li>
          </ul>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={onRetry} variant="outline" className="flex-1">
            <RotateCcw className="w-5 h-5 mr-2" />
            വീണ്ടും ചെയ്യുക
          </Button>
          <Button onClick={onGoHome} className="lab-button flex-1">
            <Home className="w-5 h-5 mr-2" />
            മറ്റ് പരീക്ഷണങ്ങൾ
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RewardPage;
