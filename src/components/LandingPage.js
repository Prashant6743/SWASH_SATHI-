import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './LandingPage.css';

const LandingPage = ({ onSignUpComplete }) => {
  const [email, setEmail] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    // Simulate successful signup
    if (onSignUpComplete) {
      onSignUpComplete();
    }
  };

  const handlePhoneSignup = () => {
    // Step 1: Get phone number (India only - automatic +91)
    const phoneInput = prompt('Enter any 10-digit number for demo (e.g., 1234567890, 9876543210, etc.):');
    
    if (phoneInput && phoneInput.trim()) {
      // Clean the input and add +91 automatically
      const cleanNumber = phoneInput.trim().replace(/\D/g, ''); // Remove non-digits
      
      // Validate 10-digit number (demo mode - any 10 digits accepted)
      if (cleanNumber.length !== 10 || !/^\d{10}$/.test(cleanNumber)) {
        alert('Please enter any 10-digit number (Demo mode - any combination works)');
        return;
      }
      
      const fullPhoneNumber = `+91${cleanNumber}`;
      console.log('Phone signup initiated:', fullPhoneNumber);
      
      // Fixed OTP for demo (always 123456)
      const demoOtp = '123456';
      console.log('Demo OTP (always 123456):', demoOtp);
      
      alert(`📱 SMS verification code sent to ${fullPhoneNumber}\n\n🇮🇳 Demo Mode: Use OTP 123456\n(This is a demo - any valid Indian number works)`);
      
      // Step 2: Get OTP from user
      const userOtp = prompt(`Enter the 6-digit OTP sent to ${fullPhoneNumber}:`);
      
      if (userOtp) {
        // Verify OTP (always accept 123456 for demo)
        if (userOtp.trim() === demoOtp) {
          alert('✅ Phone number verified successfully! Welcome to Swasth Sathi! 🇮🇳');
          console.log('Phone verification successful for:', fullPhoneNumber);
          
          // Complete signup process
          if (onSignUpComplete) {
            onSignUpComplete();
          }
        } else {
          alert('❌ Invalid OTP. Please use 123456 for this demo.');
          console.log('OTP verification failed. Expected: 123456, Received:', userOtp);
        }
      } else {
        alert('OTP verification cancelled.');
      }
    } else {
      alert('Phone number is required for SMS verification.');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="landing-container">
      {/* Animated Background Elements */}
      <div className="background-elements">
        {/* Medical Emojis with Web3 Animations */}
        <motion.div 
          className="medical-emoji emoji-1"
          animate={{
            y: [0, -25, -15, -35, 0],
            x: [0, 20, -15, 25, 0],
            rotate: [0, 120, 240, 360],
            scale: [1, 1.15, 0.95, 1.2, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🦠
        </motion.div>
        <motion.div 
          className="medical-emoji emoji-2"
          animate={{
            y: [0, -30, 10, -20, 0],
            x: [0, -25, 30, -20, 0],
            rotate: [0, -90, 180, -270, 360],
            scale: [1, 0.9, 1.25, 0.85, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          }}
        >
          💊
        </motion.div>
        <motion.div 
          className="medical-emoji emoji-3"
          animate={{
            y: [0, -40, -10, -25, 0],
            x: [0, 15, -30, 20, 0],
            rotate: [0, 180, 90, 270, 360],
            scale: [1, 1.3, 0.8, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        >
          💉
        </motion.div>
        
        {/* Web3 Particles */}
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
      </div>

      <motion.div 
        className="content-wrapper"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Brand Logo/Title */}
        <motion.div 
          className="brand-section"
          variants={titleVariants}
        >
          <motion.h1 
            className="brand-title"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 1.2,
              type: "spring",
              stiffness: 100,
              damping: 10
            }}
          >
            {['S', 'w', 'a', 's', 't', 'h', ' ', 'S', 'a', 't', 'h', 'i'].map((letter, index) => (
              <motion.span
                key={index}
                className={`letter ${letter === ' ' ? 'space' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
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
          </motion.h1>
          <motion.div 
            className="brand-subtitle"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 1.2,
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 0.5
            }}
          >
            {['Y', 'o', 'u', 'r', ' ', 'A', 'I', ' ', 'C', 'o', 'm', 'p', 'a', 'n', 'i', 'o', 'n'].map((letter, index) => (
              <motion.span
                key={index}
                className={`subtitle-letter ${letter === ' ' ? 'space' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: 0.5 + (index * 0.06),
                  type: "spring",
                  stiffness: 100,
                  damping: 10
                }}
                whileHover={{
                  scale: 1.15,
                  rotate: [0, -8, 8, 0],
                  transition: { duration: 0.3 }
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Main Content */}
        <motion.div 
          className="main-content"
          variants={itemVariants}
        >
          <h2 className="main-title">
            Meet your AI
            <br />
            <span className="gradient-text">outbound engine</span>
          </h2>
          
          <p className="description">
            Find and research leads, personalize messaging, and launch campaigns
            in minutes — not hours. All in Apollo.
          </p>

          {/* Sign Up Form */}
          <motion.form 
            className="signup-form"
            onSubmit={handleSubmit}
            variants={itemVariants}
          >
            <div className="form-group">
              <motion.input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="email-input"
                whileFocus={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                required
              />
              <motion.button
                type="submit"
                className="signup-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                Sign up for free
              </motion.button>
            </div>

            <div className="divider">
              <span>or</span>
            </div>

            <div className="social-buttons">
              <motion.button
                type="button"
                className="social-button google"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onSignUpComplete}
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign up with Google
              </motion.button>

              <motion.button
                type="button"
                className="social-button phone"
                onClick={handlePhoneSignup}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="#4CAF50"/>
                </svg>
                Sign up with Phone
              </motion.button>
            </div>

            <p className="terms">
              By signing up, I agree to Swasth Sathi's{' '}
              <a href="#" className="link">Terms of Service</a> and{' '}
              <a href="#" className="link">Privacy Policy</a>
            </p>
            
            {/* Account Actions */}
            <div className="account-actions">
              <motion.button
                type="button"
                className="account-action-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                </svg>
                Already have account
              </motion.button>
              
              <motion.button
                type="button"
                className="account-action-btn create"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="currentColor"/>
                </svg>
                Create account
              </motion.button>
            </div>
          </motion.form>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default LandingPage;
