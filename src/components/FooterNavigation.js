import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  Calendar, 
  MapPin, 
  User, 
  LogOut,
  Settings,
  Bell
} from 'lucide-react';
import './FooterNavigation.css';

const FooterNavigation = ({ userProfile, onLogout, onProfileClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const navItems = [
    { 
      id: 'dashboard', 
      icon: Activity, 
      label: 'Dashboard', 
      path: '/home',
      color: '#3b82f6'
    },
    { 
      id: 'events', 
      icon: Calendar, 
      label: 'Events', 
      path: '/events',
      color: '#10b981'
    },
    { 
      id: 'hospitals', 
      icon: MapPin, 
      label: 'Hospitals', 
      path: '/hospitals',
      color: '#8b5cf6'
    },
    { 
      id: 'profile', 
      icon: User, 
      label: 'Profile', 
      path: null,
      color: '#ef4444',
      isProfile: true
    }
  ];

  const getActiveTab = () => {
    const path = location.pathname;
    if (path === '/home') return 'dashboard';
    if (path === '/events') return 'events';
    if (path === '/hospitals') return 'hospitals';
    return 'dashboard';
  };

  const handleNavClick = (item) => {
    if (item.isProfile) {
      setShowProfileMenu(!showProfileMenu);
    } else if (item.path) {
      navigate(item.path);
      setShowProfileMenu(false);
    }
  };


  const handleLogout = () => {
    setShowProfileMenu(false);
    onLogout();
  };

  const activeTab = getActiveTab();

  return (
    <>
      {/* Profile Menu Overlay */}
      <AnimatePresence>
        {showProfileMenu && (
          <motion.div 
            className="profile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowProfileMenu(false)}
          >
            <motion.div 
              className="profile-menu"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* User Info */}
              <div className="profile-menu-header">
                <div className="profile-avatar">
                  {userProfile?.firstName ? (
                    <span className="profile-initials">
                      {userProfile.firstName.charAt(0)}{userProfile.lastName?.charAt(0) || ''}
                    </span>
                  ) : (
                    <User size={24} />
                  )}
                </div>
                <div className="profile-info">
                  <h3>{userProfile?.firstName || 'User'} {userProfile?.lastName || ''}</h3>
                  <p>{userProfile?.email || 'user@example.com'}</p>
                </div>
              </div>

              {/* Menu Items */}
              <div className="profile-menu-items">
                <button 
                  className="profile-menu-item"
                  onClick={() => {
                    onProfileClick();
                    setShowProfileMenu(false);
                  }}
                >
                  <User size={20} />
                  <span>View Profile</span>
                </button>

                <button className="profile-menu-item">
                  <Settings size={20} />
                  <span>Settings</span>
                </button>

                <button className="profile-menu-item">
                  <Bell size={20} />
                  <span>Notifications</span>
                </button>

                <div className="menu-divider"></div>

                <button 
                  className="profile-menu-item logout-item"
                  onClick={handleLogout}
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Navigation */}
      <motion.footer 
        className="footer-navigation"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="nav-container">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const IconComponent = item.icon;
            
            return (
              <motion.button
                key={item.id}
                className={`nav-item ${isActive ? 'active' : ''} ${item.isProfile ? 'profile-nav' : ''}`}
                onClick={() => handleNavClick(item)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ '--accent-color': item.color }}
              >
                <div className="nav-icon-container">
                  <IconComponent size={22} />
                  {isActive && (
                    <motion.div 
                      className="active-indicator"
                      layoutId="activeIndicator"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </div>
                <span className="nav-label">{item.label}</span>
                
                {/* Profile badge */}
                {item.isProfile && userProfile && (
                  <div className="profile-badge">
                    <span className="profile-initials-small">
                      {userProfile.firstName?.charAt(0) || 'U'}
                    </span>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Floating Action Button */}
        <motion.button 
          className="fab"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
        >
          <Activity size={24} />
        </motion.button>
      </motion.footer>
    </>
  );
};

export default FooterNavigation;
