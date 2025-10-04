import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scheduleCalendarReminder } from '../utils/calendarUtils';
import notificationService from '../services/notificationService';
import './AppointmentModal.css';

const AppointmentModal = ({ isOpen, onClose, onConfirm }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    phoneNumber: '',
    email: '',
    doctorName: '',
    specialty: '',
    appointmentDate: '',
    appointmentTime: '',
    location: '',
    symptoms: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState(false);

  useEffect(() => {
    // Check notification permission on component mount
    const checkPermission = async () => {
      try {
        const hasPermission = await notificationService.requestPermission();
        setNotificationPermission(hasPermission);
      } catch (error) {
        console.error('Error requesting notification permission:', error);
      }
    };

    if (isOpen) {
      checkPermission();
    }
  }, [isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate required fields
      const requiredFields = ['patientName', 'phoneNumber', 'doctorName', 'appointmentDate', 'appointmentTime'];
      const missingFields = requiredFields.filter(field => !formData[field]);
      
      if (missingFields.length > 0) {
        throw new Error(`Please fill in all required fields: ${missingFields.join(', ')}`);
      }

      // Create appointment object
      const appointmentDetails = {
        id: Date.now(), // Simple ID generation
        ...formData,
        startDate: new Date(`${formData.appointmentDate}T${formData.appointmentTime}`),
        endDate: new Date(`${formData.appointmentDate}T${formData.appointmentTime}`),
        createdAt: new Date()
      };

      // Add 1 hour to end time
      appointmentDetails.endDate.setHours(appointmentDetails.endDate.getHours() + 1);

      // Show confirmation notification
      if (notificationPermission) {
        notificationService.showAppointmentConfirmation({
          doctorName: formData.doctorName,
          date: formData.appointmentDate,
          time: formData.appointmentTime,
          location: formData.location || 'Medical Center',
          id: appointmentDetails.id
        });

        // Schedule reminder notifications
        notificationService.scheduleAppointmentReminders({
          ...appointmentDetails,
          startDateTime: appointmentDetails.startDate
        });
      }

      // Create Google Calendar reminder
      const calendarResult = await scheduleCalendarReminder({
        title: `Medical Appointment with Dr. ${formData.doctorName}`,
        description: `Appointment details:\nPatient: ${formData.patientName}\nSymptoms: ${formData.symptoms}\nNotes: ${formData.notes}`,
        startDate: appointmentDetails.startDate,
        endDate: appointmentDetails.endDate,
        location: formData.location || 'Medical Center',
        doctorName: formData.doctorName,
        patientName: formData.patientName
      });

      if (calendarResult.success) {
        // Show success notification
        if (notificationPermission) {
          notificationService.showSystemNotification('success', 
            'Appointment booked successfully! Calendar event created and reminders scheduled.'
          );
        }
      }

      // Call parent confirmation handler
      onConfirm(appointmentDetails);

      // Reset form
      setFormData({
        patientName: '',
        phoneNumber: '',
        email: '',
        doctorName: '',
        specialty: '',
        appointmentDate: '',
        appointmentTime: '',
        location: '',
        symptoms: '',
        notes: ''
      });

      // Close modal
      onClose();

    } catch (error) {
      console.error('Error booking appointment:', error);
      
      if (notificationPermission) {
        notificationService.showSystemNotification('error', 
          error.message || 'Failed to book appointment. Please try again.'
        );
      } else {
        alert(error.message || 'Failed to book appointment. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const modalVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 50
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.2
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="modal-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
        >
          <motion.div 
            className="appointment-modal"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>📅 Book Appointment</h2>
              <button className="close-btn" onClick={onClose}>×</button>
            </div>

            <form onSubmit={handleSubmit} className="appointment-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="patientName">Patient Name *</label>
                  <input
                    type="text"
                    id="patientName"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter patient name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phoneNumber">Phone Number *</label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="doctorName">Doctor Name *</label>
                  <input
                    type="text"
                    id="doctorName"
                    name="doctorName"
                    value={formData.doctorName}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter doctor name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="specialty">Specialty</label>
                  <select
                    id="specialty"
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleInputChange}
                  >
                    <option value="">Select specialty</option>
                    <option value="general">General Medicine</option>
                    <option value="cardiology">Cardiology</option>
                    <option value="dermatology">Dermatology</option>
                    <option value="orthopedics">Orthopedics</option>
                    <option value="pediatrics">Pediatrics</option>
                    <option value="gynecology">Gynecology</option>
                    <option value="neurology">Neurology</option>
                    <option value="psychiatry">Psychiatry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="appointmentDate">Appointment Date *</label>
                  <input
                    type="date"
                    id="appointmentDate"
                    name="appointmentDate"
                    value={formData.appointmentDate}
                    onChange={handleInputChange}
                    required
                    min={today}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="appointmentTime">Appointment Time *</label>
                  <input
                    type="time"
                    id="appointmentTime"
                    name="appointmentTime"
                    value={formData.appointmentTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Hospital/Clinic address"
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="symptoms">Symptoms/Reason for Visit</label>
                <textarea
                  id="symptoms"
                  name="symptoms"
                  value={formData.symptoms}
                  onChange={handleInputChange}
                  placeholder="Describe your symptoms or reason for the appointment"
                  rows="3"
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="notes">Additional Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Any additional information or special requests"
                  rows="2"
                />
              </div>

              <div className="notification-info">
                {notificationPermission ? (
                  <p className="permission-granted">
                    ✅ Notifications enabled - You'll receive appointment reminders
                  </p>
                ) : (
                  <p className="permission-denied">
                    ⚠️ Enable notifications to receive appointment reminders
                  </p>
                )}
              </div>

              <div className="modal-actions">
                <button type="button" onClick={onClose} className="cancel-btn">
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="confirm-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Booking...
                    </>
                  ) : (
                    <>
                      📅 Book Appointment
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AppointmentModal;
