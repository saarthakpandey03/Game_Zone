import { useState } from 'react';
import { BackgroundEffects } from './BackgroundEffects';
import { LevelSelection } from './LevelSelection';
import { QuizGame } from './QuizGame';
import { Button } from '@/components/ui/button';
import { Leaf, Trophy, Target, Sparkles } from 'lucide-react';
import { useGameState } from '../hooks/useGameState';
import heroImage from '../assets/eco-quiz-hero.jpg';

type GameView = 'home' | 'levels' | 'quiz';

export const EcoQuizMaster = () => {
  const [currentView, setCurrentView] = useState<GameView>('home');
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const { gameState } = useGameState();

  const handlePlay = () => {
    setCurrentView('levels');
  };

  const handleSelectLevel = (level: number) => {
    setSelectedLevel(level);
    setCurrentView('quiz');
  };

  const handleBackToLevels = () => {
    setCurrentView('levels');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  if (currentView === 'quiz') {
    return (
      <>
        <BackgroundEffects />
        <QuizGame 
          level={selectedLevel} 
          onBack={handleBackToLevels}
          onComplete={handleBackToLevels}
        />
      </>
    );
  }

  if (currentView === 'levels') {
    return (
      <>
        <BackgroundEffects />
        <LevelSelection 
          onSelectLevel={handleSelectLevel}
          onBack={handleBackToHome}
        />
      </>
    );
  }

  return (
    <>
      <BackgroundEffects />
      {/* Hero Background Image */}
      <div 
        className="fixed inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      <div className="min-h-screen flex items-center justify-center relative z-10">
        <div className="text-center space-y-8 px-4 max-w-4xl mx-auto">
          {/* Logo and Title */}
          <div className="space-y-4 animate-bounce-in">
            <div className="flex justify-center">
              <div className="relative">
                <Leaf className="w-24 h-24 text-primary animate-pulse-glow" />
                <Sparkles className="w-8 h-8 text-primary absolute -top-2 -right-2 animate-float" />
              </div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-game font-bold gradient-text">
              ECO QUIZ MASTER
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground font-medium">
              Test your environmental knowledge and become an eco champion!
            </p>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-8 md:gap-12 animate-slide-up">
            <div className="text-center">
              <div className="flex items-center justify-center gap-x-2 mb-2">
      <Trophy className="w-6 h-6 text-yellow-500" />
                <span className="text-2xl font-bold text-yellow-500">
                  {gameState.completedLevels.length}
                </span>
              </div>
              
              <p className="text-muted-foreground">Levels Completed</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Target className="w-6 h-6 text-primary mr-2" />
                <span className="text-2xl font-bold text-primary">
                  {gameState.unlockedLevels.length}
                </span>
              </div>
              <p className="text-muted-foreground">Levels Unlocked</p>
            </div>
          </div>

          {/* Play Button */}
          <div className="space-y-4 animate-scale-in">
            <Button 
              onClick={handlePlay}
              size="lg"
              className="px-12 py-6 text-xl font-semibold  hover:scale-105 transition-all duration-300 shadow-elevated glow-effect"
            >
              <Leaf className="w-6 h-6 mr-3" />
              START PLAYING
            </Button>
            
            <p className="text-sm text-muted-foreground">
              Answer 7 out of 10 questions correctly to unlock the next level!
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 animate-slide-up">
            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 shadow-card">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">15 Challenging Levels</h3>
                <p className="text-muted-foreground text-sm">
                  Progress through increasingly difficult environmental topics
                </p>
              </div>
            </div>

            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 shadow-card">
  <div className="text-center">
    <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-3">
      <Trophy className="w-6 h-6 text-yellow-500" />
    </div>
    <h3 className="font-semibold-primary text-lg mb-2">Achievement System</h3>
    <p className="text-muted-foreground text-sm">
      Unlock new levels by mastering environmental knowledge
    </p>
  </div>
</div>


            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 shadow-card">
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
               <div className="flex flex-col items-center text-center">
  <h3 className=" font-semibold text-lg mb-1">
    Interactive Learning
  </h3>
  <p className="text-muted-foreground text-sm">
    Learn with detailed explanations for every question
  </p>
</div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};