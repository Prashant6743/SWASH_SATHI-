import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import LandingPage from './components/LandingPage';
import HomePage from './components/HomePage';

function App() {
  const [currentPage, setCurrentPage] = useState('splash');

  const handleSplashComplete = () => {
    setCurrentPage('landing');
  };

  const handleSignUpComplete = () => {
    setCurrentPage('home');
  };

  const renderCurrentPage = () => {
    switch(currentPage) {
      case 'splash':
        return <SplashScreen onComplete={handleSplashComplete} />;
      case 'landing':
        return <LandingPage onSignUpComplete={handleSignUpComplete} />;
      case 'home':
        return <HomePage />;
      default:
        return <SplashScreen onComplete={handleSplashComplete} />;
    }
  };

  return (
    <div className="App">
      {renderCurrentPage()}
    </div>
  );
}

export default App;
