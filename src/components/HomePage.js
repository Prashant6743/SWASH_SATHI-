import React, { useState } from 'react';
import { motion } from 'framer-motion';
import notificationService from '../services/notificationService';
import './HomePage.css';

const HomePage = () => {
  const [isEventsModalOpen, setIsEventsModalOpen] = useState(false);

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

  // Handler functions
  const handleServiceClick = (service) => {
    // Handle all services with coming soon message
    notificationService.showSystemNotification('info', 
      `${service.title} feature coming soon! Stay tuned for updates.`
    );
  };

  const handleViewAllEvents = () => {
    setIsEventsModalOpen(true);
  };

  const handleCloseEventsModal = () => {
    setIsEventsModalOpen(false);
  };

  const handleEventRegister = (eventTitle) => {
    notificationService.showSystemNotification('success', 
      `Successfully registered for ${eventTitle}! You'll receive confirmation details soon.`
    );
  };

  const handleAmbulanceCall = () => {
    // Open phone dialer with ambulance number
    window.location.href = 'tel:112';
    
    // Show notification
    notificationService.showSystemNotification('info', 
      'Opening dialer for Ambulance Emergency (112)...'
    );
  };

  const handleWhatsAppChat = () => {
    // Open WhatsApp with healthcare support number
    const whatsappNumber = '+919876543210'; // Replace with actual healthcare support number
    const message = 'Hello! I need healthcare assistance from Swasth Sathi.';
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Show notification
    notificationService.showSystemNotification('info', 
      'Opening WhatsApp for healthcare support...'
    );
  };


  const services = [
    {
      id: 2,
      title: "WhatsApp Chatbot",
      description: "Get instant medical advice through our AI chatbot",
      icon: "💬",
      color: "#25D366"
    },
    {
      id: 3,
      title: "Emergency Helpline",
      description: "24/7 emergency medical assistance",
      icon: "🚨",
      color: "#F44336"
    },
    {
      id: 4,
      title: "Find Hospitals",
      description: "Locate nearby hospitals and clinics on map",
      icon: "🏥",
      color: "#2196F3"
    },
    {
      id: 6,
      title: "Health Records",
      description: "Access your medical history and reports",
      icon: "📋",
      color: "#9C27B0"
    }
  ];

  const events = [
    {
      id: 1,
      title: "Blood Donation Camp",
      date: "October 30, 2024",
      time: "8:00 AM - 2:00 PM",
      location: "District Hospital, Main Campus",
      description: "Save lives by donating blood. All blood types needed. Free health checkup included.",
      icon: "🩸",
      color: "#F44336",
      requirements: ["Age 18-65", "Weight above 50kg", "Good health", "Valid ID required"]
    },
    {
      id: 2,
      title: "Nearby Hospital Directory",
      date: "Always Available",
      time: "24/7 Access",
      location: "Online & Mobile App",
      description: "Find nearby hospitals, emergency services, and specialist doctors in your area.",
      icon: "🏥",
      color: "#2196F3",
      requirements: ["Location access", "Internet connection", "Mobile device", "Emergency contacts"]
    },
    {
      id: 3,
      title: "Community Q&A Sessions",
      date: "Every Saturday",
      time: "10:00 AM - 12:00 PM",
      location: "Community Health Center",
      description: "Interactive sessions with healthcare professionals. Ask questions about health, get expert advice, and learn about preventive care.",
      icon: "💬",
      color: "#FF9800",
      requirements: ["Open to all ages", "No registration required", "Bring health questions", "Community members welcome"]
    }
  ];


  return (
    <div className="home-container">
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
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🩺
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
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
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
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        >
          🏥
        </motion.div>
      </div>

      <motion.div 
        className="home-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header Section */}
        <motion.div className="header-section" variants={itemVariants}>
          <motion.h1 
            className="welcome-title"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 1.2,
              type: "spring",
              stiffness: 100,
              damping: 10
            }}
          >
            Welcome to{' '}
            <span className="brand-highlight">Swasth Sathi</span>
          </motion.h1>
          <motion.p className="subtitle" variants={itemVariants}>
            Your AI-powered healthcare companion for rural communities
          </motion.p>
        </motion.div>



        {/* Services Grid */}
        <motion.div className="services-grid" variants={itemVariants}>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="service-card"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleServiceClick(service)}
              style={{ '--service-color': service.color }}
            >
              <div className="service-icon">
                <span>{service.icon}</span>
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <div className="service-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Events Button */}
        <motion.div className="view-events-section" variants={itemVariants}>
          <motion.button
            className="view-all-events-btn"
            onClick={handleViewAllEvents}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="events-icon">📅</span>
            View All Events
          </motion.button>
        </motion.div>

        {/* Quick Actions */}
        <motion.div className="quick-actions" variants={itemVariants}>
          <motion.div className="emergency-buttons" variants={itemVariants}>
            <motion.button
              className="emergency-btn"
              onClick={() => window.location.href = 'tel:108'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="emergency-icon">🚨</span>
              Emergency: 108
            </motion.button>
            
            <motion.button
              className="ambulance-btn"
              onClick={handleAmbulanceCall}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="ambulance-icon">🚑</span>
              Ambulance: 112
            </motion.button>
          </motion.div>
          
          <motion.button
            className="whatsapp-btn"
            onClick={handleWhatsAppChat}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="whatsapp-icon">💬</span>
            Chat on WhatsApp
          </motion.button>
        </motion.div>

        {/* Footer Info */}
        <motion.div className="footer-info" variants={itemVariants}>
          <p>Serving rural communities with accessible healthcare solutions</p>
          <div className="stats">
            <div className="stat">
              <span className="stat-number">1000+</span>
              <span className="stat-label">Patients Served</span>
            </div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Partner Hospitals</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support Available</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Events Modal */}
      {isEventsModalOpen && (
        <motion.div 
          className="events-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCloseEventsModal}
        >
          <motion.div 
            className="events-modal"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="events-modal-header">
              <h2>📅 All Health Events</h2>
              <button className="close-btn" onClick={handleCloseEventsModal}>×</button>
            </div>
            
            <div className="events-modal-content">
              {events.map((event) => (
                <motion.div 
                  key={event.id}
                  className="event-modal-card"
                  whileHover={{ scale: 1.02 }}
                  style={{ '--event-color': event.color }}
                >
                  <div className="event-modal-header">
                    <div className="event-modal-icon">{event.icon}</div>
                    <div className="event-modal-info">
                      <h3>{event.title}</h3>
                      <div className="event-modal-details">
                        <div className="event-detail">
                          <span className="detail-icon">📅</span>
                          <span>{event.date}</span>
                        </div>
                        <div className="event-detail">
                          <span className="detail-icon">⏰</span>
                          <span>{event.time}</span>
                        </div>
                        <div className="event-detail">
                          <span className="detail-icon">📍</span>
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <p className="event-modal-description">{event.description}</p>
                  
                  <div className="event-requirements">
                    <h4>Requirements:</h4>
                    <ul>
                      {event.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <motion.button 
                    className="event-register-btn"
                    onClick={() => handleEventRegister(event.title)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Register Now
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}

    </div>
  );
};

export default HomePage;
