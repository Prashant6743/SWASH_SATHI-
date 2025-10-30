import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import SignupFlow from './components/SignupFlow';
import HomePage from './components/HomePage';
import EventsPage from './components/EventsPage';
import HospitalFinder from './components/HospitalFinder';
import FooterNavigation from './components/FooterNavigation';
import ConvAIWidget from './components/ConvAIWidget';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

// Component to handle footer navigation logic
const AppContent = ({ isSignedUp, setIsSignedUp }) => {
  const location = useLocation();
  const [userProfile, setUserProfile] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
    
    // Listen for profile open/close events
    const handleProfileOpen = () => {
      setIsProfileOpen(true);
    };
    
    const handleProfileClose = () => {
      setIsProfileOpen(false);
    };
    
    window.addEventListener('openProfile', handleProfileOpen);
    window.addEventListener('closeProfile', handleProfileClose);
    
    return () => {
      window.removeEventListener('openProfile', handleProfileOpen);
      window.removeEventListener('closeProfile', handleProfileClose);
    };
  }, [isSignedUp]);
  
  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    setUserProfile(null);
    setIsSignedUp(false);
    // Trigger splash screen and then redirect to signup
    window.location.reload();
  };
  
  const handleProfileClick = () => {
    // Navigate to home page and trigger profile modal
    if (location.pathname !== '/home') {
      navigate('/home');
    }
    // Use a small delay to ensure navigation completes
    setTimeout(() => {
      const event = new CustomEvent('openProfile');
      window.dispatchEvent(event);
    }, 100);
  };
  
  const showFooter = isSignedUp && !location.pathname.includes('/signup') && !isProfileOpen;
  
  return (
    <>
      <AnimatePresence mode="wait">
        <Routes>
          <Route 
            path="/" 
            element={
              isSignedUp ? 
              <Navigate to="/home" replace /> : 
              <Navigate to="/signup" replace />
            } 
          />
          <Route 
            path="/signup" 
            element={
              <SignupFlow onComplete={() => setIsSignedUp(true)} />
            } 
          />
          <Route 
            path="/home" 
            element={
              isSignedUp ? 
              <ErrorBoundary><HomePage /></ErrorBoundary> : 
              <Navigate to="/signup" replace />
            } 
          />
          <Route 
            path="/events" 
            element={
              isSignedUp ? 
              <EventsPage onBack={() => window.history.back()} /> : 
              <Navigate to="/signup" replace />
            } 
          />
          <Route 
            path="/hospitals" 
            element={
              isSignedUp ? 
              <HospitalFinder onBack={() => window.history.back()} /> : 
              <Navigate to="/signup" replace />
            } 
          />
        </Routes>
      </AnimatePresence>
      
      {showFooter && (
        <FooterNavigation 
          userProfile={userProfile}
          onLogout={handleLogout}
          onProfileClick={handleProfileClick}
        />
      )}
      
      {/* ConvAI Widget - Only show when user is signed up */}
      {isSignedUp && <ConvAIWidget />}
    </>
  );
};

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    // Check if user has already completed registration
    const checkUserStatus = () => {
      const savedProfile = localStorage.getItem('userProfile');
      setIsSignedUp(!!savedProfile);
    };
    
    // Initial check
    checkUserStatus();
    
    // Listen for storage changes (for logout detection)
    const handleStorageChange = (e) => {
      if (e.key === 'userProfile') {
        checkUserStatus();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);

    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
  // Also check for direct localStorage changes within the same tab
  useEffect(() => {
    const interval = setInterval(() => {
      const savedProfile = localStorage.getItem('userProfile');
      const currentStatus = !!savedProfile;
      if (currentStatus !== isSignedUp) {
        setIsSignedUp(currentStatus);
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isSignedUp]);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <Router>
      <div className="App">
        <AppContent isSignedUp={isSignedUp} setIsSignedUp={setIsSignedUp} />
      </div>
    </Router>
  );
}

export default App;
