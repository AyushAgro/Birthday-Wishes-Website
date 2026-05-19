import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Gift, Cake, Star, Home } from 'lucide-react';

interface BirthdayRevealProps {
  onComplete: () => void;
}

export default function BirthdayReveal({ onComplete }: BirthdayRevealProps) {
  const [stage, setStage] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);

useEffect(() => {
  const timers: NodeJS.Timeout[] = [];

  setStage(1); 
  timers.push(setTimeout(() => setStage(2), 1500));  // "It’s your birthday"
  timers.push(setTimeout(() => setStage(4), 3500));  // "And everything..."
  timers.push(setTimeout(() => setStage(5), 5500));  // "Is unlocked!"
  timers.push(setTimeout(() => setShowConfetti(true), 6000));
  timers.push(setTimeout(() => setStage(6), 7500));  // "Welcome to your world"
  timers.push(setTimeout(() => {
    console.log("✅ Birthday animation complete");
    onComplete();
  }, 10000));

  return () => timers.forEach(clearTimeout);
}, []);

  const sparkleVariants = {
    hidden: { opacity: 0, scale: 0, rotate: 0 },
    visible: { 
      opacity: [0, 1, 0], 
      scale: [0, 1.5, 0], 
      rotate: [0, 180, 360],
      transition: { 
        duration: 2, 
        repeat: Infinity,
        repeatType: "loop" as const
      }
    }
  };

  const heartVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: [0, 1, 0], 
      y: [-20, -60, -100],
      transition: { 
        duration: 3, 
        repeat: Infinity, 
        repeatType: "loop" as const,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500 flex items-center justify-center overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            variants={sparkleVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: Math.random() * 2 }}
          >
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </motion.div>
        ))}
        
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`heart-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: 0,
            }}
            variants={heartVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: Math.random() * 3 }}
          >
            <Heart className="w-4 h-4 text-pink-300 fill-current" />
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {/* Stage 1: Finally... */}
          {stage === 1 && (
            <motion.div
              key="stage1"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.2, y: -50 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-white"
            >
              <motion.h1 
                className="text-6xl md:text-8xl font-script mb-4"
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(255,255,255,0.5)",
                    "0 0 40px rgba(255,255,255,0.8)",
                    "0 0 20px rgba(255,255,255,0.5)"
                  ]
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Finally...
              </motion.h1>
            </motion.div>
          )}

          {/* Stage 2: It's your birthday! */}
          {stage === 2 && (
            <motion.div
              key="stage2"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-white"
            >
              <motion.h1 
                className="text-7xl md:text-9xl font-script mb-6"
                animate={{ 
                  scale: [1, 1.1, 1],
                  color: ["#ffffff", "#ffff00", "#ff69b4", "#00bfff", "#ffffff"]
                }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                It's Your Birthday! 🎉
              </motion.h1>
            </motion.div>
          )}

          {/* Stage 4: And everything... */}
          {stage === 4 && (
            <motion.div
              key="stage4"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-white"
            >
              <motion.h1 
                className="text-6xl md:text-8xl font-script mb-4"
                animate={{ 
                  color: ["#ffffff", "#ffff00", "#ff69b4", "#00bfff", "#ffffff"]
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                And everything you love...
              </motion.h1>
            </motion.div>
          )}

          {/* Stage 5: Is unlocked! */}
          {stage === 5 && (
            <motion.div
              key="stage5"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-white"
            >
              <motion.h1 
                className="text-8xl md:text-9xl font-script mb-6"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0],
                  color: ["#ffffff", "#ffff00", "#ff69b4", "#00bfff", "#ffffff"]
                }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                Is Unlocked! 🎊
              </motion.h1>
            </motion.div>
          )}

          {/* Stage 6: Welcome to your world */}
          {stage === 6 && (
            <motion.div
              key="stage6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-white"
            >
              <motion.h1 
                className="text-5xl md:text-7xl font-script mb-6"
                animate={{ 
                  textShadow: [
                    "0 0 30px rgba(255,255,255,0.8)",
                    "0 0 60px rgba(255,255,255,1)",
                    "0 0 30px rgba(255,255,255,0.8)"
                  ]
                }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                Welcome to Your Magical World! ✨
              </motion.h1>
              <motion.div
                className="flex justify-center items-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                <Home className="w-12 h-12 mr-3 text-yellow-300" />
                <span className="text-xl font-handwritten">Taking you home...</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Confetti explosion */}
        {showConfetti && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {[...Array(60)].map((_, i) => (
              <motion.div
                key={`confetti-${i}`}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  backgroundColor: ['#ff69b4', '#00bfff', '#ffff00'][i % 3],
                }}
                initial={{ y: -100, rotate: 0, scale: 0 }}
                animate={{ 
                  y: window.innerHeight + 100, 
                  rotate: 720,
                  scale: [0, 1, 0],
                  x: Math.random() * 300 - 150
                }}
                transition={{ 
                  duration: Math.random() * 2 + 2,
                  delay: Math.random(),
                  ease: "easeOut"
                }}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
