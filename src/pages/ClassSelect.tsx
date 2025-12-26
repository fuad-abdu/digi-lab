import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, GraduationCap } from 'lucide-react';

const classes = [
  { id: 7, label: 'ക്ലാസ് 7', description: 'അടിസ്ഥാന രസതന്ത്രം', icon: '🧪' },
  { id: 8, label: 'ക്ലാസ് 8', description: 'ഭൗതിക-രസതന്ത്രം', icon: '⚗️' },
  { id: 9, label: 'ക്ലാസ് 9', description: 'ആസിഡ്-ബേസ്', icon: '🔬' },
  { id: 10, label: 'ക്ലാസ് 10', description: 'വിപുലമായ പരീക്ഷണങ്ങൾ', icon: '🔭' },
];

const ClassSelect: React.FC = () => {
  const navigate = useNavigate();

  const handleClassSelect = (classId: number) => {
    navigate(`/lessons/${classId}`);
  };

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          മുഖപേജിലേക്ക്
        </Button>

        <div className="text-center mb-10 animate-fade-in">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            ക്ലാസ് തിരഞ്ഞെടുക്കുക
          </h1>
          <p className="text-muted-foreground">
            നിങ്ങളുടെ ക്ലാസ് തിരഞ്ഞെടുത്ത് പഠനം ആരംഭിക്കുക
          </p>
        </div>

        {/* Class Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {classes.map((cls, index) => (
            <button
              key={cls.id}
              onClick={() => handleClassSelect(cls.id)}
              className="lab-card text-left hover:scale-[1.02] transition-transform duration-300 animate-fade-in-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl group-hover:bg-primary/20 transition-colors">
                  {cls.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {cls.label}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {cls.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClassSelect;
