import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Edit3, 
  Save, 
  X, 
  Camera, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar,
  Heart,
  Ruler,
  Scale,
  Droplet,
  AlertCircle,
  Pill,
  ArrowLeft
} from 'lucide-react';
import './ProfilePage.css';

const ProfilePage = ({ userProfile, onUpdateProfile, onClose }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(userProfile || {});
  const [activeTab, setActiveTab] = useState('personal');

  useEffect(() => {
    setEditedProfile(userProfile || {});
    
    // Add body class and prevent scroll when profile is open
    document.body.classList.add('profile-open');
    document.body.style.overflow = 'hidden';
    
    // Dispatch open event to hide footer
    window.dispatchEvent(new CustomEvent('openProfile'));
    
    // Cleanup function to restore body scroll and show footer
    return () => {
      document.body.classList.remove('profile-open');
      document.body.style.overflow = 'unset';
      window.dispatchEvent(new CustomEvent('closeProfile'));
    };
  }, [userProfile]);

  const handleSave = () => {
    onUpdateProfile(editedProfile);
    localStorage.setItem('userProfile', JSON.stringify(editedProfile));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(userProfile || {});
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleClose = () => {
    // Remove body class and restore scroll before closing
    document.body.classList.remove('profile-open');
    document.body.style.overflow = 'unset';
    // Dispatch close event to show footer
    window.dispatchEvent(new CustomEvent('closeProfile'));
    onClose();
  };

  const tabs = [
    { id: 'personal', label: 'Personal', icon: User },
    { id: 'health', label: 'Health', icon: Heart },
    { id: 'medical', label: 'Medical', icon: Pill }
  ];

  const renderPersonalInfo = () => (
    <div className="profile-section">
      <div className="form-grid">
        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            value={editedProfile.firstName || ''}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
          />
        </div>
        
        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            value={editedProfile.lastName || ''}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
          />
        </div>
        
        <div className="form-group">
          <label><Mail size={16} /> Email</label>
          <input
            type="email"
            value={editedProfile.email || ''}
            onChange={(e) => handleInputChange('email', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
          />
        </div>
        
        <div className="form-group">
          <label><Phone size={16} /> Phone</label>
          <input
            type="tel"
            value={editedProfile.phone || ''}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
          />
        </div>
        
        <div className="form-group">
          <label><Calendar size={16} /> Date of Birth</label>
          <input
            type="date"
            value={editedProfile.dateOfBirth || ''}
            onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
          />
        </div>
        
        <div className="form-group">
          <label>Gender</label>
          <select
            value={editedProfile.gender || ''}
            onChange={(e) => handleInputChange('gender', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div className="form-group full-width">
          <label><MapPin size={16} /> Address</label>
          <textarea
            value={editedProfile.address || ''}
            onChange={(e) => handleInputChange('address', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
            rows="3"
          />
        </div>
      </div>
    </div>
  );

  const renderHealthInfo = () => (
    <div className="profile-section">
      <div className="form-grid">
        <div className="form-group">
          <label><Droplet size={16} /> Blood Group</label>
          <select
            value={editedProfile.bloodGroup || ''}
            onChange={(e) => handleInputChange('bloodGroup', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
          >
            <option value="">Select Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>
        
        <div className="form-group">
          <label><Ruler size={16} /> Height (cm)</label>
          <input
            type="number"
            value={editedProfile.height || ''}
            onChange={(e) => handleInputChange('height', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
            placeholder="170"
          />
        </div>
        
        <div className="form-group">
          <label><Scale size={16} /> Weight (kg)</label>
          <input
            type="number"
            value={editedProfile.weight || ''}
            onChange={(e) => handleInputChange('weight', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
            placeholder="70"
          />
        </div>
        
        <div className="form-group">
          <label>Emergency Contact</label>
          <input
            type="tel"
            value={editedProfile.emergencyContact || ''}
            onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
            placeholder="Emergency contact number"
          />
        </div>
        
        <div className="form-group full-width">
          <label><AlertCircle size={16} /> Known Allergies</label>
          <textarea
            value={editedProfile.allergies || ''}
            onChange={(e) => handleInputChange('allergies', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
            rows="3"
            placeholder="List any known allergies..."
          />
        </div>
      </div>
    </div>
  );

  const renderMedicalInfo = () => (
    <div className="profile-section">
      <div className="form-grid">
        <div className="form-group full-width">
          <label><Pill size={16} /> Current Medications</label>
          <textarea
            value={editedProfile.medications || ''}
            onChange={(e) => handleInputChange('medications', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
            rows="4"
            placeholder="List current medications and dosages..."
          />
        </div>
        
        <div className="form-group full-width">
          <label>Medical History</label>
          <textarea
            value={editedProfile.medicalHistory || ''}
            onChange={(e) => handleInputChange('medicalHistory', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
            rows="4"
            placeholder="Previous surgeries, chronic conditions, etc..."
          />
        </div>
        
        <div className="form-group full-width">
          <label>Family Medical History</label>
          <textarea
            value={editedProfile.familyHistory || ''}
            onChange={(e) => handleInputChange('familyHistory', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
            rows="3"
            placeholder="Family history of diseases..."
          />
        </div>
        
        <div className="form-group">
          <label>Insurance Provider</label>
          <input
            type="text"
            value={editedProfile.insurance || ''}
            onChange={(e) => handleInputChange('insurance', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
            placeholder="Insurance company name"
          />
        </div>
        
        <div className="form-group">
          <label>Policy Number</label>
          <input
            type="text"
            value={editedProfile.policyNumber || ''}
            onChange={(e) => handleInputChange('policyNumber', e.target.value)}
            disabled={!isEditing}
            className="profile-input"
            placeholder="Insurance policy number"
          />
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return renderPersonalInfo();
      case 'health':
        return renderHealthInfo();
      case 'medical':
        return renderMedicalInfo();
      default:
        return renderPersonalInfo();
    }
  };

  return (
    <motion.div 
      className="profile-page-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <motion.div 
        className="profile-page"
        initial={{ y: "100%", opacity: 0.8 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "100%", opacity: 0.8 }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 30,
          mass: 0.8
        }}
      >
        {/* Header */}
        <div className="profile-header">
          <button className="back-button" onClick={handleClose}>
            <ArrowLeft size={20} />
          </button>
          
          <div className="profile-avatar-section">
            <div className="profile-avatar-large">
              {userProfile?.firstName ? (
                <span className="profile-initials-large">
                  {userProfile.firstName.charAt(0)}{userProfile.lastName?.charAt(0) || ''}
                </span>
              ) : (
                <User size={40} />
              )}
              <button className="avatar-edit-button">
                <Camera size={16} />
              </button>
            </div>
            <div className="profile-header-info">
              <h2>{userProfile?.firstName || 'User'} {userProfile?.lastName || ''}</h2>
              <p>{userProfile?.email || 'user@example.com'}</p>
            </div>
          </div>

          <div className="profile-actions">
            {!isEditing ? (
              <button 
                className="edit-button"
                onClick={() => setIsEditing(true)}
              >
                <Edit3 size={18} />
                Edit Profile
              </button>
            ) : (
              <div className="edit-actions">
                <button 
                  className="save-button"
                  onClick={handleSave}
                >
                  <Save size={18} />
                  Save
                </button>
                <button 
                  className="cancel-button"
                  onClick={handleCancel}
                >
                  <X size={18} />
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="profile-tabs">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <IconComponent size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="profile-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProfilePage;
