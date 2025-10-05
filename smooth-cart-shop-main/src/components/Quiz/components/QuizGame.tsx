import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, Trophy, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { QuizResults } from './QuizResults';
import { allQuizLevels } from '../data/quizData';
import { useGameState } from '../hooks/useGameState';
import { QuizResult } from '../types/quiz';

interface QuizGameProps {
  level: number;
  onBack: () => void;
  onComplete: () => void;
}

export const QuizGame = ({ level, onBack, onComplete }: QuizGameProps) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const { completeLevel } = useGameState();
  
  const levelData = allQuizLevels.find(l => l.id === level);
  if (!levelData) {
    return <div>Level not found</div>;
  }

  const currentQuestion = levelData.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / levelData.questions.length) * 100;

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return; // Prevent changing answer
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...userAnswers, selectedAnswer];
    setUserAnswers(newAnswers);

    if (currentQuestionIndex === levelData.questions.length - 1) {
      // Quiz completed - calculate results
      const correctAnswers = newAnswers.reduce((count, answer, index) => {
        return count + (answer === levelData.questions[index].correctAnswer ? 1 : 0);
      }, 0);

      const result: QuizResult = {
        level,
        score: correctAnswers,
        totalQuestions: levelData.questions.length,
        answers: levelData.questions.map((q, index) => ({
          questionId: q.id,
          userAnswer: newAnswers[index],
          correct: newAnswers[index] === q.correctAnswer,
        })),
        passed: correctAnswers >= 7,
      };

      completeLevel(level, correctAnswers, levelData.questions.length);
      setQuizResult(result);
      setShowResult(true);
    } else {
      // Move to next question
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const handleBackToLevels = () => {
    onComplete();
  };

  const handleNextLevel = () => {
    onComplete();
  };

  if (showResult && quizResult) {
    return (
      <QuizResults
        result={quizResult}
        levelData={levelData}
        onBackToLevels={handleBackToLevels}
        onNextLevel={handleNextLevel}
      />
    );
  }

  return (
    <div className="min-h-screen relative z-10 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-slide-up">
        <Button 
  onClick={onBack}
  variant="outline" 
  size="lg"
  className="group flex items-center gap-2 bg-card/50 backdrop-blur-sm border border-green-500 
             text-green-500 hover:bg-primary hover:text-black transition-colors rounded-lg"
>
  <ArrowLeft className="w-6 h-6" />
  <span>Back</span>
</Button>

          
          <div className="text-center">
            <h1 className="text-2xl md:text-4xl font-game font-bold gradient-text">
              LEVEL {level}: {levelData.title.toUpperCase()}
            </h1>
          </div>
          
          <div className="w-20" /> {/* Spacer */}
        </div>

        {/* Progress */}
        <div className="mb-8 animate-bounce-in">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              Question {currentQuestionIndex + 1} of {levelData.questions.length}
            </span>
            <span className="text-sm font-medium text-primary">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Question Card */}
        <Card className="mb-8 bg-card/50 backdrop-blur-sm border border-border/50 shadow-elevated animate-scale-in">
          <CardContent className="p-8">
            {/* Question */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <Target className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  Question {currentQuestionIndex + 1}
                </span>
              </div>
              
              <h2 className="text-xl md:text-2xl font-semibold leading-relaxed">
                {currentQuestion.question}
              </h2>
            </div>

            {/* Answer Options */}
            <div className="space-y-3 mb-8">
              {currentQuestion.options.map((option, index) => {
                const buttonVariant = "outline";
                let buttonClass = "h-auto p-4 text-left justify-start bg-card/30 border-border/50";
                
                if (selectedAnswer !== null) {
                  if (index === currentQuestion.correctAnswer) {
                    buttonClass += " bg-success/20 border-success text-success-foreground";
                  } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                    buttonClass += " bg-destructive/20 border-destructive text-destructive-foreground";
                  }
                }

                return (
                  <Button
                    key={index}
                    variant={buttonVariant as any}
                    className={cn(buttonClass, "transition-all duration-300")}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={selectedAnswer !== null}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className="flex-1">{option}</span>
                      {selectedAnswer !== null && (
                        <>
                          {index === currentQuestion.correctAnswer && (
                            <CheckCircle className="w-5 h-5 text-success" />
                          )}
                          {index === selectedAnswer && index !== currentQuestion.correctAnswer && (
                            <XCircle className="w-5 h-5 text-destructive" />
                          )}
                        </>
                      )}
                    </div>
                  </Button>
                );
              })}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div className="bg-muted/50 rounded-lg p-4 mb-6 animate-slide-up">
                <h4 className="font-semibold text-sm text-muted-foreground mb-2">Explanation:</h4>
                <p className="text-sm leading-relaxed">{currentQuestion.explanation}</p>
              </div>
            )}

            {/* Next Button */}
            {selectedAnswer !== null && (
                <div className="flex justify-end animate-scale-in">
                <Button 
                  onClick={handleNextQuestion}
                  size="lg"
                  className="px-8 bg-gradient-primary hover:scale-105 transition-all duration-300"
                >
                 {currentQuestionIndex === levelData.questions.length - 1 ? (
  <div className="group flex items-center gap-2 px-4 py-2 border border-primary text-primary 
                  hover:bg-primary hover:text-black rounded-lg transition-colors cursor-pointer">
    <span>Next Question</span>
  </div>
) : (
  <div className="group flex items-center gap-2 px-4 py-2 border border-green-500 text-green-500 
                  hover:bg-primary hover:text-black rounded-lg transition-colors cursor-pointer">
    <span>Next Question</span>
    <ArrowRight className="w-6 h-6" />
  </div>
)}


                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Score Tracker */}
        <div className="text-center animate-slide-up">
          <p className="text-muted-foreground text-sm">
            Need 7 correct answers to unlock the next level
          </p>
        </div>
      </div>
    </div>
  );
};