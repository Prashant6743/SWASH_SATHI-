// Web Notification Service for Swasth Sathi
class NotificationService {
  constructor() {
    this.permission = Notification.permission;
    this.isSupported = 'Notification' in window;
  }

  // Request notification permission
  async requestPermission() {
    if (!this.isSupported) {
      throw new Error('Notifications are not supported in this browser');
    }

    if (this.permission === 'granted') {
      return true;
    }

    const permission = await Notification.requestPermission();
    this.permission = permission;
    return permission === 'granted';
  }

  // Show immediate notification
  showNotification(title, options = {}) {
    if (!this.isSupported || this.permission !== 'granted') {
      console.warn('Cannot show notification: permission not granted or not supported');
      return null;
    }

    const defaultOptions = {
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      vibrate: [200, 100, 200],
      requireInteraction: false,
      silent: false,
      ...options
    };

    const notification = new Notification(title, defaultOptions);

    // Handle notification events
    notification.onclick = () => {
      window.focus();
      if (options.onClick) {
        options.onClick();
      }
      notification.close();
    };

    notification.onclose = () => {
      if (options.onClose) {
        options.onClose();
      }
    };

    notification.onerror = (error) => {
      console.error('Notification error:', error);
      if (options.onError) {
        options.onError(error);
      }
    };

    return notification;
  }

  // Show appointment confirmation notification
  showAppointmentConfirmation(appointmentDetails) {
    const { doctorName, date, time, location } = appointmentDetails;
    
    return this.showNotification(
      '✅ Appointment Confirmed!',
      {
        body: `Your appointment with Dr. ${doctorName} is confirmed for ${date} at ${time}.\nLocation: ${location}`,
        icon: '📅',
        tag: `appointment-confirmed-${appointmentDetails.id}`,
        requireInteraction: true,
        actions: [
          {
            action: 'add-calendar',
            title: 'Add to Calendar'
          },
          {
            action: 'view-details',
            title: 'View Details'
          }
        ]
      }
    );
  }

  // Show appointment reminder notification
  showAppointmentReminder(appointmentDetails, timeUntil) {
    const { doctorName, location } = appointmentDetails;
    
    return this.showNotification(
      `🔔 Appointment Reminder - ${timeUntil}`,
      {
        body: `Your appointment with Dr. ${doctorName} is coming up!\nLocation: ${location}\nPlease arrive 15 minutes early.`,
        icon: '⏰',
        tag: `appointment-reminder-${appointmentDetails.id}`,
        requireInteraction: true,
        vibrate: [300, 100, 300, 100, 300],
        actions: [
          {
            action: 'directions',
            title: 'Get Directions'
          },
          {
            action: 'reschedule',
            title: 'Reschedule'
          }
        ]
      }
    );
  }

  // Show emergency notification
  showEmergencyNotification(message) {
    return this.showNotification(
      '🚨 Emergency Alert',
      {
        body: message,
        icon: '🚨',
        tag: 'emergency-alert',
        requireInteraction: true,
        vibrate: [500, 200, 500, 200, 500],
        silent: false
      }
    );
  }

  // Schedule a notification for later
  scheduleNotification(title, options, delay) {
    return setTimeout(() => {
      this.showNotification(title, options);
    }, delay);
  }

  // Schedule multiple appointment reminders
  scheduleAppointmentReminders(appointmentDetails) {
    const { startDateTime } = appointmentDetails;
    const appointmentTime = new Date(startDateTime);
    const now = new Date();

    const reminders = [
      { delay: 24 * 60 * 60 * 1000, label: '24 hours' },
      { delay: 2 * 60 * 60 * 1000, label: '2 hours' },
      { delay: 30 * 60 * 1000, label: '30 minutes' },
      { delay: 15 * 60 * 1000, label: '15 minutes' }
    ];

    const scheduledReminders = [];

    reminders.forEach(({ delay, label }) => {
      const reminderTime = appointmentTime.getTime() - delay;
      const timeUntilReminder = reminderTime - now.getTime();

      if (timeUntilReminder > 0) {
        const timeoutId = this.scheduleNotification(
          `🔔 Appointment in ${label}`,
          {
            body: `Your appointment with Dr. ${appointmentDetails.doctorName} is in ${label}.\nLocation: ${appointmentDetails.location}`,
            icon: '⏰',
            tag: `reminder-${appointmentDetails.id}-${label}`,
            requireInteraction: label === '15 minutes',
            vibrate: [200, 100, 200]
          },
          timeUntilReminder
        );

        scheduledReminders.push({
          timeoutId,
          label,
          scheduledFor: new Date(reminderTime)
        });
      }
    });

    return scheduledReminders;
  }

  // Cancel scheduled notification
  cancelScheduledNotification(timeoutId) {
    clearTimeout(timeoutId);
  }

  // Get notification permission status
  getPermissionStatus() {
    return {
      isSupported: this.isSupported,
      permission: this.permission,
      canShow: this.isSupported && this.permission === 'granted'
    };
  }

  // Show system status notification
  showSystemNotification(type, message) {
    const icons = {
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };

    return this.showNotification(
      `${icons[type] || icons.info} System ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      {
        body: message,
        icon: icons[type],
        tag: `system-${type}`,
        requireInteraction: type === 'error'
      }
    );
  }
}

// Create and export singleton instance
const notificationService = new NotificationService();
export default notificationService;
