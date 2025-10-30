import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import { 
  Heart, 
  Stethoscope, 
  Pill, 
  Syringe, 
  Activity, 
  Plus,
  Shield,
  Thermometer
} from 'lucide-react';
import './SplashScreen.css';
const SplashScreen = () => {
  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async container => {
    // console.log(container);
  }, []);

  const medicalIcons = [
    { Icon: Stethoscope, delay: 0, position: { top: '15%', left: '10%' } },
    { Icon: Heart, delay: 0.2, position: { top: '25%', right: '15%' } },
    { Icon: Pill, delay: 0.4, position: { top: '45%', left: '8%' } },
    { Icon: Syringe, delay: 0.6, position: { top: '35%', right: '12%' } },
    { Icon: Activity, delay: 0.8, position: { bottom: '30%', left: '12%' } },
    { Icon: Plus, delay: 1.0, position: { bottom: '25%', right: '10%' } },
    { Icon: Shield, delay: 1.2, position: { top: '60%', left: '15%' } },
    { Icon: Thermometer, delay: 1.4, position: { bottom: '40%', right: '18%' } }
  ];

  return (
    <div className="splash-screen medical-pattern">
      {/* Web3 Particle Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: {
                enable: true,
                mode: "push",
              },
              onHover: {
                enable: true,
                mode: "repulse",
              },
              resize: true,
            },
            modes: {
              push: {
                quantity: 4,
              },
              repulse: {
                distance: 200,
                duration: 0.4,
              },
            },
          },
          particles: {
            color: {
              value: ["#4ade80", "#10b981", "#ffffff"],
            },
            links: {
              color: "#4ade80",
              distance: 150,
              enable: true,
              opacity: 0.3,
              width: 1,
            },
            collisions: {
              enable: true,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: {
                default: "bounce",
              },
              random: false,
              speed: 2,
              straight: false,
            },
            number: {
              density: {
                enable: true,
                area: 800,
              },
              value: 80,
            },
            opacity: {
              value: 0.5,
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 1, max: 5 },
            },
          },
          detectRetina: true,
        }}
      />
      {/* Animated Medical Icons */}
      {medicalIcons.map(({ Icon, delay, position }, index) => (
        <motion.div
          key={index}
          className="medical-icon"
          style={position}
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ 
            opacity: 0.6, 
            scale: 1, 
            rotate: 0,
            y: [0, -10, 0]
          }}
          transition={{ 
            duration: 0.8, 
            delay,
            y: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          <Icon size={24} />
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="splash-content">
        <motion.div
          className="logo-container"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="logo-icon">
            <Plus size={48} style={{ transform: 'rotate(45deg)' }} />
          </div>
        </motion.div>

        <motion.h1
          className="app-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Swasth Sathi
        </motion.h1>

        <motion.p
          className="app-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Your Trusted Medical Companion
        </motion.p>

        <motion.div
          className="loading-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <div className="loading-bar">
            <motion.div
              className="loading-progress"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, delay: 1.5, ease: "easeInOut" }}
            />
          </div>
          <p className="loading-text">Initializing your health journey...</p>
        </motion.div>
      </div>

      {/* Floating Medical Elements */}
      <div className="floating-elements">
        <motion.div
          className="floating-pill"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          💊
        </motion.div>
        
        <motion.div
          className="floating-heart"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, -5, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          ❤️
        </motion.div>

        <motion.div
          className="floating-syringe"
          animate={{
            x: [0, 15, 0],
            y: [0, -10, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          💉
        </motion.div>
      </div>
    </div>
  );
};

export default SplashScreen;
