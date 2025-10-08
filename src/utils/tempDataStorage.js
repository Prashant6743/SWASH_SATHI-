// Temporary data storage utility for user sessions
class TempDataStorage {
  constructor() {
    this.sessionKey = 'swasth_sathi_session_data';
    this.init();
  }

  init() {
    // Initialize session data if it doesn't exist
    if (!sessionStorage.getItem(this.sessionKey)) {
      this.createDefaultSessionData();
    }
  }

  createDefaultSessionData() {
    const defaultData = {
      sessionId: this.generateSessionId(),
      loginTime: new Date().toISOString(),
      healthData: this.generateRandomHealthData(),
      activities: this.generateDailyActivities(),
      lastUpdated: new Date().toISOString()
    };
    
    sessionStorage.setItem(this.sessionKey, JSON.stringify(defaultData));
    return defaultData;
  }

  generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  generateRandomHealthData() {
    return {
      heartRate: Math.floor(Math.random() * (85 - 65) + 65), // 65-85 bpm
      bloodPressure: {
        systolic: Math.floor(Math.random() * (130 - 110) + 110), // 110-130
        diastolic: Math.floor(Math.random() * (85 - 70) + 70)    // 70-85
      },
      steps: Math.floor(Math.random() * (12000 - 6000) + 6000), // 6000-12000 steps
      waterIntake: Math.floor(Math.random() * (8 - 4) + 4), // 4-8 glasses
      sleepHours: Math.floor(Math.random() * (9 - 6) + 6), // 6-9 hours
      calories: Math.floor(Math.random() * (2200 - 1800) + 1800), // 1800-2200 calories
      bmi: (Math.random() * (25 - 20) + 20).toFixed(1) // 20-25 BMI
    };
  }

  generateDailyActivities() {
    const activities = [
      'Morning walk completed',
      'Medication reminder set',
      'Health checkup scheduled',
      'Water intake goal achieved',
      'Exercise session completed',
      'Healthy meal logged',
      'Sleep schedule maintained'
    ];

    return activities.slice(0, Math.floor(Math.random() * 4) + 2); // 2-5 activities
  }

  getSessionData() {
    const data = sessionStorage.getItem(this.sessionKey);
    return data ? JSON.parse(data) : this.createDefaultSessionData();
  }

  updateHealthData(newData) {
    const sessionData = this.getSessionData();
    sessionData.healthData = { ...sessionData.healthData, ...newData };
    sessionData.lastUpdated = new Date().toISOString();
    sessionStorage.setItem(this.sessionKey, JSON.stringify(sessionData));
    return sessionData;
  }

  addActivity(activity) {
    const sessionData = this.getSessionData();
    sessionData.activities.unshift(activity);
    if (sessionData.activities.length > 10) {
      sessionData.activities = sessionData.activities.slice(0, 10);
    }
    sessionData.lastUpdated = new Date().toISOString();
    sessionStorage.setItem(this.sessionKey, JSON.stringify(sessionData));
    return sessionData;
  }

  clearSessionData() {
    sessionStorage.removeItem(this.sessionKey);
  }

  getGreeting(userName) {
    const hour = new Date().getHours();
    let greeting;
    
    if (hour < 12) {
      greeting = 'Good Morning';
    } else if (hour < 17) {
      greeting = 'Good Afternoon';
    } else if (hour < 21) {
      greeting = 'Good Evening';
    } else {
      greeting = 'Good Night';
    }

    return `${greeting}, ${userName}! 🌟`;
  }

  getTimeBasedEmoji() {
    const hour = new Date().getHours();
    
    if (hour < 12) {
      return '🌅'; // Morning
    } else if (hour < 17) {
      return '☀️'; // Afternoon
    } else if (hour < 21) {
      return '🌆'; // Evening
    } else {
      return '🌙'; // Night
    }
  }
}

export default new TempDataStorage();
