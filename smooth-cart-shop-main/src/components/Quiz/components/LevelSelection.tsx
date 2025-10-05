import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Lock, CheckCircle, Star, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGameState } from '../hooks/useGameState';
import { allQuizLevels } from '../data/quizData';

interface LevelSelectionProps {
  onSelectLevel: (level: number) => void;
  onBack: () => void;
}

export const LevelSelection = ({ onSelectLevel, onBack }: LevelSelectionProps) => {
  const { isLevelUnlocked, isLevelCompleted } = useGameState();

  const getLevelIcon = (levelId: number) => {
    if (isLevelCompleted(levelId)) {
      return <CheckCircle className="w-6 h-6 text-success" />;
    }
    if (isLevelUnlocked(levelId)) {
      return <Star className="w-6 h-6 text-primary" />;
    }
    return <Lock className="w-6 h-6 text-muted-foreground" />;
  };

  const getLevelStatus = (levelId: number) => {
    if (isLevelCompleted(levelId)) return 'completed';
    if (isLevelUnlocked(levelId)) return 'unlocked';
    return 'locked';
  };

  return (
    <div className="min-h-screen relative z-10 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-slide-up">
          <Button 
  onClick={onBack}
  size="lg"
  className="group flex items-center gap-2 px-8 border border-green-500 text-green-500 
             bg-transparent hover:bg-green-500 hover:text-black transition-colors rounded-lg"
>
  <ArrowLeft className="w-5 h-5" />
  <span>Back to Home</span>
</Button>

          
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-game font-bold gradient-text">
              SELECT LEVEL
            </h1>
            <p className="text-muted-foreground mt-2">
              Choose your environmental challenge
            </p>
          </div>
          
          <div className="w-32" /> {/* Spacer for centering */}
        </div>

        {/* Progress Overview */}
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-border/50 shadow-card animate-bounce-in">
          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-">
                {allQuizLevels.filter(level => isLevelCompleted(level.id)).length}/15
              </div>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
            
            <div className="text-center">
              <Star className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">
                {allQuizLevels.filter(level => isLevelUnlocked(level.id)).length}/15
              </div>
              <p className="text-sm text-muted-foreground">Unlocked</p>
            </div>
          </div>
        </div>

        {/* Level Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allQuizLevels.map((level, index) => {
            const status = getLevelStatus(level.id);
            const isClickable = status !== 'locked';

            return (
              <Card
                key={level.id}
                className={cn(
                  "group cursor-pointer transition-all duration-300 relative overflow-hidden",
                  "bg-card/50 backdrop-blur-sm border border-border/50 shadow-card",
                  "animate-scale-in",
                  isClickable && "hover:scale-105 hover:shadow-elevated",
                  status === 'completed' && "ring-2 ring-success/50",
                  status === 'unlocked' && "ring-2 ring-primary/50",
                  status === 'locked' && "opacity-60"
                )}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => isClickable && onSelectLevel(level.id)}
              >
                <CardContent className="p-6">
                  {/* Level Number & Status */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-2xl font-game font-bold text-primary">
                      LEVEL {level.id}
                    </div>
                    {getLevelIcon(level.id)}
                  </div>

                  {/* Level Title */}
                  <h3 className="text-xl font-semibold mb-2 group-hover:gradient-text transition-all">
                    {level.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-4">
                    {level.description}
                  </p>

                  {/* Questions Count */}
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">
                      {level.questions.length} Questions
                    </span>
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    {status === 'completed' && (
                      <div className="bg-success/20 text-success px-2 py-1 rounded-full text-xs font-medium">
                        Completed
                      </div>
                    )}
                    {status === 'locked' && (
                      <div className="bg-muted text-muted-foreground px-2 py-1 rounded-full text-xs font-medium">
                        Locked
                      </div>
                    )}
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-primary/10 rounded-full animate-float" />
                  <div className="absolute -top-1 -left-1 w-8 h-8 bg-secondary/20 rounded-full animate-pulse-glow" />
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Instructions */}
        <div className="text-center mt-12 animate-slide-up">
          <p className="text-muted-foreground">
            Complete each level with 7/10 correct answers to unlock the next challenge!
          </p>
        </div>
      </div>
    </div>
  );
};