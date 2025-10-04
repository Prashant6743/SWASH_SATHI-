import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './SplashScreen.css';

const SplashScreen = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            if (onComplete) onComplete();
          }, 1000);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Generate fewer medical elements for cleaner look
  const medicalElements = [
    { id: 1, x: 15, y: 20, size: 65, delay: 0, type: '🦠', path: 'circular' },    // virus
    { id: 2, x: 80, y: 30, size: 60, delay: 1.5, type: '💊', path: 'figure8' },   // medicine/capsule
    { id: 3, x: 20, y: 70, size: 62, delay: 3, type: '💉', path: 'spiral' },   // injection
    { id: 4, x: 75, y: 75, size: 60, delay: 4.5, type: '🩺', path: 'wave' },   // stethoscope
    { id: 5, x: 45, y: 15, size: 59, delay: 0.8, type: '🧬', path: 'float' },   // dna
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      scale: 1.1,
      transition: {
        duration: 0.8,
        ease: "easeInOut"
      }
    }
  };

  const titleVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut",
        delay: 0.5
      }
    }
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      rotateX: -90
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const glowVariants = {
    animate: {
      scale: [1, 1.1, 1],
      opacity: [0.2, 0.4, 0.2],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          className="splash-container"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Animated Background Elements */}
          <div className="background-elements">
            {/* Floating Medical Elements - Slow Motion */}
            {medicalElements.map((element) => (
              <motion.div
                key={element.id}
                className="medical-element"
                style={{
                  left: `${element.x}%`,
                  top: `${element.y}%`,
                  fontSize: `${element.size}px`,
                }}
                animate={{
                  // Web3-style random movements based on path type
                  y: element.path === 'circular' ? [0, -25, -15, -35, 0] :
                     element.path === 'figure8' ? [0, -30, 10, -20, 0] :
                     element.path === 'spiral' ? [0, -40, -10, -25, 0] :
                     element.path === 'wave' ? [0, -15, -35, -5, 0] :
                     element.path === 'zigzag' ? [0, -45, 5, -25, 0] :
                     element.path === 'orbit' ? [0, -20, -30, -10, 0] :
                     element.path === 'float' ? [0, -35, 15, -15, 0] :
                     element.path === 'pulse' ? [0, -10, -25, -5, 0] :
                     element.path === 'heartbeat' ? [0, -20, 5, -30, 0] :
                     [0, -15, -25, -10, 0], // thermometer
                  
                  x: element.path === 'circular' ? [0, 20, -15, 25, 0] :
                     element.path === 'figure8' ? [0, -25, 30, -20, 0] :
                     element.path === 'spiral' ? [0, 15, -30, 20, 0] :
                     element.path === 'wave' ? [0, -20, 25, -15, 0] :
                     element.path === 'zigzag' ? [0, 30, -25, 35, 0] :
                     element.path === 'orbit' ? [0, -35, 15, -25, 0] :
                     element.path === 'float' ? [0, 10, -20, 15, 0] :
                     element.path === 'pulse' ? [0, -15, 20, -10, 0] :
                     element.path === 'heartbeat' ? [0, 25, -15, 20, 0] :
                     [0, -10, 15, -5, 0], // thermometer
                  
                  rotate: element.path === 'circular' ? [0, 120, 240, 360] :
                         element.path === 'figure8' ? [0, -90, 180, -270, 360] :
                         element.path === 'spiral' ? [0, 180, 90, 270, 360] :
                         element.path === 'wave' ? [0, 45, 135, 225, 315, 360] :
                         element.path === 'zigzag' ? [0, -45, 90, -135, 180, 360] :
                         element.path === 'orbit' ? [0, 72, 144, 216, 288, 360] :
                         element.path === 'float' ? [0, 60, 120, 180, 240, 300, 360] :
                         element.path === 'pulse' ? [0, 90, 180, 270, 360] :
                         element.path === 'heartbeat' ? [0, -60, 120, -180, 240, 360] :
                         [0, 30, 90, 150, 210, 270, 330, 360], // thermometer
                  
                  scale: element.path === 'circular' ? [1, 1.15, 0.95, 1.2, 1] :
                        element.path === 'figure8' ? [1, 0.9, 1.25, 0.85, 1] :
                        element.path === 'spiral' ? [1, 1.3, 0.8, 1.1, 1] :
                        element.path === 'wave' ? [1, 1.05, 1.2, 0.9, 1] :
                        element.path === 'zigzag' ? [1, 1.25, 0.85, 1.15, 1] :
                        element.path === 'orbit' ? [1, 0.95, 1.3, 0.9, 1] :
                        element.path === 'float' ? [1, 1.1, 0.95, 1.2, 1] :
                        element.path === 'pulse' ? [1, 1.2, 0.9, 1.15, 1] :
                        element.path === 'heartbeat' ? [1, 0.85, 1.25, 0.95, 1] :
                        [1, 1.05, 0.9, 1.1, 1], // thermometer
                }}
                transition={{
                  duration: 20 + element.delay * 3, // Even slower motion
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: element.delay,
                }}
              >
                {element.type}
              </motion.div>
            ))}

            {/* Enhanced Web3 Geometric Shapes */}
            <motion.div 
              className="geometric-shape shape-1"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 0.8, 1],
                opacity: [0.3, 0.7, 0.4, 0.3],
                x: [0, 20, -15, 0],
                y: [0, -10, 15, 0],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <motion.div 
              className="geometric-shape shape-2"
              animate={{
                rotate: [360, 0, 180, 360],
                scale: [1, 0.7, 1.3, 1],
                opacity: [0.2, 0.6, 0.3, 0.2],
                x: [0, -25, 20, 0],
                y: [0, 20, -15, 0],
              }}
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            <motion.div 
              className="geometric-shape shape-3"
              animate={{
                rotate: [0, -180, 90, 360],
                scale: [1, 1.4, 0.6, 1],
                opacity: [0.25, 0.8, 0.35, 0.25],
                x: [0, 15, -30, 0],
                y: [0, -25, 10, 0],
              }}
              transition={{
                duration: 26,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Additional Web3 Elements */}
            <motion.div 
              className="web3-particle particle-1"
              animate={{
                x: [0, 100, -50, 0],
                y: [0, -80, 60, 0],
                scale: [0, 1, 0.5, 0],
                opacity: [0, 1, 0.3, 0],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <motion.div 
              className="web3-particle particle-2"
              animate={{
                x: [0, -120, 80, 0],
                y: [0, 90, -70, 0],
                scale: [0, 1.2, 0.3, 0],
                opacity: [0, 0.8, 0.4, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 5
              }}
            />

            {/* Enhanced Gradient Orbs with Web3 Motion */}
            <motion.div 
              className="gradient-orb orb-1"
              animate={{
                scale: [1, 1.3, 0.8, 1],
                opacity: [0.2, 0.6, 0.3, 0.2],
                x: [0, 30, -20, 0],
                y: [0, -40, 25, 0],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="gradient-orb orb-2"
              animate={{
                scale: [1, 0.7, 1.4, 1],
                opacity: [0.3, 0.7, 0.2, 0.3],
                x: [0, -40, 35, 0],
                y: [0, 50, -30, 0],
              }}
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            />
            <motion.div 
              className="gradient-orb orb-3"
              animate={{
                scale: [1, 1.5, 0.5, 1],
                opacity: [0.25, 0.8, 0.4, 0.25],
                x: [0, 25, -45, 0],
                y: [0, -35, 40, 0],
              }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 4
              }}
            />
          </div>

          {/* Main Content */}
          <div className="splash-content">
            {/* Brand Title with Letter Animation */}
            <motion.div 
              className="brand-container"
              variants={titleVariants}
            >
              <div className="brand-title">
                {['S', 'w', 'a', 's', 't', 'h', ' ', 'S', 'a', 't', 'h', 'i'].map((letter, index) => (
                  <motion.span
                    key={index}
                    className={`letter ${letter === ' ' ? 'space' : ''}`}
                    variants={letterVariants}
                    transition={{ 
                      delay: index * 0.08,
                      type: "spring",
                      stiffness: 100,
                      damping: 10
                    }}
                    whileHover={{
                      scale: 1.2,
                      rotate: [0, -10, 10, 0],
                      transition: { duration: 0.3 }
                    }}
                  >
                    {letter === ' ' ? '\u00A0' : letter}
                  </motion.span>
                ))}
              </div>
              
              {/* Animated Underline */}
              <motion.div 
                className="brand-underline"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ 
                  duration: 1.5, 
                  delay: 1.5,
                  ease: "easeOut" 
                }}
              />
            </motion.div>

            {/* Simple Loading Line */}
            <motion.div 
              className="loading-container"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.8 }}
            >
              <div className="loading-line">
                <span className="loading-text">Loading</span>
                <div className="loading-dots">
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                  >.</motion.span>
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
                  >.</motion.span>
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
                  >.</motion.span>
                </div>
                <span className="loading-percentage">{loadingProgress}%</span>
              </div>
            </motion.div>

            {/* Web3 Style Elements */}
            <motion.div 
              className="web3-elements"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              <div className="hexagon hex-1">
                <div className="hexagon-inner"></div>
              </div>
              <div className="hexagon hex-2">
                <div className="hexagon-inner"></div>
              </div>
              <div className="hexagon hex-3">
                <div className="hexagon-inner"></div>
              </div>
            </motion.div>
          </div>

          {/* Animated Grid Background */}
          <div className="grid-background">
            {Array.from({ length: 100 }, (_, i) => (
              <motion.div
                key={i}
                className="grid-dot"
                animate={{
                  opacity: [0.1, 0.3, 0.1],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: (i % 10) * 0.1,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
