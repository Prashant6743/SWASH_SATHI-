import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import realTimeDataService from '../services/realTimeDataService';
import tempDataStorage from '../utils/tempDataStorage';
import MedicalChatbot from './MedicalChatbot';
import AboutUs from './AboutUs';
import { 
  Heart, 
  Activity, 
  Calendar, 
  Pill, 
  Stethoscope,
  User,
  Bell,
  Plus,
  TrendingUp,
  Clock,
  MapPin,
  Phone,
  Shield,
  FileText,
  MessageCircle,
  Bot,
  Zap,
  Users,
  Edit,
  Save,
  X,
  Cross
} from 'lucide-react';
import './HomePage.css';

const HomePage = () => {
  const [userProfile, setUserProfile] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({});
  const [realTimeHealthStats, setRealTimeHealthStats] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [sessionData, setSessionData] = useState(null);
  const [greeting, setGreeting] = useState('');
  const [showChatbot, setShowChatbot] = useState(false);
  const [showAboutUs, setShowAboutUs] = useState(false);
  const navigate = useNavigate();

  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async container => {
    // console.log(container);
  }, []);

  useEffect(() => {
    // Load user profile from localStorage
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setUserProfile(profile);
      setProfileData(profile);
      
      // Listen for profile open events from footer navigation
      const handleOpenProfile = () => {
        setShowProfile(true);
      };
      
      window.addEventListener('openProfile', handleOpenProfile);
      
      // Initialize temp data storage for this session
      const tempData = tempDataStorage.getSessionData();
      setSessionData(tempData);
      
      // Set dynamic greeting based on time and user name
      const userGreeting = tempDataStorage.getGreeting(profile.firstName || 'User');
      setGreeting(userGreeting);
      
      // Start real-time data service for logged-in users
      setIsDataLoading(true);
      realTimeDataService.start();
      
      // Subscribe to real-time health data
      const unsubscribeHealth = realTimeDataService.subscribe('healthVitals', (vitals) => {
        const formattedStats = realTimeDataService.getFormattedHealthStats();
        setRealTimeHealthStats(formattedStats);
        setIsDataLoading(false);
      });
      
      // Subscribe to weather data
      const unsubscribeWeather = realTimeDataService.subscribe('weather', (weather) => {
        setWeatherData(weather);
      });
      
      // Initial data load
      setTimeout(() => {
        realTimeDataService.updateHealthVitals();
        realTimeDataService.updateWeatherData();
      }, 1000);
      
      // Cleanup subscriptions on unmount
      return () => {
        unsubscribeHealth();
        unsubscribeWeather();
        realTimeDataService.stop();
        window.removeEventListener('openProfile', handleOpenProfile);
      };
    }
  }, []);

  // Use session data for health stats if available, otherwise fallback to static
  const healthStats = sessionData ? [
    { 
      icon: Heart, 
      label: 'Heart Rate', 
      value: sessionData.healthData.heartRate, 
      unit: 'bpm', 
      status: 'normal',
      color: '#ef4444'
    },
    { 
      icon: Activity, 
      label: 'Blood Pressure', 
      value: `${sessionData.healthData.bloodPressure.systolic}/${sessionData.healthData.bloodPressure.diastolic}`, 
      unit: 'mmHg', 
      status: 'normal',
      color: '#3b82f6'
    },
    { 
      icon: TrendingUp, 
      label: 'BMI', 
      value: sessionData.healthData.bmi, 
      unit: 'kg/m²', 
      status: 'healthy',
      color: '#10b981'
    },
    { 
      icon: Activity, 
      label: 'Steps Today', 
      value: sessionData.healthData.steps.toLocaleString(), 
      unit: 'steps', 
      status: 'good',
      color: '#f59e0b'
    }
  ] : [
    { 
      icon: Heart, 
      label: 'Heart Rate', 
      value: '72', 
      unit: 'bpm', 
      status: 'normal',
      color: '#ef4444'
    },
    { 
      icon: Activity, 
      label: 'Blood Pressure', 
      value: '120/80', 
      unit: 'mmHg', 
      status: 'normal',
      color: '#3b82f6'
    },
    { 
      icon: TrendingUp, 
      label: 'BMI', 
      value: '23.5', 
      unit: 'kg/m²', 
      status: 'healthy',
      color: '#10b981'
    },
    { 
      icon: Activity, 
      label: 'Steps Today', 
      value: '8,432', 
      unit: 'steps', 
      status: 'good',
      color: '#f59e0b'
    }
  ];

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Priya Sharma',
      specialty: 'Cardiologist',
      date: '2024-01-15',
      time: '10:30 AM',
      type: 'Regular Checkup'
    },
    {
      id: 2,
      doctor: 'Dr. Rajesh Kumar',
      specialty: 'General Physician',
      date: '2024-01-18',
      time: '2:00 PM',
      type: 'Follow-up'
    }
  ];

  const quickActions = [
    { icon: MessageCircle, label: 'AI WhatsApp Chat', color: '#25d366' },
    { icon: MapPin, label: 'Find Hospitals', color: '#8b5cf6' },
    { icon: Users, label: 'About Us', color: '#4ade80' },
    { icon: Phone, label: 'Emergency Call', color: '#ef4444' }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Health Awareness Week',
      date: '2024-01-20',
      time: '10:00 AM',
      location: 'Community Center',
      type: 'Workshop',
      attendees: 45
    },
    {
      id: 2,
      title: 'Free Health Checkup Camp',
      date: '2024-01-25',
      time: '9:00 AM',
      location: 'City Hospital',
      type: 'Medical Camp',
      attendees: 120
    }
  ];

  const handleProfileSave = () => {
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    setUserProfile(profileData);
    setEditingProfile(false);
  };

  const handleWhatsAppDemo = () => {
    const phoneNumber = '15551692768';
    const message = encodeURIComponent('🤖 Hi! I want to chat with Swasth Sathi AI health assistant.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    realTimeDataService.stop();
    setUserProfile(null);
    setProfileData({});
    setRealTimeHealthStats(null);
    setWeatherData(null);
    navigate('/signup', { replace: true });
  };

  return (
    <div className="home-page medical-pattern">
      {/* Web3 Particle Background */}
      <Particles
        id="home-particles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 60,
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
                quantity: 2,
              },
              repulse: {
                distance: 80,
                duration: 0.4,
              },
            },
          },
          particles: {
            color: {
              value: ["#4ade80", "#10b981"],
            },
            links: {
              color: "#4ade80",
              distance: 120,
              enable: true,
              opacity: 0.15,
              width: 1,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: {
                default: "bounce",
              },
              random: false,
              speed: 0.8,
              straight: false,
            },
            number: {
              density: {
                enable: true,
                area: 1200,
              },
              value: 40,
            },
            opacity: {
              value: 0.2,
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 1, max: 3 },
            },
          },
          detectRetina: true,
        }}
      />

      {/* Simple Header Navigation */}
      <motion.header 
        className="simple-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="header-container">
          <motion.div 
            className="brand-logo"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="logo-circle">
              <Cross size={20} />
            </div>
            <span className="brand-text">Swasthya Sathi</span>
          </motion.div>
          
          <motion.nav 
            className="header-nav"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.button 
              className="nav-button active"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Dashboard
            </motion.button>
            <motion.button 
              className="nav-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/events')}
            >
              Events
            </motion.button>
            <motion.button 
              className="nav-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/hospitals')}
            >
              Hospitals
            </motion.button>
          </motion.nav>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="home-main">
        <div className="main-content">
          {/* Welcome Section */}
          <motion.section 
            className="welcome-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="welcome-card">
              <div className="welcome-text">
                <h1>{greeting || `Good Morning, ${userProfile?.firstName || 'User'}! 🌅`}</h1>
                <p>Here's your health summary for today</p>
                {sessionData && (
                  <div className="session-info">
                    <span className="session-badge">Session Active</span>
                    <span className="last-updated">
                      Updated: {new Date(sessionData.lastUpdated).toLocaleTimeString()}
                    </span>
                  </div>
                )}
              </div>
              <div className="weather-info">
                <div className="weather-icon">{weatherData?.icon || tempDataStorage.getTimeBasedEmoji()}</div>
                <div className="weather-details">
                  <span className="temperature">{weatherData?.temperature || 24}°C</span>
                  <span className="condition">{weatherData?.condition || 'Partly Cloudy'}</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* WhatsApp AI Chatbot Frame */}
          <motion.section 
            className="ai-chatbot-hero"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="chatbot-hero-card">
              <div className="hero-badge">
                <Bot size={16} />
                <span>AI Health Assistant</span>
              </div>
              
              <div className="chatbot-main">
                <div className="chatbot-visual">
                  <motion.div 
                    className="phone-mockup"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="phone-screen">
                      <div className="whatsapp-header">
                        <div className="wa-avatar">
                          <Bot size={20} />
                        </div>
                        <div className="wa-info">
                          <h4>Swasth Sathi AI</h4>
                          <span>Online • Ready to Help</span>
                        </div>
                      </div>
                      <div className="chat-messages">
                        <motion.div 
                          className="message received"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 }}
                        >
                          <p>🌍 Hello! I'm your health companion</p>
                        </motion.div>
                        <motion.div 
                          className="message received"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.7 }}
                        >
                          <p>💊 How can I help with your health today?</p>
                        </motion.div>
                        <motion.div 
                          className="message sent"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.9 }}
                        >
                          <p>Check my symptoms</p>
                        </motion.div>
                        <motion.div 
                          className="message received"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.1 }}
                        >
                          <p>🔍 I can help analyze your symptoms...</p>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </div>
                
                <div className="chatbot-content">
                  <h2>🤖 AI Health Assistant</h2>
                  <h3>Available on WhatsApp & Web</h3>
                  <p>Your intelligent medical companion that provides instant health guidance and support</p>
                  
                  <div className="feature-grid">
                    <motion.div 
                      className="feature-item"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Zap size={20} />
                      <span>Instant Diagnosis</span>
                    </motion.div>
                    <motion.div 
                      className="feature-item"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Shield size={20} />
                      <span>Emergency SOS</span>
                    </motion.div>
                    <motion.div 
                      className="feature-item"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Pill size={20} />
                      <span>Medicine Reminders</span>
                    </motion.div>
                    <motion.div 
                      className="feature-item"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Activity size={20} />
                      <span>Health Tracking</span>
                    </motion.div>
                  </div>
                  
                  <div className="cta-buttons">
                    <motion.button 
                      className="whatsapp-btn"
                      onClick={handleWhatsAppDemo}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <MessageCircle size={18} />
                      Chat on WhatsApp
                      <span className="phone-number">+1 (555) 169-2768</span>
                    </motion.button>
                    <motion.button 
                      className="web-demo-btn"
                      onClick={() => setShowChatbot(true)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Bot size={18} />
                      Try Web Demo
                    </motion.button>
                  </div>
                  
                  <div className="voice-assistant-info">
                    <motion.div 
                      className="voice-badge"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.5 }}
                    >
                      🎤 Voice Assistant Available - Look for the voice chat widget!
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Quick Actions */}
          <motion.section 
            className="quick-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2>Quick Actions</h2>
            <div className="actions-grid">
              {quickActions.map((action, index) => (
                <motion.button
                  key={index}
                  className="action-card"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ '--accent-color': action.color }}
                  onClick={() => {
                    if (action.label === 'AI WhatsApp Chat') {
                      handleWhatsAppDemo();
                    } else if (action.label === 'Find Hospitals') {
                      navigate('/hospitals');
                    } else if (action.label === 'About Us') {
                      setShowAboutUs(true);
                    }
                  }}
                >
                  <div className="action-icon">
                    <action.icon size={24} />
                  </div>
                  <span>{action.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.section>

          {/* Profile Modal */}
          {showProfile && (
            <motion.div 
              className="profile-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setShowProfile(false)}
            >
              <motion.div 
                className="profile-modal"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="profile-header">
                  <h2>My Profile</h2>
                  <div className="profile-actions">
                    {editingProfile ? (
                      <>
                        <button className="btn-save" onClick={handleProfileSave}>
                          <Save size={16} />
                          Save
                        </button>
                        <button className="btn-cancel" onClick={() => setEditingProfile(false)}>
                          <X size={16} />
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button className="btn-edit" onClick={() => setEditingProfile(true)}>
                        <Edit size={16} />
                        Edit
                      </button>
                    )}
                    <button className="btn-close" onClick={() => setShowProfile(false)}>
                      <X size={16} />
                    </button>
                  </div>
                </div>
                
                <div className="profile-content">
                  {userProfile ? (
                    <div className="profile-sections">
                      <div className="profile-section">
                        <h3>Personal Information</h3>
                        <div className="profile-fields">
                          <div className="field-group">
                            <label>Name:</label>
                            {editingProfile ? (
                              <input 
                                type="text" 
                                value={profileData.firstName || ''}
                                onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                              />
                            ) : (
                              <span>{userProfile.firstName} {userProfile.lastName}</span>
                            )}
                          </div>
                          <div className="field-group">
                            <label>Email:</label>
                            {editingProfile ? (
                              <input 
                                type="email" 
                                value={profileData.email || ''}
                                onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                              />
                            ) : (
                              <span>{userProfile.email}</span>
                            )}
                          </div>
                          <div className="field-group">
                            <label>Phone:</label>
                            {editingProfile ? (
                              <input 
                                type="tel" 
                                value={profileData.phone || ''}
                                onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                              />
                            ) : (
                              <span>{userProfile.phone}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="profile-section">
                        <h3>Health Information</h3>
                        <div className="profile-fields">
                          <div className="field-group">
                            <label>Blood Group:</label>
                            <span>{userProfile.bloodGroup}</span>
                          </div>
                          <div className="field-group">
                            <label>Height:</label>
                            <span>{userProfile.height} cm</span>
                          </div>
                          <div className="field-group">
                            <label>Weight:</label>
                            <span>{userProfile.weight} kg</span>
                          </div>
                          <div className="field-group">
                            <label>Allergies:</label>
                            <span>
                              {userProfile.allergies?.map(a => a.label).join(', ') || 'None'}
                            </span>
                          </div>
                          <div className="field-group">
                            <label>Medications:</label>
                            <span>
                              {userProfile.medications?.map(m => m.label).join(', ') || 'None'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p>No profile data available. Please complete registration.</p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Medical Chatbot */}
      <MedicalChatbot 
        isOpen={showChatbot} 
        onClose={() => setShowChatbot(false)} 
      />

      {/* About Us Modal */}
      <AboutUs 
        isOpen={showAboutUs} 
        onClose={() => setShowAboutUs(false)} 
      />
    </div>
  );
};

export default HomePage;
