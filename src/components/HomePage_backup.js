import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import realTimeDataService from '../services/realTimeDataService';
import tempDataStorage from '../utils/tempDataStorage';
import FooterNavigation from './FooterNavigation';
import { 
  Heart, 
  Activity, 
  Calendar, 
  Pill, 
  Stethoscope,
  User,
  Bell,
  Search,
  Plus,
  TrendingUp,
  Clock,
  MapPin,
  Phone,
  Shield,
  FileText,
  Settings,
  MessageCircle,
  Bot,
  Zap,
  Users,
  Award,
  Edit,
  Save,
  X,
  Globe,
  Languages,
  Mic,
  Video,
  Headphones,
  Smartphone,
  LogOut,
  Cross
} from 'lucide-react';
import './HomePage.css';

const HomePage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userProfile, setUserProfile] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({});
  const [realTimeHealthStats, setRealTimeHealthStats] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [sessionData, setSessionData] = useState(null);
  const [greeting, setGreeting] = useState('');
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
        // Clear temp data on cleanup
        tempDataStorage.clearSessionData();
      };
    }
  }, []);

  // Static health stats as fallback
  const staticHealthStats = [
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

  // Get icon component by name
  const getIconComponent = (iconName) => {
    const icons = { Heart, Activity, TrendingUp };
    return icons[iconName] || Activity;
  };

  // Use real-time data if available, otherwise fallback to static
  const healthStats = realTimeHealthStats ? realTimeHealthStats.map(stat => ({
    ...stat,
    icon: getIconComponent(stat.icon)
  })) : staticHealthStats;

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

  const medications = [
    {
      id: 1,
      name: 'Aspirin',
      dosage: '75mg',
      frequency: 'Once daily',
      time: '9:00 AM',
      remaining: 28
    },
    {
      id: 2,
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily',
      time: '8:00 AM, 8:00 PM',
      remaining: 15
    }
  ];

  const quickActions = [
    { icon: Calendar, label: 'Book Appointment', color: '#3b82f6' },
    { icon: Pill, label: 'Add Medication', color: '#10b981' },
    { icon: FileText, label: 'View Reports', color: '#f59e0b' },
    { icon: MessageCircle, label: 'AI WhatsApp Chat', color: '#25d366' },
    { icon: MapPin, label: 'Find Hospitals', color: '#8b5cf6' },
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
    },
    {
      id: 3,
      title: 'Mental Health Seminar',
      date: '2024-01-30',
      time: '3:00 PM',
      location: 'Online',
      type: 'Webinar',
      attendees: 200
    }
  ];

  const handleProfileSave = () => {
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    setUserProfile(profileData);
    setEditingProfile(false);
  };

  const handleWhatsAppDemo = () => {
    // Open WhatsApp with the specific number
    const phoneNumber = '15551692768';
    const message = encodeURIComponent('🤖 Hi! I want to chat with Swasth Sathi AI health assistant.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
  };


  const handleLogout = () => {
    // Clear user data
    localStorage.removeItem('userProfile');
    
    // Stop real-time data service
    realTimeDataService.stop();
    
    // Clear all user-related state
    setUserProfile(null);
    setProfileData({});
    setRealTimeHealthStats(null);
    setWeatherData(null);
    
    // Navigate back to signup screen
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
            },
          },
          detectRetina: true,
        }}
      <div className="chatbot-content">
        <h2>🤖 AI Health Assistant</h2>
        <h3>Available on WhatsApp & Web</h3>
        <p>Your multilingual medical companion that understands you in your native language</p>
        
        <div className="feature-grid">
                    <div className="feature-item">
                      <Globe size={20} />
                      <span>10+ Indian Languages</span>
                    </div>
                    <div className="feature-item">
                      <Mic size={20} />
                      <span>Voice Messages</span>
                    </div>
                    <div className="feature-item">
                      <Video size={20} />
                      <span>Video Calls</span>
                    </div>
                    <div className="feature-item">
                      <Smartphone size={20} />
                      <span>24/7 Available</span>
                    </div>
                  </div>
                  
                  <div className="cta-buttons">
                    <button 
                      className="whatsapp-btn"
                      onClick={handleWhatsAppDemo}
                    >
                      <MessageCircle size={18} />
                      Chat on WhatsApp
                      <span className="phone-number">+1 (555) 169-2768</span>
                    </button>
                    <button className="web-demo-btn">
                      <Bot size={18} />
                      Try Web Demo
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="capabilities-showcase">
                <h4>🌟 AI Capabilities</h4>
                <div className="capabilities-grid">
                  <div className="capability">
                    <Zap size={16} />
                    <span>Instant Diagnosis</span>
                  </div>
                  <div className="capability">
                    <Shield size={16} />
                    <span>Emergency SOS</span>
                  </div>
                  <div className="capability">
                    <Pill size={16} />
                    <span>Medicine Reminders</span>
                  </div>
                  <div className="capability">
                    <MapPin size={16} />
                    <span>Find Doctors</span>
                  </div>
                  <div className="capability">
                    <Headphones size={16} />
                    <span>Mental Health</span>
                  </div>
                  <div className="capability">
                    <Activity size={16} />
                    <span>Health Tracking</span>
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
            transition={{ duration: 0.6, delay: 0.3 }}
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

          <div className="content-grid">
            {/* Appointments */}
            <motion.section 
              className="appointments-section"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="section-header">
                <h2>Upcoming Appointments</h2>
                <button className="add-btn">
                  <Plus size={16} />
                </button>
              </div>
              <div className="appointments-list">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="appointment-card">
                    <div className="appointment-date">
                      <div className="date-day">{new Date(appointment.date).getDate()}</div>
                      <div className="date-month">
                        {new Date(appointment.date).toLocaleDateString('en', { month: 'short' })}
                      </div>
                    </div>
                    <div className="appointment-details">
                      <h3>{appointment.doctor}</h3>
                      <p className="specialty">{appointment.specialty}</p>
                      <div className="appointment-meta">
                        <span className="time">
                          <Clock size={14} />
                          {appointment.time}
                        </span>
                        <span className="type">{appointment.type}</span>
                      </div>
                    </div>
                    <div className="appointment-actions">
                      <button className="btn-reschedule">Reschedule</button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Events Section */}
            <motion.section 
              className="events-section"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="section-header">
                <h2>Upcoming Events</h2>
                <button 
                  className="view-all-btn"
                  onClick={() => navigate('/events')}
                >
                  View All Events
                </button>
              </div>
              <div className="events-list">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="event-card">
                    <div className="event-date">
                      <div className="date-day">{new Date(event.date).getDate()}</div>
                      <div className="date-month">
                        {new Date(event.date).toLocaleDateString('en', { month: 'short' })}
                      </div>
                    </div>
                    <div className="event-details">
                      <h3>{event.title}</h3>
                      <p className="event-type">{event.type}</p>
                      <div className="event-meta">
                        <span className="time">
                          <Clock size={14} />
                          {event.time}
                        </span>
                        <span className="location">
                          <MapPin size={14} />
                          {event.location}
                        </span>
                        <span className="attendees">
                          <Users size={14} />
                          {event.attendees} attending
                        </span>
                      </div>
                    </div>
                    <div className="event-actions">
                      <button className="btn-join">Join</button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>


          {/* Emergency Contact */}
          <motion.section 
            className="emergency-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <div className="emergency-card">
              <div className="emergency-icon">
                <Shield size={24} />
              </div>
              <div className="emergency-content">
                <h3>Emergency Services</h3>
                <p>24/7 medical assistance available</p>
              </div>
              <button className="emergency-btn">
                <Phone size={18} />
                Call Now
              </button>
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

    </div>
  );
};

export default HomePage;
