import { useState, useEffect } from 'react';
import { GameState } from '@/types/quiz';

const STORAGE_KEY = 'eco-quiz-master-game-state';

const initialGameState: GameState = {
  currentLevel: 1,
  currentQuestion: 0,
  score: 0,
  answers: [],
  completedLevels: [],
  unlockedLevels: [1], // Only level 1 is unlocked initially
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  // Load game state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        setGameState({ ...initialGameState, ...parsed });
      } catch (error) {
        console.error('Failed to parse saved game state:', error);
      }
    }
  }, []);

  // Save game state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const updateGameState = (updates: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  const completeLevel = (level: number, score: number, totalQuestions: number) => {
    const passed = score >= 7; // Need 7/10 to pass
    
    setGameState(prev => {
      const newCompletedLevels = [...prev.completedLevels];
      if (!newCompletedLevels.includes(level)) {
        newCompletedLevels.push(level);
      }

      const newUnlockedLevels = [...prev.unlockedLevels];
      if (passed && level < 15 && !newUnlockedLevels.includes(level + 1)) {
        newUnlockedLevels.push(level + 1);
      }

      return {
        ...prev,
        completedLevels: newCompletedLevels,
        unlockedLevels: newUnlockedLevels,
        currentLevel: passed && level < 15 ? level + 1 : prev.currentLevel,
      };
    });

    return passed;
  };

  const resetGameState = () => {
    setGameState(initialGameState);
    localStorage.removeItem(STORAGE_KEY);
  };

  const isLevelUnlocked = (level: number): boolean => {
    return gameState.unlockedLevels.includes(level);
  };

  const isLevelCompleted = (level: number): boolean => {
    return gameState.completedLevels.includes(level);
  };

  return {
    gameState,
    updateGameState,
    completeLevel,
    resetGameState,
    isLevelUnlocked,
    isLevelCompleted,
  };
};