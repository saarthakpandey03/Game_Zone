import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Star, Target, ArrowLeft, ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Level, QuizResult } from '../types/quiz';
import { useGameState } from '../hooks/useGameState';

interface QuizResultsProps {
  result: QuizResult;
  levelData: Level;
  onBackToLevels: () => void;
  onNextLevel: () => void;
}

export const QuizResults = ({ result, levelData, onBackToLevels, onNextLevel }: QuizResultsProps) => {
  const { isLevelUnlocked } = useGameState();
  const nextLevelUnlocked = isLevelUnlocked(result.level + 1);
  
  const getScoreColor = () => {
    if (result.score >= 9) return "text-success";
    if (result.score >= 7) return "text-primary";
    return "text-warning";
  };

  const getScoreMessage = () => {
    if (result.score >= 9) return "Outstanding! 🌟";
    if (result.score >= 7) return "Great job! Next level unlocked! 🚀";
    return "Keep trying! You need 7+ to advance 💪";
  };

  const percentage = Math.round((result.score / result.totalQuestions) * 100);

  return (
    <div className="min-h-screen relative z-10 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8 animate-bounce-in">
          <h1 className="text-4xl md:text-6xl font-game font-bold gradient-text mb-4">
            LEVEL COMPLETE!
          </h1>
          <p className="text-xl text-muted-foreground">
            Level {result.level}: {levelData.title}
          </p>
        </div>

        {/* Score Card */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border border-border/50 shadow-elevated animate-scale-in">
          <CardContent className="p-8 text-center">
            {/* Score Circle */}
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="text-center">
                  <div className={cn("text-4xl font-bold", getScoreColor())}>
                    {result.score}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    / {result.totalQuestions}
                  </div>
                </div>
              </div>
              
              {/* Trophy/Star Icon */}
             <div className="absolute -top-2 -right-2">
  {result.passed ? (
    <Trophy className="w-10 h-10 text-yellow-500 animate-pulse-glow" />
  ) : (
    <Target className="w-10 h-10 text-warning" />
  )}
</div>

            </div>

            {/* Score Message */}
            <h2 className="text-2xl font-semibold mb-2">
              {percentage}% Correct!
            </h2>
            <p className={cn("text-lg font-medium mb-6", getScoreColor())}>
              {getScoreMessage()}
            </p>

            {/* Pass/Fail Status */}
            <div className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium",
              result.passed ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
            )}>
              {result.passed ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Level Passed!
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4" />
                  Need 7+ to unlock next level
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Results */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border border-border/50 shadow-card animate-slide-up">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-primary" />
              Detailed Results
            </h3>
            
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {levelData.questions.map((question, index) => {
                const userAnswer = result.answers[index];
                const isCorrect = userAnswer.correct;
                
                return (
                  <div 
                    key={question.id} 
                    className={cn(
                      "p-3 rounded-lg border",
                      isCorrect ? "bg-success/10 border-success/30" : "bg-destructive/10 border-destructive/30"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        {isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-success" />
                        ) : (
                          <XCircle className="w-5 h-5 text-destructive" />
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium mb-1">
                          Question {index + 1}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {question.question}
                        </p>
                        {!isCorrect && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Correct: {question.options[question.correctAnswer]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <Button 
  onClick={onBackToLevels}
  size="lg"
  className="group flex items-center gap-2 px-8 border border-green-500 text-green-500 
             bg-transparent hover:bg-green-500 hover:text-black transition-colors rounded-lg"
>
  <ArrowLeft className="w-5 h-5" />
  <span>Back to Levels</span>
</Button>

          
          {result.score >= 5 && result.level < 15 && (
  <Button 
    onClick={onNextLevel}
    size="lg"
    className="group flex items-center gap-2 px-8 border border-green-500 text-green-500 
               bg-transparent hover:bg-green-500 hover:text-black transition-colors rounded-lg shadow-elevated"
  >
    <span>Next Level</span>
    <ArrowRight className="w-5 h-5" />
  </Button>
)}




          
          {!result.passed && (
         <Button 
  onClick={() => window.location.reload()}
  size="lg"
  className="group flex items-center gap-2 px-8 border border-green-500 text-green-500 
             bg-transparent hover:bg-green-500 hover:text-black transition-colors rounded-lg"
>
  <span>Try Again</span>
  <Target className="w-5 h-5" />
</Button>

          )}
        </div>

        {/* Motivational Message */}
        <div className="text-center mt-8 animate-slide-up">
          {result.passed ? (
            <p className="text-muted-foreground">
              🌱 Great work! You're becoming a true eco champion!
            </p>
          ) : (
            <p className="text-muted-foreground">
              🌿 Don't give up! Every expert was once a beginner.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};