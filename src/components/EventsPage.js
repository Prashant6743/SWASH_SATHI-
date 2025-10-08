import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Users, 
  Search,
  Filter,
  ArrowLeft,
  ExternalLink,
  Navigation
} from 'lucide-react';
import './EventsPage.css';

const EventsPage = ({ onBack }) => {
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [showMap, setShowMap] = useState(false);

  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async container => {
    // console.log(container);
  }, []);

  const indianStates = [
    { code: 'MH', name: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad'] },
    { code: 'DL', name: 'Delhi', cities: ['New Delhi', 'Central Delhi', 'South Delhi', 'North Delhi'] },
    { code: 'KA', name: 'Karnataka', cities: ['Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum'] },
    { code: 'TN', name: 'Tamil Nadu', cities: ['Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Tiruchirappalli'] },
    { code: 'WB', name: 'West Bengal', cities: ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri'] },
    { code: 'GJ', name: 'Gujarat', cities: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar'] },
    { code: 'RJ', name: 'Rajasthan', cities: ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Bikaner'] },
    { code: 'UP', name: 'Uttar Pradesh', cities: ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Meerut'] },
    { code: 'AP', name: 'Andhra Pradesh', cities: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool'] },
    { code: 'TG', name: 'Telangana', cities: ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar'] }
  ];

  const sampleEvents = [
    {
      id: 1,
      title: 'Free Health Checkup Camp',
      date: '2024-01-25',
      time: '9:00 AM - 5:00 PM',
      location: 'Apollo Hospital, Mumbai',
      state: 'MH',
      city: 'Mumbai',
      type: 'Medical Camp',
      attendees: 150,
      description: 'Comprehensive health screening including blood tests, ECG, and consultation',
      coordinates: { lat: 19.0760, lng: 72.8777 },
      organizer: 'Apollo Hospitals',
      contact: '+91-98765-43210'
    },
    {
      id: 2,
      title: 'Mental Health Awareness Workshop',
      date: '2024-01-30',
      time: '2:00 PM - 6:00 PM',
      location: 'AIIMS, New Delhi',
      state: 'DL',
      city: 'New Delhi',
      type: 'Workshop',
      attendees: 200,
      description: 'Understanding mental health, stress management, and wellness techniques',
      coordinates: { lat: 28.5672, lng: 77.2100 },
      organizer: 'AIIMS Delhi',
      contact: '+91-98765-43211'
    },
    {
      id: 3,
      title: 'Diabetes Prevention Seminar',
      date: '2024-02-05',
      time: '10:00 AM - 1:00 PM',
      location: 'Fortis Hospital, Bangalore',
      state: 'KA',
      city: 'Bangalore',
      type: 'Seminar',
      attendees: 100,
      description: 'Learn about diabetes prevention, diet management, and lifestyle changes',
      coordinates: { lat: 12.9716, lng: 77.5946 },
      organizer: 'Fortis Healthcare',
      contact: '+91-98765-43212'
    },
    {
      id: 4,
      title: 'Women\'s Health Camp',
      date: '2024-02-10',
      time: '8:00 AM - 4:00 PM',
      location: 'Max Hospital, Pune',
      state: 'MH',
      city: 'Pune',
      type: 'Medical Camp',
      attendees: 120,
      description: 'Specialized health screening and consultation for women',
      coordinates: { lat: 18.5204, lng: 73.8567 },
      organizer: 'Max Healthcare',
      contact: '+91-98765-43213'
    },
    {
      id: 5,
      title: 'Heart Health Awareness',
      date: '2024-02-15',
      time: '11:00 AM - 3:00 PM',
      location: 'Medanta Hospital, Chennai',
      state: 'TN',
      city: 'Chennai',
      type: 'Awareness',
      attendees: 180,
      description: 'Cardiac health screening, lifestyle counseling, and prevention tips',
      coordinates: { lat: 13.0827, lng: 80.2707 },
      organizer: 'Medanta Healthcare',
      contact: '+91-98765-43214'
    }
  ];

  const handleStateChange = (stateCode) => {
    setSelectedState(stateCode);
    setSelectedCity('');
    setFilteredEvents([]);
  };

  const handleCityChange = (city) => {
    setSelectedCity(city);
    const events = sampleEvents.filter(event => 
      event.state === selectedState && event.city === city
    );
    setFilteredEvents(events);
  };

  const openInGoogleMaps = (event) => {
    const { lat, lng } = event.coordinates;
    const url = `https://www.google.com/maps?q=${lat},${lng}&z=15&t=m`;
    window.open(url, '_blank');
  };

  const selectedStateData = indianStates.find(state => state.code === selectedState);

  return (
    <div className="events-page medical-pattern">
      {/* Web3 Particle Background */}
      <Particles
        id="events-particles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 60,
          interactivity: {
            events: {
              onClick: {
                enable: true,
                mode: "push",
              },
              onHover: {
                enable: true,
                mode: "repulse",
              },
              resize: true,
            },
            modes: {
              push: {
                quantity: 2,
              },
              repulse: {
                distance: 80,
                duration: 0.4,
              },
            },
          },
          particles: {
            color: {
              value: ["#4ade80", "#10b981"],
            },
            links: {
              color: "#4ade80",
              distance: 120,
              enable: true,
              opacity: 0.15,
              width: 1,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: {
                default: "bounce",
              },
              random: false,
              speed: 0.8,
              straight: false,
            },
            number: {
              density: {
                enable: true,
                area: 1200,
              },
              value: 40,
            },
            opacity: {
              value: 0.2,
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 1, max: 3 },
            },
          },
          detectRetina: true,
        }}
      />


      {/* Main Content */}
      <main className="events-main">
        <div className="events-container">
          {/* Location Selector */}
          <motion.section 
            className="location-selector"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="selector-card">
              <div className="selector-header">
                <MapPin size={24} />
                <h2>Select Your Location</h2>
              </div>
              
              <div className="selector-grid">
                <div className="select-group">
                  <label>State</label>
                  <select 
                    value={selectedState} 
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="location-select"
                  >
                    <option value="">Choose State</option>
                    {indianStates.map(state => (
                      <option key={state.code} value={state.code}>
                        {state.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="select-group">
                  <label>City</label>
                  <select 
                    value={selectedCity} 
                    onChange={(e) => handleCityChange(e.target.value)}
                    className="location-select"
                    disabled={!selectedState}
                  >
                    <option value="">Choose City</option>
                    {selectedStateData?.cities.map(city => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Events List */}
          {filteredEvents.length > 0 && (
            <motion.section 
              className="events-list-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="section-header">
                <h2>Health Events in {selectedCity}</h2>
                <div className="results-count">
                  {filteredEvents.length} events found
                </div>
              </div>
              
              <div className="events-grid">
                {filteredEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    className="event-card-detailed"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  >
                    <div className="event-header">
                      <div className="event-type-badge">{event.type}</div>
                      <div className="event-date">
                        <Calendar size={16} />
                        <span>{new Date(event.date).toLocaleDateString('en-IN')}</span>
                      </div>
                    </div>
                    
                    <div className="event-content">
                      <h3>{event.title}</h3>
                      <p className="event-description">{event.description}</p>
                      
                      <div className="event-details">
                        <div className="detail-item">
                          <Clock size={16} />
                          <span>{event.time}</span>
                        </div>
                        <div className="detail-item">
                          <MapPin size={16} />
                          <span>{event.location}</span>
                        </div>
                        <div className="detail-item">
                          <Users size={16} />
                          <span>{event.attendees} attending</span>
                        </div>
                      </div>
                      
                      <div className="event-organizer">
                        <strong>Organized by:</strong> {event.organizer}
                      </div>
                    </div>
                    
                    <div className="event-actions">
                      <button 
                        className="map-btn"
                        onClick={() => openInGoogleMaps(event)}
                      >
                        <Navigation size={16} />
                        View on Map
                      </button>
                      <button className="register-btn">
                        Register Now
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* No Events Message */}
          {selectedCity && filteredEvents.length === 0 && (
            <motion.div 
              className="no-events"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="no-events-card">
                <Calendar size={48} />
                <h3>No Events Found</h3>
                <p>There are currently no health events scheduled in {selectedCity}.</p>
                <p>Check back later or try selecting a different city.</p>
              </div>
            </motion.div>
          )}

          {/* Getting Started */}
          {!selectedState && (
            <motion.div 
              className="getting-started"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="getting-started-card">
                <div className="icon-grid">
                  <div className="feature-icon">
                    <MapPin size={32} />
                    <span>Location-based Events</span>
                  </div>
                  <div className="feature-icon">
                    <Calendar size={32} />
                    <span>Upcoming Programs</span>
                  </div>
                  <div className="feature-icon">
                    <Users size={32} />
                    <span>Community Health</span>
                  </div>
                </div>
                <h3>Discover Health Events in Your Area</h3>
                <p>Select your state and city above to find medical camps, health workshops, awareness programs, and community health events near you.</p>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default EventsPage;
