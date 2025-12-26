import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';
import ExperimentLab from '@/components/lab/ExperimentLab';
import ExplanationCard from '@/components/lab/ExplanationCard';
import ThinkingQuestion from '@/components/lab/ThinkingQuestion';
import Quiz from '@/components/lab/Quiz';
import RewardPage from '@/components/lab/RewardPage';

type Phase = 'experiment' | 'explanation' | 'thinking' | 'quiz' | 'reward';

const ExperimentPage: React.FC = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('experiment');
  const [quizScore, setQuizScore] = useState(0);

  const handleQuizComplete = (score: number) => {
    setQuizScore(score);
    setPhase('reward');
  };

  const handleRetry = () => {
    setPhase('experiment');
    setQuizScore(0);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/experiments/9/1')}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            പരീക്ഷണങ്ങൾ
          </Button>

          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-muted-foreground hover:text-foreground"
          >
            <Home className="w-4 h-4 mr-2" />
            മുഖപേജ്
          </Button>
        </div>

        {/* Phase Content */}
        {phase === 'experiment' && (
          <ExperimentLab onComplete={() => setPhase('explanation')} />
        )}

        {phase === 'explanation' && (
          <ExplanationCard onContinue={() => setPhase('thinking')} />
        )}

        {phase === 'thinking' && (
          <ThinkingQuestion onContinue={() => setPhase('quiz')} />
        )}

        {phase === 'quiz' && (
          <Quiz onComplete={handleQuizComplete} />
        )}

        {phase === 'reward' && (
          <RewardPage
            score={quizScore}
            totalQuestions={3}
            onGoHome={() => navigate('/')}
            onRetry={handleRetry}
          />
        )}
      </div>
    </div>
  );
};

export default ExperimentPage;
