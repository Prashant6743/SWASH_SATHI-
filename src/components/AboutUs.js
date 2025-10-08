import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import realTimeStatsService from '../services/realTimeStatsService';
import { 
  Heart, 
  Users, 
  Shield, 
  Award,
  Target,
  Globe,
  Stethoscope,
  Brain,
  Zap,
  CheckCircle,
  ArrowRight,
  Star,
  Phone,
  Mail,
  MapPin,
  X,
  Bot,
  MessageCircle
} from 'lucide-react';
import './AboutUs.css';

const AboutUs = ({ isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState('mission');
  const [realTimeStats, setRealTimeStats] = useState({
    activeUsers: '200+',
    partnerHospitals: '100+',
    uptime: '99.9%',
    citiesCovered: '2+'
  });
  const [systemStatus, setSystemStatus] = useState(null);
  const [userActivity, setUserActivity] = useState(null);

  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async container => {
    // console.log(container);
  }, []);

  // Real-time data effects
  useEffect(() => {
    if (isOpen) {
      // Start real-time updates when modal opens
      realTimeStatsService.startRealTimeUpdates();
      
      // Subscribe to statistics updates
      const unsubscribe = realTimeStatsService.subscribe((newStats) => {
        setRealTimeStats(newStats);
      });

      // Update system status every 5 seconds
      const statusInterval = setInterval(() => {
        setSystemStatus(realTimeStatsService.getSystemStatus());
      }, 5000);

      // Update user activity every 4 seconds
      const activityInterval = setInterval(() => {
        setUserActivity(realTimeStatsService.getUserActivity());
      }, 4000);

      // Initial updates
      setRealTimeStats(realTimeStatsService.getCurrentStats());
      setSystemStatus(realTimeStatsService.getSystemStatus());
      setUserActivity(realTimeStatsService.getUserActivity());

      // Cleanup function
      return () => {
        unsubscribe();
        realTimeStatsService.stopRealTimeUpdates();
        clearInterval(statusInterval);
        clearInterval(activityInterval);
      };
    }
  }, [isOpen]);

  const teamMembers = [
    {
      name: 'Prashant Kumar',
      role: 'Founder & CEO',
      image: '👨‍💼',
      description: 'Visionary leader driving healthcare innovation and digital transformation'
    },
    {
      name: 'Nisha Patwal',
      role: 'Chief Technology Officer',
      image: '👩‍💻',
      description: 'Tech expert architecting scalable healthcare solutions and AI systems'
    },
    {
      name: 'Prithvi Raj Sharma',
      role: 'Lead Developer & Co-Founder',
      image: '👨‍💻',
      description: 'Full-stack developer creating seamless user experiences and robust backends'
    },
    {
      name: 'Ayush Kumar',
      role: 'Head of Product & Design',
      image: '👨‍🎨',
      description: 'Product strategist and UX designer crafting intuitive healthcare interfaces'
    },
    {
      name: 'Asuneeta Sahu',
      role: 'Medical Advisor & Research Head',
      image: '👩‍⚕️',
      description: 'Medical professional ensuring clinical accuracy and patient-centered solutions'
    }
  ];

  const achievements = [
    { icon: Users, number: realTimeStats.activeUsers, label: 'Active Users', isLive: true },
    { icon: Stethoscope, number: realTimeStats.partnerHospitals, label: 'Partner Hospitals', isLive: true },
    { icon: Award, number: realTimeStats.uptime, label: 'Uptime', isLive: true },
    { icon: Globe, number: realTimeStats.citiesCovered, label: 'Cities Covered', isLive: true }
  ];

  const features = [
    {
      icon: Bot,
      title: '24/7 Voice Chatbot',
      description: 'Always-available AI voice assistant providing instant medical guidance in Hindi & English'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Medical Bot',
      description: '24/7 WhatsApp chatbot for easy health consultations in both Hindi and English languages'
    },
    {
      icon: Brain,
      title: 'AI-Powered Diagnosis',
      description: 'Advanced AI algorithms for accurate symptom analysis and personalized health recommendations'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'End-to-end encryption ensuring your health data remains completely confidential and safe'
    }
  ];

  if (!isOpen) return null;

  return (
    <motion.div 
      className="about-us-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="about-us-container">
        {/* Particle Background */}
        <Particles
          id="about-particles"
          init={particlesInit}
          loaded={particlesLoaded}
          options={{
            background: { color: { value: "transparent" } },
            fpsLimit: 60,
            interactivity: {
              events: {
                onClick: { enable: true, mode: "push" },
                onHover: { enable: true, mode: "repulse" },
                resize: true,
              },
              modes: {
                push: { quantity: 2 },
                repulse: { distance: 80, duration: 0.4 },
              },
            },
            particles: {
              color: { value: ["#4ade80", "#10b981"] },
              links: {
                color: "#4ade80",
                distance: 120,
                enable: true,
                opacity: 0.1,
                width: 1,
              },
              move: {
                direction: "none",
                enable: true,
                outModes: { default: "bounce" },
                random: false,
                speed: 0.5,
                straight: false,
              },
              number: {
                density: { enable: true, area: 1200 },
                value: 30,
              },
              opacity: { value: 0.15 },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 2 } },
            },
            detectRetina: true,
          }}
        />

        <motion.div 
          className="about-content"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="about-header">
            <div className="header-content">
              <div className="brand-section">
                <div className="brand-icon">
                  <Heart size={32} />
                </div>
                <div>
                  <h1>Swasthya Sathi</h1>
                  <p>Your Digital Health Companion</p>
                </div>
              </div>
              <button className="close-btn" onClick={onClose}>
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="about-nav">
            {[
              { id: 'mission', label: 'Our Mission', icon: Target },
              { id: 'features', label: 'Features', icon: Zap },
              { id: 'team', label: 'Our Team', icon: Users },
              { id: 'contact', label: 'Contact', icon: Phone }
            ].map(({ id, label, icon: Icon }) => (
              <motion.button
                key={id}
                className={`nav-tab ${activeSection === id ? 'active' : ''}`}
                onClick={() => setActiveSection(id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={18} />
                {label}
              </motion.button>
            ))}
          </div>

          {/* Content Sections */}
          <div className="about-body">
            <AnimatePresence mode="wait">
              {activeSection === 'mission' && (
                <motion.div
                  key="mission"
                  className="section-content"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mission-section">
                    <div className="mission-hero">
                      <h2>Revolutionizing Healthcare Through Technology</h2>
                      <p>At Swasthya Sathi, we believe healthcare should be accessible, intelligent, and personalized for everyone. Our mission is to bridge the gap between patients and quality healthcare using cutting-edge AI technology.</p>
                    </div>

                    <div className="achievements-grid">
                      {achievements.map((achievement, index) => (
                        <motion.div
                          key={index}
                          className="achievement-card"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ y: -5 }}
                        >
                          <div className="achievement-icon">
                            <achievement.icon size={24} />
                            {achievement.isLive && (
                              <div className="live-indicator">
                                <div className="pulse-dot"></div>
                              </div>
                            )}
                          </div>
                          <div className="achievement-number">{achievement.number}</div>
                          <div className="achievement-label">
                            {achievement.label}
                            {achievement.isLive && <span className="live-text">LIVE</span>}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Real-time System Status */}
                    {systemStatus && (
                      <motion.div 
                        className="system-status"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <div className="status-header">
                          <div className="status-indicator" style={{ backgroundColor: systemStatus.color }}>
                            <div className="status-pulse"></div>
                          </div>
                          <div>
                            <h4>System Status: {systemStatus.status}</h4>
                            <p>Last updated: {systemStatus.lastUpdated}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Live Activity Feed */}
                    {userActivity && (
                      <motion.div 
                        className="live-activity"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={userActivity.timestamp}
                      >
                        <div className="activity-indicator">
                          <Zap size={16} />
                        </div>
                        <div className="activity-content">
                          <p>{userActivity.activity}</p>
                          <span>{userActivity.timestamp} • {userActivity.location}</span>
                        </div>
                      </motion.div>
                    )}

                    <div className="vision-section">
                      <h3>Our Vision</h3>
                      <p>To create a world where quality healthcare is just a click away, powered by AI that understands your unique health needs and provides personalized care recommendations.</p>
                      
                      <div className="values-list">
                        {[
                          'Patient-first approach in everything we do',
                          'Innovation driven by real healthcare needs',
                          'Privacy and security as fundamental rights',
                          'Accessibility for all, regardless of location'
                        ].map((value, index) => (
                          <motion.div
                            key={index}
                            className="value-item"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                          >
                            <CheckCircle size={16} />
                            <span>{value}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSection === 'features' && (
                <motion.div
                  key="features"
                  className="section-content"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="features-section">
                    <h2>Cutting-Edge Features</h2>
                    <p>Discover how our advanced technology makes healthcare more accessible and effective</p>

                    <div className="features-grid">
                      {features.map((feature, index) => (
                        <motion.div
                          key={index}
                          className="feature-card"
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ y: -8, scale: 1.02 }}
                        >
                          <div className="feature-icon">
                            <feature.icon size={32} />
                          </div>
                          <h3>{feature.title}</h3>
                          <p>{feature.description}</p>
                          <div className="feature-arrow">
                            <ArrowRight size={16} />
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="tech-stack">
                      <h3>Powered by Advanced Technology</h3>
                      <div className="tech-badges">
                        {['React.js', 'AI/ML', 'Voice AI', 'WhatsApp API', 'Node.js', 'MongoDB', 'AWS Cloud', 'ElevenLabs'].map((tech, index) => (
                          <motion.span
                            key={index}
                            className="tech-badge"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            whileHover={{ scale: 1.1 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                      
                      <div className="language-support">
                        <h4>Multi-Language Support</h4>
                        <div className="language-badges">
                          <span className="language-badge hindi">🇮🇳 हिंदी</span>
                          <span className="language-badge english">🇺🇸 English</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSection === 'team' && (
                <motion.div
                  key="team"
                  className="section-content"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="team-section">
                    <h2>Meet Our Expert Team</h2>
                    <p>Passionate professionals dedicated to transforming healthcare</p>

                    <div className="team-grid">
                      {teamMembers.map((member, index) => (
                        <motion.div
                          key={index}
                          className="team-card"
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ y: -10, scale: 1.03 }}
                        >
                          <div className="member-avatar">
                            <span className="avatar-emoji">{member.image}</span>
                          </div>
                          <h3>{member.name}</h3>
                          <div className="member-role">{member.role}</div>
                          <p>{member.description}</p>
                          <div className="member-rating">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} fill="#fbbf24" color="#fbbf24" />
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="join-team">
                      <h3>Join Our Mission</h3>
                      <p>We're always looking for talented individuals who share our passion for healthcare innovation.</p>
                      <motion.button
                        className="careers-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Users size={18} />
                        View Open Positions
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSection === 'contact' && (
                <motion.div
                  key="contact"
                  className="section-content"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="contact-section">
                    <h2>Get in Touch</h2>
                    <p>We'd love to hear from you. Reach out for support, partnerships, or just to say hello!</p>

                    <div className="contact-grid">
                      <div className="contact-info">
                        <div className="contact-item">
                          <div className="contact-icon">
                            <Phone size={20} />
                          </div>
                          <div>
                            <h4>Phone Support</h4>
                            <p>+91 62077 43363</p>
                            <span>24/7 Emergency Helpline</span>
                          </div>
                        </div>

                        <div className="contact-item">
                          <div className="contact-icon">
                            <Mail size={20} />
                          </div>
                          <div>
                            <h4>Email Us</h4>
                            <p>support@swasthyasathi.com</p>
                            <span>We'll respond within 24 hours</span>
                          </div>
                        </div>

                        <div className="contact-item">
                          <div className="contact-icon">
                            <MapPin size={20} />
                          </div>
                          <div>
                            <h4>Visit Our Office</h4>
                            <p>Tech Park, Bangalore, India</p>
                            <span>Mon-Fri, 9:00 AM - 6:00 PM</span>
                          </div>
                        </div>
                      </div>

                      <div className="contact-form">
                        <h3>Send us a Message</h3>
                        <form className="message-form">
                          <input type="text" placeholder="Your Name" className="form-input" />
                          <input type="email" placeholder="Your Email" className="form-input" />
                          <textarea placeholder="Your Message" rows="4" className="form-textarea"></textarea>
                          <motion.button
                            type="submit"
                            className="submit-btn"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <ArrowRight size={18} />
                            Send Message
                          </motion.button>
                        </form>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AboutUs;
