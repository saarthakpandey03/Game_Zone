import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Play, Shield, X } from "lucide-react";
import { EcoQuizMaster } from "./EcoQuizMaster";
import { EcoGame } from "./EcoGame";

export const EcoPlayground = () => {
  const [mode, setMode] = useState<"menu" | "quiz" | "game">("menu");

  const handleClose = () => {
    setMode("menu");
  };

  if (mode === "quiz") {
    return <EcoQuizMaster onClose={handleClose} />;
  }

  if (mode === "game") {
    return (
      <EcoGame
        gameId={1}
        onGameComplete={(score, badges) => {
          console.log("Game Complete!", score, badges);
        }}
        onClose={handleClose}
      />
    );
  }

  // Main Menu
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-900/90 via-blue-900/90 to-purple-900/90 flex items-center justify-center z-50">
      <Card className="w-full max-w-3xl bg-card/95 border-2 border-primary/30 shadow-2xl mx-4">
        <CardHeader className="text-center relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMode("menu")}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </Button>
          <CardTitle className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            🌱 Eco Playground
          </CardTitle>
          <p className="text-muted-foreground mt-2">
            Choose your path: Quiz or Scenario Missions
          </p>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          <motion.div whileHover={{ scale: 1.05 }}>
            <Button
              onClick={() => setMode("quiz")}
              className="w-full py-8 text-xl font-bold bg-gradient-to-r from-green-500 to-blue-500 text-white"
            >
              <Play className="w-6 h-6 mr-2" />
              Start Eco Quiz Master
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }}>
            <Button
              onClick={() => setMode("game")}
              className="w-full py-8 text-xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white"
            >
              <Shield className="w-6 h-6 mr-2" />
              Play Eco Protector Game
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </div>
  );
};
