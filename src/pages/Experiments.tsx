import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FlaskConical, Clock, Star } from 'lucide-react';

const experimentsData = [
  {
    id: 1,
    title: 'Phenolphthalein + NaOH പരീക്ഷണം',
    description: 'ആസിഡ്-ബേസ് സൂചികയുടെ നിറം മാറ്റം നിരീക്ഷിക്കുക',
    duration: '5 മിനിറ്റ്',
    difficulty: 'എളുപ്പം',
    icon: '🧪',
  },
  {
    id: 2,
    title: 'Litmus Paper ടെസ്റ്റ്',
    description: 'ലിറ്റ്മസ് പേപ്പർ ഉപയോഗിച്ച് ആസിഡ്-ബേസ് പരിശോധന',
    duration: '4 മിനിറ്റ്',
    difficulty: 'എളുപ്പം',
    icon: '📄',
  },
  {
    id: 3,
    title: 'നിർവീര്യവൽക്കരണ പ്രവർത്തനം',
    description: 'ആസിഡും ബേസും ചേരുമ്പോൾ എന്ത് സംഭവിക്കും?',
    duration: '7 മിനിറ്റ്',
    difficulty: 'മധ്യമം',
    icon: '⚗️',
  },
];

const Experiments: React.FC = () => {
  const navigate = useNavigate();
  const { classId, lessonId } = useParams();

  const handleExperimentSelect = (experimentId: number) => {
    navigate(`/experiment/${experimentId}`);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <Button
          variant="ghost"
          onClick={() => navigate(`/lessons/${classId}`)}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          പാഠങ്ങൾ
        </Button>

        <div className="text-center mb-10 animate-fade-in">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
            <FlaskConical className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            പരീക്ഷണങ്ങൾ
          </h1>
          <p className="text-muted-foreground">
            ചെയ്യാനുള്ള പരീക്ഷണം തിരഞ്ഞെടുക്കുക
          </p>
        </div>

        {/* Experiment Cards */}
        <div className="grid grid-cols-1 gap-4">
          {experimentsData.map((experiment, index) => (
            <button
              key={experiment.id}
              onClick={() => handleExperimentSelect(experiment.id)}
              className="lab-card text-left hover:scale-[1.01] transition-transform duration-300 animate-fade-in-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-warning/10 flex items-center justify-center text-3xl shrink-0">
                  {experiment.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                    {experiment.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {experiment.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {experiment.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {experiment.difficulty}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experiments;
