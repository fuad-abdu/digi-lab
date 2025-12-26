import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FlaskConical, Sparkles, BookOpen, Microscope } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-16 h-16 rounded-full bg-primary/10 animate-bounce-soft" />
        <div className="absolute top-40 right-20 w-24 h-24 rounded-full bg-success/10 animate-bounce-soft" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-32 left-20 w-20 h-20 rounded-full bg-warning/10 animate-bounce-soft" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 right-10 w-12 h-12 rounded-full bg-primary/10 animate-bounce-soft" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Main Content */}
      <div className="lab-card max-w-lg w-full text-center animate-fade-in-up relative z-10">
        {/* Icon */}
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center animate-glow-pulse">
          <FlaskConical className="w-12 h-12 text-primary" />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-foreground mb-3">
          വിർച്വൽ സയൻസ് ലാബ്
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-muted-foreground mb-8">
          നേരിട്ട് ചെയ്തുപോലെ പഠിക്കാം! 🔬
        </p>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary">
            <Microscope className="w-6 h-6 text-primary" />
            <span className="text-xs text-muted-foreground">യഥാർത്ഥ പരീക്ഷണം</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary">
            <Sparkles className="w-6 h-6 text-warning" />
            <span className="text-xs text-muted-foreground">ഇന്ററാക്ടീവ്</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary">
            <BookOpen className="w-6 h-6 text-success" />
            <span className="text-xs text-muted-foreground">എളുപ്പം പഠിക്കാം</span>
          </div>
        </div>

        {/* Start Button */}
        <Button
          onClick={() => navigate('/class-select')}
          className="lab-button w-full text-lg py-6"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          പരീക്ഷണം തുടങ്ങാം
        </Button>
      </div>

      {/* Footer */}
      <p className="mt-8 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.5s' }}>
        SCERT Kerala | വിദ്യാഭ്യാസ ലാബ്
      </p>
    </div>
  );
};

export default Home;
