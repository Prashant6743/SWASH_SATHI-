// Google Calendar Integration Utilities
export const createGoogleCalendarEvent = (appointmentDetails) => {
  const {
    title,
    description,
    startDate,
    endDate,
    location,
    doctorName,
    patientName
  } = appointmentDetails;

  // Format dates for Google Calendar URL
  const formatDateForGoogle = (date) => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const startTime = formatDateForGoogle(new Date(startDate));
  const endTime = formatDateForGoogle(new Date(endDate));

  // Create Google Calendar URL
  const googleCalendarUrl = new URL('https://calendar.google.com/calendar/render');
  googleCalendarUrl.searchParams.set('action', 'TEMPLATE');
  googleCalendarUrl.searchParams.set('text', title || `Medical Appointment with Dr. ${doctorName}`);
  googleCalendarUrl.searchParams.set('dates', `${startTime}/${endTime}`);
  googleCalendarUrl.searchParams.set('details', 
    description || `Medical appointment scheduled through Swasth Sathi.\n\nPatient: ${patientName}\nDoctor: Dr. ${doctorName}\nLocation: ${location}\n\nPlease arrive 15 minutes early.`
  );
  googleCalendarUrl.searchParams.set('location', location || 'Medical Center');
  googleCalendarUrl.searchParams.set('sf', 'true');
  googleCalendarUrl.searchParams.set('output', 'xml');

  return googleCalendarUrl.toString();
};

// Create calendar reminder with notification
export const scheduleCalendarReminder = async (appointmentDetails) => {
  try {
    // Request notification permission if not already granted
    if (Notification.permission !== 'granted') {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        throw new Error('Notification permission denied');
      }
    }

    // Open Google Calendar in new tab
    const calendarUrl = createGoogleCalendarEvent(appointmentDetails);
    window.open(calendarUrl, '_blank');

    // Schedule local reminder notifications
    scheduleReminderNotifications(appointmentDetails);

    return {
      success: true,
      message: 'Calendar event created and reminders scheduled',
      calendarUrl
    };
  } catch (error) {
    console.error('Error creating calendar reminder:', error);
    return {
      success: false,
      message: error.message || 'Failed to create calendar reminder'
    };
  }
};

// Schedule multiple reminder notifications
const scheduleReminderNotifications = (appointmentDetails) => {
  const { startDate, doctorName, location } = appointmentDetails;
  const appointmentTime = new Date(startDate);
  const now = new Date();

  // Schedule reminders: 24 hours, 2 hours, and 30 minutes before
  const reminderTimes = [
    { time: 24 * 60 * 60 * 1000, label: '24 hours' }, // 24 hours
    { time: 2 * 60 * 60 * 1000, label: '2 hours' },   // 2 hours
    { time: 30 * 60 * 1000, label: '30 minutes' }     // 30 minutes
  ];

  reminderTimes.forEach(({ time, label }) => {
    const reminderTime = appointmentTime.getTime() - time;
    const delay = reminderTime - now.getTime();

    if (delay > 0) {
      setTimeout(() => {
        showAppointmentNotification({
          title: `Appointment Reminder - ${label} to go`,
          body: `Your appointment with Dr. ${doctorName} is in ${label}.\nLocation: ${location}`,
          icon: '/favicon.ico',
          tag: `appointment-${appointmentDetails.id}-${label}`,
          requireInteraction: true
        });
      }, delay);
    }
  });
};

// Show notification with custom options
const showAppointmentNotification = (options) => {
  if (Notification.permission === 'granted') {
    const notification = new Notification(options.title, {
      body: options.body,
      icon: options.icon || '/favicon.ico',
      tag: options.tag,
      requireInteraction: options.requireInteraction || false,
      actions: [
        {
          action: 'view',
          title: 'View Details'
        },
        {
          action: 'dismiss',
          title: 'Dismiss'
        }
      ]
    });

    // Handle notification clicks
    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    // Auto-close after 10 seconds if not requiring interaction
    if (!options.requireInteraction) {
      setTimeout(() => {
        notification.close();
      }, 10000);
    }
  }
};

// Export utility functions
export { showAppointmentNotification };
