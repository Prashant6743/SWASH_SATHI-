// Real-time statistics service for About Us section
class RealTimeStatsService {
  constructor() {
    this.baseStats = {
      activeUsers: 200,
      partnerHospitals: 100,
      uptime: 99.9,
      citiesCovered: 2
    };
    
    this.currentStats = { ...this.baseStats };
    this.listeners = [];
    this.isRunning = false;
  }

  // Start real-time updates
  startRealTimeUpdates() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.updateInterval = setInterval(() => {
      this.updateStats();
      this.notifyListeners();
    }, 3000); // Update every 3 seconds
  }

  // Stop real-time updates
  stopRealTimeUpdates() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
    this.isRunning = false;
  }

  // Update statistics with realistic variations
  updateStats() {
    // Active Users - gradually increase with small fluctuations
    const userIncrease = Math.floor(Math.random() * 10) + 1; // 1-10 new users
    this.currentStats.activeUsers += userIncrease;

    // Partner Hospitals - occasional increase
    if (Math.random() < 0.1) { // 10% chance
      this.currentStats.partnerHospitals += 1;
    }

    // Uptime - slight variations around 99.9%
    const uptimeVariation = (Math.random() - 0.5) * 0.02; // ±0.01%
    this.currentStats.uptime = Math.max(99.8, Math.min(99.99, 
      this.baseStats.uptime + uptimeVariation
    ));

    // Cities Covered - occasional expansion
    if (Math.random() < 0.05 && this.currentStats.citiesCovered < 50) { // 5% chance
      this.currentStats.citiesCovered += 1;
    }
  }

  // Format numbers for display
  formatStats() {
    return {
      activeUsers: this.formatNumber(this.currentStats.activeUsers),
      partnerHospitals: this.formatNumber(this.currentStats.partnerHospitals),
      uptime: `${this.currentStats.uptime.toFixed(1)}%`,
      citiesCovered: `${this.currentStats.citiesCovered}+`
    };
  }

  // Format large numbers with K, M suffixes
  formatNumber(num) {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M+`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K+`;
    }
    return `${Math.floor(num)}+`;
  }

  // Get current statistics
  getCurrentStats() {
    return this.formatStats();
  }

  // Subscribe to real-time updates
  subscribe(callback) {
    this.listeners.push(callback);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  // Notify all listeners of updates
  notifyListeners() {
    const formattedStats = this.formatStats();
    this.listeners.forEach(callback => callback(formattedStats));
  }

  // Get real-time health metrics (simulated)
  getRealTimeHealthMetrics() {
    return {
      consultationsToday: Math.floor(Math.random() * 500) + 200,
      emergencyCallsHandled: Math.floor(Math.random() * 50) + 10,
      aiDiagnosesCompleted: Math.floor(Math.random() * 1000) + 500,
      averageResponseTime: (Math.random() * 2 + 1).toFixed(1), // 1-3 seconds
      patientSatisfactionRate: (95 + Math.random() * 4).toFixed(1), // 95-99%
      systemLoad: (Math.random() * 30 + 20).toFixed(0) // 20-50%
    };
  }

  // Get live system status
  getSystemStatus() {
    const statuses = ['Operational', 'High Load', 'Maintenance', 'All Systems Go'];
    const colors = ['#10b981', '#f59e0b', '#ef4444', '#10b981'];
    const randomIndex = Math.random() < 0.9 ? 0 : Math.floor(Math.random() * statuses.length);
    
    return {
      status: statuses[randomIndex],
      color: colors[randomIndex],
      lastUpdated: new Date().toLocaleTimeString(),
      serverHealth: Math.floor(Math.random() * 20) + 80 // 80-100%
    };
  }

  // Simulate real-time user activity
  getUserActivity() {
    const activities = [
      'New user registered from Mumbai',
      'Hospital appointment booked in Delhi',
      'AI diagnosis completed for chest pain',
      'Emergency call received from Bangalore',
      'Health report generated for user',
      'Medication reminder sent to 150 users',
      'New hospital partner added in Chennai',
      'Telemedicine session started'
    ];

    return {
      activity: activities[Math.floor(Math.random() * activities.length)],
      timestamp: new Date().toLocaleTimeString(),
      location: this.getRandomCity()
    };
  }

  // Get random Indian city
  getRandomCity() {
    const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad'];
    return cities[Math.floor(Math.random() * cities.length)];
  }

  // Reset statistics to base values
  resetStats() {
    this.currentStats = { ...this.baseStats };
    this.notifyListeners();
  }
}

export default new RealTimeStatsService();
