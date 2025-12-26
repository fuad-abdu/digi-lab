import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen, Beaker, Flame, Droplets, Zap } from 'lucide-react';

const lessonsData: Record<number, { id: number; title: string; icon: React.ReactNode; experiments: number }[]> = {
  7: [
    { id: 1, title: 'ദ്രാവകങ്ങൾ', icon: <Droplets className="w-6 h-6" />, experiments: 3 },
    { id: 2, title: 'താപം', icon: <Flame className="w-6 h-6" />, experiments: 2 },
  ],
  8: [
    { id: 1, title: 'രാസപ്രവർത്തനങ്ങൾ', icon: <Beaker className="w-6 h-6" />, experiments: 4 },
    { id: 2, title: 'വൈദ്യുതി', icon: <Zap className="w-6 h-6" />, experiments: 3 },
  ],
  9: [
    { id: 1, title: 'ആസിഡുകളും ബേസുകളും', icon: <Beaker className="w-6 h-6" />, experiments: 5 },
    { id: 2, title: 'രാസ സമവാക്യങ്ങൾ', icon: <BookOpen className="w-6 h-6" />, experiments: 4 },
  ],
  10: [
    { id: 1, title: 'ലോഹങ്ങളും അലോഹങ്ങളും', icon: <Beaker className="w-6 h-6" />, experiments: 6 },
    { id: 2, title: 'കാർബൺ സംയുക്തങ്ങൾ', icon: <BookOpen className="w-6 h-6" />, experiments: 5 },
  ],
};

const Lessons: React.FC = () => {
  const navigate = useNavigate();
  const { classId } = useParams<{ classId: string }>();
  const classNumber = parseInt(classId || '9');
  const lessons = lessonsData[classNumber] || lessonsData[9];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <Button
          variant="ghost"
          onClick={() => navigate('/class-select')}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          ക്ലാസ് തിരഞ്ഞെടുപ്പ്
        </Button>

        <div className="text-center mb-10 animate-fade-in">
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            ക്ലാസ് {classNumber}
          </span>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            പാഠങ്ങൾ
          </h1>
          <p className="text-muted-foreground">
            പഠിക്കാനുള്ള പാഠം തിരഞ്ഞെടുക്കുക
          </p>
        </div>

        {/* Lesson Cards */}
        <div className="grid grid-cols-1 gap-4">
          {lessons.map((lesson, index) => (
            <button
              key={lesson.id}
              onClick={() => navigate(`/experiments/${classNumber}/${lesson.id}`)}
              className="lab-card text-left hover:scale-[1.01] transition-transform duration-300 animate-fade-in-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {lesson.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {lesson.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {lesson.experiments} പരീക്ഷണങ്ങൾ
                    </p>
                  </div>
                </div>
                <div className="text-muted-foreground group-hover:text-primary transition-colors">
                  →
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Lessons;
