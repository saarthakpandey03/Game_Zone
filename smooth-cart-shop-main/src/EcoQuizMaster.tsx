import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box } from '@react-three/drei';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Progress } from './components/ui/progress';
import { 
  TreePine, Recycle, Zap, Droplets, Award, X, Check, 
  AlertTriangle, Lock, Star, Trophy, ArrowLeft, ArrowRight,
  Play, RotateCcw
} from 'lucide-react';
import { useToast } from './hooks/use-toast';
import * as THREE from 'three';
import questions from './ecoverse_questions.js';

interface EcoQuizMasterProps {
  onClose: () => void;
}

// 3D Earth Component with health-based visualization
const GameEarth = ({ health }: { health: number }) => {
  const earthRef = useRef<THREE.Mesh | null>(null);
  const atmosphereRef = useRef<THREE.Mesh | null>(null);

  useFrame((state) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.008;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y -= 0.005;
    }
  });

  const earthColor = health > 80 ? '#00ff88' : health > 60 ? '#88ff44' : health > 40 ? '#ffaa00' : '#ff4444';
  const atmosphereOpacity = Math.max(0.2, health / 120);

  return (
    <group>
      <Sphere ref={earthRef} args={[1.5, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color={earthColor}
          roughness={0.7}
          metalness={0.1}
          emissive={new THREE.Color(earthColor).multiplyScalar(0.1)}
        />
      </Sphere>
      <Sphere ref={atmosphereRef} args={[1.8, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial 
          color="#4488ff"
          transparent 
          opacity={atmosphereOpacity}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
};

// Floating environmental elements with animations
const FloatingElement = ({ 
  type, 
  position, 
  scale = 1 
}: { 
  type: string; 
  position: [number, number, number]; 
  scale?: number 
}) => {
  const ref = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.2 + position[0]) * 0.3;
      ref.current.rotation.y += 0.015;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  const colors = {
    tree: { main: '#00ff88', emissive: '#004422' },
    recycle: { main: '#00aaff', emissive: '#002244' },
    energy: { main: '#ffaa00', emissive: '#442200' },
    water: { main: '#4488ff', emissive: '#002244' }
  };

  const color = (colors as any)[type] || colors.tree;

  return (
    <group ref={ref} position={position} scale={[scale, scale, scale]}>
      <Box args={[0.4, 0.4, 0.4]}>
        <meshStandardMaterial 
          color={color.main}
          emissive={color.emissive}
          roughness={0.3}
          metalness={0.6}
        />
      </Box>
    </group>
  );
};

// Divide questions into 15 levels with 10 questions each
const createLevels = () => {
  const levels: Array<any> = [];
  const totalQuestions = questions.length;
  const questionsPerLevel = 10;
  
  for (let i = 0; i < 15; i++) {
    const startIndex = (i * questionsPerLevel) % totalQuestions;
    const levelQuestions: any[] = [];
    
    for (let j = 0; j < questionsPerLevel; j++) {
      const questionIndex = (startIndex + j) % totalQuestions;
      levelQuestions.push(questions[questionIndex]);
    }
    
    levels.push({
      id: i + 1,
      name: `Level ${i + 1}`,
      theme: getLevelTheme(i + 1),
      questions: levelQuestions,
      unlocked: i === 0,
      completed: false,
      bestScore: 0
    });
  }
  
  return levels;
};

const getLevelTheme = (level: number) => {
  const themes = [
    { name: "Environmental Basics", color: "from-green-400 to-green-600", icon: TreePine },
    { name: "Climate Change", color: "from-blue-400 to-blue-600", icon: Droplets },
    { name: "Renewable Energy", color: "from-yellow-400 to-yellow-600", icon: Zap },
    { name: "Waste Management", color: "from-cyan-400 to-cyan-600", icon: Recycle },
    { name: "Ocean Conservation", color: "from-blue-500 to-teal-500", icon: Droplets },
    { name: "Forest Protection", color: "from-green-500 to-emerald-500", icon: TreePine },
    { name: "Pollution Control", color: "from-red-400 to-orange-500", icon: AlertTriangle },
    { name: "Biodiversity", color: "from-purple-400 to-pink-500", icon: Star },
    { name: "Sustainable Living", color: "from-indigo-400 to-purple-500", icon: Award },
    { name: "Global Warming", color: "from-orange-400 to-red-500", icon: AlertTriangle },
    { name: "Green Technology", color: "from-emerald-400 to-teal-500", icon: Zap },
    { name: "Conservation", color: "from-green-600 to-blue-500", icon: TreePine },
    { name: "Eco Systems", color: "from-lime-400 to-green-500", icon: Star },
    { name: "Environmental Policy", color: "from-slate-400 to-slate-600", icon: Award },
    // fixed invalid tailwind color earlier "from-gold"
    { name: "Eco Master Challenge", color: "from-yellow-400 to-yellow-500", icon: Trophy }
  ];
  return themes[(level - 1) % themes.length];
};

export const EcoQuizMaster = ({ onClose }: EcoQuizMasterProps) => {
  const [gameState, setGameState] = useState<'menu' | 'levelSelect' | 'playing' | 'results'>('menu');
  const [levels, setLevels] = useState(() => createLevels());
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [earthHealth, setEarthHealth] = useState(100);
  const [answerHistory, setAnswerHistory] = useState<Array<{
    question: string;
    selectedAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }>>([]);
  const { toast } = useToast();

  const currentLevelData = levels.find(l => l.id === currentLevel);
  const currentQuestionData = currentLevelData?.questions?.[currentQuestion];

  // Timer effect
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (gameState === 'playing' && timeLeft > 0 && !showExplanation) {
      timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'playing' && !showExplanation) {
      handleAnswer(-1); // Time's up
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, gameState, showExplanation]);

  const startLevel = (levelId: number) => {
    const level = levels.find(l => l.id === levelId);
    if (!level || !level.unlocked) return;
    
    setCurrentLevel(levelId);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setCorrectAnswers(0);
    setWrongAnswers(0);
    setTimeLeft(30);
    setEarthHealth(100);
    setAnswerHistory([]);
    setGameState('playing');
  };

  const handleAnswer = (answerIndex: number) => {
    if (!currentQuestionData) return;

    const isCorrect = answerIndex >= 0 && 
      currentQuestionData.options[answerIndex] === currentQuestionData.answer;
    
    const answerRecord = {
      question: currentQuestionData.question,
      selectedAnswer: answerIndex >= 0 ? currentQuestionData.options[answerIndex] : "No answer",
      correctAnswer: currentQuestionData.answer,
      isCorrect
    };
    
    setAnswerHistory(prev => [...prev, answerRecord]);
    
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
      setScore(prev => prev + 10);
      setEarthHealth(prev => Math.min(100, prev + 2));
    } else {
      setWrongAnswers(prev => prev + 1);
      setEarthHealth(prev => Math.max(0, prev - 3));
    }
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);

    if (answerIndex === -1) {
      toast({
        title: "Time's Up!",
        description: "You didn't answer in time.",
        variant: "destructive"
      });
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < 9) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setTimeLeft(30);
    } else {
      // Level completed
      finishLevel();
    }
  };

  const finishLevel = () => {
    const passed = correctAnswers >= 7;
    
    setLevels(prev => prev.map(level => {
      if (level.id === currentLevel) {
        return {
          ...level,
          completed: true,
          bestScore: Math.max(level.bestScore, correctAnswers)
        };
      }
      if (level.id === currentLevel + 1 && passed) {
        return { ...level, unlocked: true };
      }
      return level;
    }));
    
    setGameState('results');
    
    toast({
      title: passed ? "Level Passed!" : "Level Failed",
      description: passed 
        ? `Great job! You got ${correctAnswers}/10 correct.` 
        : `You need at least 7/10 to proceed. Try again!`,
      variant: passed ? "default" : "destructive"
    });
  };

  const backToLevelSelect = () => {
    setGameState('levelSelect');
  };

  const nextLevel = () => {
    if (correctAnswers >= 7 && currentLevel < 15) {
      startLevel(currentLevel + 1);
    }
  };

  const retryLevel = () => {
    startLevel(currentLevel);
  };

  // Menu Screen
  if (gameState === 'menu') {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-900/90 via-blue-900/90 to-purple-900/90 backdrop-blur-sm flex items-center justify-center z-50">
        <Card className="w-full max-w-4xl mx-4 bg-card/95 border-2 border-primary/30 shadow-2xl">
          <CardHeader className="text-center relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </Button>
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
            >
              <CardTitle className="text-5xl font-bold bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                🌍 Eco Quiz Master
              </CardTitle>
              <p className="text-xl text-muted-foreground">
                Master environmental knowledge through 15 challenging levels
              </p>
            </motion.div>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="h-80 border-2 border-primary/20 rounded-xl overflow-hidden bg-black/20">
              <Canvas camera={{ position: [0, 0, 6] }}>
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <GameEarth health={80} />
                <FloatingElement type="tree" position={[-3, 1, -1]} scale={1.2} />
                <FloatingElement type="recycle" position={[3, -1, 1]} scale={1} />
                <FloatingElement type="energy" position={[0, 2.5, -2]} scale={0.8} />
                <FloatingElement type="water" position={[-2, -2, 2]} scale={1.1} />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
              </Canvas>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center space-y-2 p-4 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-lg border border-green-400/30"
              >
                <TreePine className="w-8 h-8 text-green-400" />
                <span className="text-sm font-medium">Forest Protection</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center space-y-2 p-4 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-lg border border-blue-400/30"
              >
                <Droplets className="w-8 h-8 text-blue-400" />
                <span className="text-sm font-medium">Water Conservation</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center space-y-2 p-4 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-lg border border-yellow-400/30"
              >
                <Zap className="w-8 h-8 text-yellow-400" />
                <span className="text-sm font-medium">Renewable Energy</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center space-y-2 p-4 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 rounded-lg border border-cyan-400/30"
              >
                <Recycle className="w-8 h-8 text-cyan-400" />
                <span className="text-sm font-medium">Waste Management</span>
              </motion.div>
            </div>

            <div className="text-center space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                <div>🎯 <strong>15 Levels</strong> of increasing difficulty</div>
                <div>⏱️ <strong>30 seconds</strong> per question</div>
                <div>🏆 <strong>7/10</strong> to unlock next level</div>
              </div>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  onClick={() => setGameState('levelSelect')}
                  size="lg"
                  className="w-full max-w-md text-xl py-8 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 hover:from-green-600 hover:via-blue-600 hover:to-purple-600 text-white font-bold shadow-xl"
                >
                  <Play className="w-6 h-6 mr-3" />
                  Start Your Eco Journey
                </Button>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ... levelSelect, playing, results (unchanged) ...

  if (gameState === 'levelSelect') {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-900/90 via-blue-900/90 to-purple-900/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-6xl bg-card/95 border-2 border-primary/30 shadow-2xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex justify-between items-center">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
              >
                <CardTitle className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                  Choose Your Level
                </CardTitle>
                <p className="text-muted-foreground mt-2">Complete each level with 7/10 correct to unlock the next</p>
              </motion.div>
              <Button variant="ghost" size="sm" onClick={() => setGameState('menu')}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Menu
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {levels.map((level, index) => {
                const theme = getLevelTheme(level.id);
                const IconComponent = theme.icon;
                
                return (
                  <motion.div
                    key={level.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: level.unlocked ? 1.05 : 1 }}
                    whileTap={{ scale: level.unlocked ? 0.95 : 1 }}
                  >
                    <Card 
                      className={`relative overflow-hidden border-2 cursor-pointer transition-all duration-300 ${
                        level.unlocked 
                          ? `bg-gradient-to-br ${theme.color} text-white border-white/30 shadow-lg hover:shadow-xl`
                          : 'bg-muted/50 border-muted text-muted-foreground cursor-not-allowed'
                      } ${level.completed ? 'ring-2 ring-green-400' : ''}`}
                      onClick={() => level.unlocked && startLevel(level.id)}
                    >
                      <CardContent className="p-4 text-center space-y-3">
                        <div className="flex justify-center">
                          {level.unlocked ? (
                            <IconComponent className="w-8 h-8" />
                          ) : (
                            <Lock className="w-8 h-8" />
                          )}
                        </div>
                        
                        <div>
                          <h3 className="font-bold text-lg">{level.name}</h3>
                          <p className="text-sm opacity-90">{theme.name}</p>
                        </div>
                        
                        {level.completed && (
                          <div className="flex justify-center items-center space-x-2">
                            <Check className="w-4 h-4 text-green-300" />
                            <span className="text-sm">Best: {level.bestScore}/10</span>
                          </div>
                        )}
                        
                        <div className="text-xs opacity-75">
                          10 Questions
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (gameState === 'playing') {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-900/90 via-blue-900/90 to-purple-900/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-6xl bg-card/95 border-2 border-primary/30 shadow-2xl max-h-[95vh] overflow-y-auto">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div className="space-y-2">
                <CardTitle className="text-2xl font-bold text-primary">
                  {currentLevelData?.name}: {currentLevelData?.theme.name}
                </CardTitle>
                <div className="flex items-center space-x-6 text-sm">
                  <span>Question {currentQuestion + 1}/10</span>
                  <span>Score: {score}</span>
                  <span>Correct: {correctAnswers}</span>
                  <span className={timeLeft < 10 ? 'text-red-400 font-bold' : 'text-muted-foreground'}>
                    Time: {timeLeft}s
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={backToLevelSelect}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <Progress value={((currentQuestion + 1) / 10) * 100} className="w-full" />
            <Progress value={earthHealth} className="w-full mt-2 h-2" />
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* 3D Scene */}
              <div className="h-80 border-2 border-primary/20 rounded-xl overflow-hidden bg-black/20">
                <Canvas camera={{ position: [0, 0, 5] }}>
                  <ambientLight intensity={0.5} />
                  <pointLight position={[10, 10, 10]} intensity={1} />
                  <GameEarth health={earthHealth} />
                  <FloatingElement type="tree" position={[-2.5, 0, 0]} />
                  <FloatingElement type="recycle" position={[2.5, 1, -1]} />
                  <FloatingElement type="energy" position={[0, 2, -1.5]} />
                  <FloatingElement type="water" position={[-1.5, -1.5, 1]} />
                  <OrbitControls enableZoom={false} />
                </Canvas>
              </div>

              {/* Question Content */}
              <div className="space-y-4">
                <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30">
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    {currentQuestionData?.question}
                  </h3>
                </Card>

                {!showExplanation ? (
                  <div className="space-y-3">
                    {currentQuestionData?.options?.map((option: string, index: number) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Button
                          variant="outline"
                          className="w-full text-left justify-start h-auto p-4 hover:bg-primary/10 text-foreground font-normal text-wrap"
                          onClick={() => handleAnswer(index)}
                        >
                          <span className="font-bold mr-3 text-primary">{String.fromCharCode(65 + index)}.</span>
                          {option}
                        </Button>
                      </motion.div>
                    )) || null}
                  </div>
                ) : (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <Card className={`p-4 border-2 ${
                        selectedAnswer !== null && currentQuestionData?.options?.[selectedAnswer] === currentQuestionData?.answer
                          ? 'bg-green-500/10 border-green-400' 
                          : 'bg-red-500/10 border-red-400'
                      }`}>
                        <div className="flex items-center mb-2">
                          {selectedAnswer !== null && currentQuestionData?.options?.[selectedAnswer] === currentQuestionData?.answer ? (
                            <Check className="w-6 h-6 text-green-400 mr-2" />
                          ) : (
                            <X className="w-6 h-6 text-red-400 mr-2" />
                          )}
                          <span className="font-bold text-lg">
                            {selectedAnswer !== null && currentQuestionData?.options?.[selectedAnswer] === currentQuestionData?.answer 
                              ? 'Correct! Well done!' 
                              : 'Incorrect'}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          <strong>Correct answer:</strong> {currentQuestionData?.answer}
                        </p>
                      </Card>

                      <Button
                        onClick={nextQuestion}
                        className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary-light hover:to-accent-light text-lg py-4"
                      >
                        {currentQuestion < 9 ? (
                          <>
                            Next Question
                            <ArrowRight className="w-5 h-5 ml-2" />
                          </>
                        ) : (
                          <>
                            Complete Level
                            <Trophy className="w-5 h-5 ml-2" />
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Results Screen
  if (gameState === 'results') {
    const passed = correctAnswers >= 7;
    const percentage = (correctAnswers / 10) * 100;
    
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-900/90 via-blue-900/90 to-purple-900/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-4xl bg-card/95 border-2 border-primary/30 shadow-2xl max-h-[95vh] overflow-y-auto">
          <CardHeader className="text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <CardTitle className={`text-4xl font-bold ${passed ? 'text-green-400' : 'text-red-400'}`}>
                {passed ? '🎉 Level Passed!' : '😔 Level Failed'}
              </CardTitle>
              <p className="text-xl text-muted-foreground mt-2">
                Level {currentLevel}: {currentLevelData?.theme.name}
              </p>
            </motion.div>
            
            <div className="flex justify-center space-x-8 mt-6">
              <motion.div 
                className="text-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="text-4xl font-bold text-green-400">{correctAnswers}</div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </motion.div>
              <motion.div 
                className="text-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="text-4xl font-bold text-red-400">{wrongAnswers}</div>
                <div className="text-sm text-muted-foreground">Incorrect</div>
              </motion.div>
              <motion.div 
                className="text-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="text-4xl font-bold text-primary">{score}</div>
                <div className="text-sm text-muted-foreground">Points</div>
              </motion.div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className={`text-2xl font-bold ${passed ? 'text-green-400' : 'text-red-400'}`}>
                {percentage}%
              </div>
              <Progress value={percentage} className="mt-2" />
              <p className="text-sm text-muted-foreground mt-2">
                {passed ? 'Great job! You can proceed to the next level.' : 'You need at least 70% (7/10) to unlock the next level.'}
              </p>
            </div>

            {/* Answer Review */}
            <Card className="p-4">
              <h3 className="text-xl font-bold text-foreground mb-4">📋 Answer Review</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {answerHistory.map((answer, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-3 bg-card/50 rounded-lg border"
                  >
                    <div className="flex items-start space-x-3">
                      {answer.isCorrect ? (
                        <Check className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                      )}
                      <div className="space-y-1 flex-1 text-sm">
                        <div className="font-semibold">Q{index + 1}: {answer.question}</div>
                        <div>
                          <span className="text-muted-foreground">Your answer: </span>
                          <span className={answer.isCorrect ? 'text-green-400' : 'text-red-400'}>
                            {answer.selectedAnswer}
                          </span>
                        </div>
                        {!answer.isCorrect && (
                          <div>
                            <span className="text-muted-foreground">Correct answer: </span>
                            <span className="text-green-400">{answer.correctAnswer}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={backToLevelSelect}
                variant="outline"
                className="flex-1"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Levels
              </Button>
              
              <Button
                onClick={retryLevel}
                variant="outline"
                className="flex-1"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Retry Level
              </Button>
              
              {passed && currentLevel < 15 && (
                <Button
                  onClick={nextLevel}
                  className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                >
                  Next Level
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
};
