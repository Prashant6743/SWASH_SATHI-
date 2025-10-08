// Real-time data service for health vitals and user data
class RealTimeDataService {
  constructor() {
    this.subscribers = new Map();
    this.dataCache = new Map();
    this.updateInterval = null;
    this.isActive = false;
  }

  // Initialize real-time data updates
  start() {
    if (this.isActive) return;
    
    this.isActive = true;
    this.updateInterval = setInterval(() => {
      this.updateHealthVitals();
      this.updateWeatherData();
      this.updateActivityData();
    }, 5000); // Update every 5 seconds
  }

  // Stop real-time updates
  stop() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
    this.isActive = false;
  }

  // Subscribe to real-time data updates
  subscribe(key, callback) {
    if (!this.subscribers.has(key)) {
      this.subscribers.set(key, []);
    }
    this.subscribers.get(key).push(callback);
    
    // Return unsubscribe function
    return () => {
      const callbacks = this.subscribers.get(key);
      if (callbacks) {
        const index = callbacks.indexOf(callback);
        if (index > -1) {
          callbacks.splice(index, 1);
        }
      }
    };
  }

  // Notify subscribers of data changes
  notify(key, data) {
    const callbacks = this.subscribers.get(key);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }

  // Generate realistic health vitals based on user profile
  generateHealthVitals(userProfile) {
    const baseValues = {
      heartRate: 72,
      systolic: 120,
      diastolic: 80,
      bmi: 23.5,
      steps: 8432
    };

    // Add realistic variations
    const variations = {
      heartRate: Math.floor(Math.random() * 10) - 5, // ±5 bpm
      systolic: Math.floor(Math.random() * 6) - 3,   // ±3 mmHg
      diastolic: Math.floor(Math.random() * 4) - 2,  // ±2 mmHg
      steps: Math.floor(Math.random() * 200) - 100   // ±100 steps
    };

    // Calculate BMI if user has height/weight data
    let calculatedBMI = baseValues.bmi;
    if (userProfile?.height && userProfile?.weight) {
      const heightInM = userProfile.height / 100;
      calculatedBMI = (userProfile.weight / (heightInM * heightInM)).toFixed(1);
    }

    return {
      heartRate: {
        value: Math.max(60, baseValues.heartRate + variations.heartRate),
        unit: 'bpm',
        status: this.getHeartRateStatus(baseValues.heartRate + variations.heartRate),
        trend: variations.heartRate > 0 ? 'up' : variations.heartRate < 0 ? 'down' : 'stable'
      },
      bloodPressure: {
        systolic: Math.max(90, baseValues.systolic + variations.systolic),
        diastolic: Math.max(60, baseValues.diastolic + variations.diastolic),
        unit: 'mmHg',
        status: this.getBloodPressureStatus(
          baseValues.systolic + variations.systolic,
          baseValues.diastolic + variations.diastolic
        ),
        trend: variations.systolic > 0 ? 'up' : variations.systolic < 0 ? 'down' : 'stable'
      },
      bmi: {
        value: calculatedBMI,
        unit: 'kg/m²',
        status: this.getBMIStatus(calculatedBMI),
        trend: 'stable'
      },
      steps: {
        value: Math.max(0, baseValues.steps + variations.steps),
        unit: 'steps',
        status: this.getStepsStatus(baseValues.steps + variations.steps),
        trend: variations.steps > 0 ? 'up' : variations.steps < 0 ? 'down' : 'stable'
      }
    };
  }

  // Update health vitals
  updateHealthVitals() {
    const userProfile = this.getUserProfile();
    if (!userProfile) return;

    const vitals = this.generateHealthVitals(userProfile);
    this.dataCache.set('healthVitals', vitals);
    this.notify('healthVitals', vitals);
  }

  // Update weather data
  updateWeatherData() {
    const weatherConditions = [
      { temp: 24, condition: 'Partly Cloudy', icon: '🌤️' },
      { temp: 26, condition: 'Sunny', icon: '☀️' },
      { temp: 22, condition: 'Cloudy', icon: '☁️' },
      { temp: 20, condition: 'Light Rain', icon: '🌦️' }
    ];

    const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    const weatherData = {
      temperature: randomWeather.temp + Math.floor(Math.random() * 4) - 2, // ±2°C variation
      condition: randomWeather.condition,
      icon: randomWeather.icon,
      timestamp: new Date().toISOString()
    };

    this.dataCache.set('weather', weatherData);
    this.notify('weather', weatherData);
  }

  // Update activity data
  updateActivityData() {
    const currentTime = new Date();
    const hour = currentTime.getHours();
    
    // Generate activity based on time of day
    let activityLevel = 'low';
    if (hour >= 6 && hour <= 10) activityLevel = 'morning';
    else if (hour >= 11 && hour <= 14) activityLevel = 'midday';
    else if (hour >= 15 && hour <= 19) activityLevel = 'evening';
    else if (hour >= 20 && hour <= 22) activityLevel = 'night';

    const activityData = {
      level: activityLevel,
      lastUpdate: currentTime.toISOString(),
      recommendations: this.getActivityRecommendations(activityLevel)
    };

    this.dataCache.set('activity', activityData);
    this.notify('activity', activityData);
  }

  // Get user profile from localStorage
  getUserProfile() {
    try {
      const profile = localStorage.getItem('userProfile');
      return profile ? JSON.parse(profile) : null;
    } catch (error) {
      console.error('Error loading user profile:', error);
      return null;
    }
  }

  // Health status helpers
  getHeartRateStatus(heartRate) {
    if (heartRate < 60) return 'low';
    if (heartRate > 100) return 'high';
    return 'normal';
  }

  getBloodPressureStatus(systolic, diastolic) {
    if (systolic < 120 && diastolic < 80) return 'normal';
    if (systolic < 130 && diastolic < 80) return 'elevated';
    if (systolic < 140 || diastolic < 90) return 'stage1';
    return 'stage2';
  }

  getBMIStatus(bmi) {
    if (bmi < 18.5) return 'underweight';
    if (bmi < 25) return 'healthy';
    if (bmi < 30) return 'overweight';
    return 'obese';
  }

  getStepsStatus(steps) {
    if (steps < 5000) return 'low';
    if (steps < 10000) return 'good';
    return 'excellent';
  }

  getActivityRecommendations(level) {
    const recommendations = {
      morning: ['Take a morning walk', 'Do stretching exercises', 'Drink water'],
      midday: ['Take breaks from work', 'Have a healthy lunch', 'Stay hydrated'],
      evening: ['Go for a walk', 'Do light exercise', 'Prepare for dinner'],
      night: ['Wind down', 'Avoid screens', 'Prepare for sleep'],
      low: ['Stay active', 'Take regular breaks', 'Move around']
    };
    
    return recommendations[level] || recommendations.low;
  }

  // Get cached data
  getData(key) {
    return this.dataCache.get(key);
  }

  // Get formatted health stats for display
  getFormattedHealthStats() {
    const vitals = this.getData('healthVitals');
    if (!vitals) return null;

    return [
      {
        icon: 'Heart',
        label: 'Heart Rate',
        value: vitals.heartRate.value.toString(),
        unit: vitals.heartRate.unit,
        status: vitals.heartRate.status,
        color: '#ef4444',
        trend: vitals.heartRate.trend
      },
      {
        icon: 'Activity',
        label: 'Blood Pressure',
        value: `${vitals.bloodPressure.systolic}/${vitals.bloodPressure.diastolic}`,
        unit: vitals.bloodPressure.unit,
        status: vitals.bloodPressure.status,
        color: '#3b82f6',
        trend: vitals.bloodPressure.trend
      },
      {
        icon: 'TrendingUp',
        label: 'BMI',
        value: vitals.bmi.value.toString(),
        unit: vitals.bmi.unit,
        status: vitals.bmi.status,
        color: '#10b981',
        trend: vitals.bmi.trend
      },
      {
        icon: 'Activity',
        label: 'Steps Today',
        value: vitals.steps.value.toLocaleString(),
        unit: vitals.steps.unit,
        status: vitals.steps.status,
        color: '#f59e0b',
        trend: vitals.steps.trend
      }
    ];
  }
}

// Create singleton instance
const realTimeDataService = new RealTimeDataService();

export default realTimeDataService;
