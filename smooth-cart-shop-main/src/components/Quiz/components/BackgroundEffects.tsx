import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  delay: number;
}

export const BackgroundEffects = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate particles for the floating animation
    const newParticles: Particle[] = [];
    for (let i = 0; i < 20; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 8,
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted" />
      
      {/* Floating Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute eco-particle animate-particle-float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
      
      {/* Large Floating Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-primary/10 rounded-full animate-float" 
           style={{ animationDelay: '0s' }} />
      <div className="absolute top-40 right-32 w-24 h-24 bg-secondary/10 rounded-full animate-float" 
           style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-32 left-40 w-40 h-40 bg-accent/10 rounded-full animate-float" 
           style={{ animationDelay: '4s' }} />
      <div className="absolute bottom-20 right-20 w-28 h-28 bg-success/10 rounded-full animate-float" 
           style={{ animationDelay: '1s' }} />
    </div>
  );
};