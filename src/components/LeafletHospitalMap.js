import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import L from 'leaflet';
import hospitalDataService from '../services/hospitalDataService';
import { 
  MapPin, 
  Navigation, 
  Phone, 
  Clock,
  Star,
  ExternalLink,
  Heart,
  Stethoscope,
  Users,
  Globe
} from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import './LeafletHospitalMap.css';

// Fix for default markers in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
      <path fill="#10b981" stroke="#fff" stroke-width="2" d="M12.5 0C5.596 0 0 5.596 0 12.5c0 12.5 12.5 28.5 12.5 28.5S25 25 25 12.5C25 5.596 19.404 0 12.5 0z"/>
      <circle fill="#fff" cx="12.5" cy="12.5" r="6"/>
      <path fill="#10b981" d="M12.5 8v4.5m0 0V17m0-4.5h4.5m-4.5 0H8" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `),
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
      <path fill="#10b981" stroke="#fff" stroke-width="2" d="M12.5 0C5.596 0 0 5.596 0 12.5c0 12.5 12.5 28.5 12.5 28.5S25 25 25 12.5C25 5.596 19.404 0 12.5 0z"/>
      <circle fill="#fff" cx="12.5" cy="12.5" r="6"/>
      <path fill="#10b981" d="M12.5 8v4.5m0 0V17m0-4.5h4.5m-4.5 0H8" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `),
  shadowUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg width="41" height="41" viewBox="0 0 41 41" xmlns="http://www.w3.org/2000/svg">
      <ellipse fill="rgba(0,0,0,0.2)" cx="20.5" cy="37" rx="18" ry="4"/>
    </svg>
  `),
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Custom user location marker
const userLocationIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg width="25" height="25" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
      <circle fill="#3b82f6" stroke="#fff" stroke-width="3" cx="12.5" cy="12.5" r="10"/>
      <circle fill="#fff" cx="12.5" cy="12.5" r="4"/>
    </svg>
  `),
  iconSize: [25, 25],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12]
});

// Component to fit map bounds to markers
const FitBounds = ({ hospitals, userLocation }) => {
  const map = useMap();
  
  useEffect(() => {
    if (hospitals.length > 0) {
      const bounds = L.latLngBounds();
      
      hospitals.forEach(hospital => {
        bounds.extend([hospital.coordinates[0], hospital.coordinates[1]]);
      });
      
      if (userLocation) {
        bounds.extend([userLocation.lat, userLocation.lng]);
      }
      
      map.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [hospitals, userLocation, map]);
  
  return null;
};

const LeafletHospitalMap = () => {
  const [hospitals, setHospitals] = useState([]);
  const [filteredHospitals, setFilteredHospitals] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const mapRef = useRef();

  const indianStates = [
    { code: 'MH', name: 'Maharashtra', cities: ['Mumbai', 'Pune'] },
    { code: 'DL', name: 'Delhi', cities: ['Delhi'] },
    { code: 'KA', name: 'Karnataka', cities: ['Bangalore'] },
    { code: 'TN', name: 'Tamil Nadu', cities: ['Chennai'] },
    { code: 'WB', name: 'West Bengal', cities: ['Kolkata'] },
    { code: 'TG', name: 'Telangana', cities: ['Hyderabad'] }
  ];

  useEffect(() => {
    // Load all hospitals initially
    const allHospitals = hospitalDataService.getAllHospitals();
    setHospitals(allHospitals);
    // Start with empty map - user needs to select location first
    setFilteredHospitals([]);
  }, []);

  const handleStateChange = (stateCode) => {
    setSelectedState(stateCode);
    setSelectedCity('');
    
    if (stateCode) {
      const stateName = indianStates.find(s => s.code === stateCode)?.name;
      const stateHospitals = hospitalDataService.getHospitalsByState(stateName);
      setFilteredHospitals(stateHospitals);
    } else {
      setFilteredHospitals(hospitals);
    }
  };

  const handleCityChange = (city) => {
    setSelectedCity(city);
    // Don't automatically show hospitals - wait for search button
  };

  const handleSearchHospitals = () => {
    if (selectedCity) {
      const cityHospitals = hospitalDataService.getHospitalsByCity(selectedCity);
      setFilteredHospitals(cityHospitals);
      
      // Show success message
      if (cityHospitals.length > 0) {
        console.log(`Found ${cityHospitals.length} hospitals in ${selectedCity}`);
      } else {
        alert(`No hospitals found in ${selectedCity}. Try selecting a different city.`);
      }
    } else if (selectedState) {
      const stateName = indianStates.find(s => s.code === selectedState)?.name;
      const stateHospitals = hospitalDataService.getHospitalsByState(stateName);
      setFilteredHospitals(stateHospitals);
      
      if (stateHospitals.length > 0) {
        console.log(`Found ${stateHospitals.length} hospitals in ${stateName}`);
      } else {
        alert(`No hospitals found in ${stateName}. Try selecting a different state.`);
      }
    } else {
      setFilteredHospitals([]);
      alert('Please select a state and city first!');
    }
  };

  const getCurrentLocation = () => {
    setLoading(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(location);
          
          // Find nearby hospitals
          const nearbyHospitals = hospitalDataService.getNearbyHospitals(
            location.lat, location.lng, 100
          );
          setFilteredHospitals(nearbyHospitals);
          setSelectedState('');
          setSelectedCity('');
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setLoading(false);
          alert('Unable to get your location. Please select manually.');
        }
      );
    } else {
      setLoading(false);
      alert('Geolocation is not supported by this browser.');
    }
  };


  const callHospital = (phone) => {
    if (phone) {
      window.open(`tel:${phone}`, '_self');
    }
  };

  const openInMaps = (hospital) => {
    const [lat, lng] = hospital.coordinates;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  };

  const selectedStateData = indianStates.find(state => state.code === selectedState);

  return (
    <div className="leaflet-hospital-map">
      {/* Controls Panel */}
      {/* Top Filter Bar - Always Visible */}
      <motion.div 
        className="top-filter-bar"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="filter-header">
          <div className="filter-title">
            <Stethoscope size={20} />
            <h2>Find Hospitals</h2>
          </div>
          <div className="results-info">
            {filteredHospitals.length > 0 && (
              <span className="results-count">{filteredHospitals.length} found</span>
            )}
          </div>
        </div>

        {/* Direct State & City Filters */}
        <div className="direct-filters">
          <div className="filter-row">
            <div className="filter-group">
              <label>State</label>
              <select
                value={selectedState}
                onChange={(e) => handleStateChange(e.target.value)}
                className="filter-select"
              >
                <option value="">Select State</option>
                {indianStates.map(state => (
                  <option key={state.code} value={state.code}>
                    {state.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>City</label>
              <select
                value={selectedCity}
                onChange={(e) => handleCityChange(e.target.value)}
                className="filter-select"
                disabled={!selectedState}
              >
                <option value="">Select City</option>
                {selectedStateData?.cities.map(city => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <motion.button
              className="search-btn"
              onClick={handleSearchHospitals}
              disabled={!selectedState}
              whileHover={{ scale: selectedState ? 1.05 : 1 }}
              whileTap={{ scale: selectedState ? 0.95 : 1 }}
            >
              <MapPin size={16} />
              Search
            </motion.button>

            <motion.button
              className="gps-btn"
              onClick={getCurrentLocation}
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Navigation size={16} />
              {loading ? 'Finding...' : 'GPS'}
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Map Container */}
      <motion.div 
        className="map-wrapper"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <MapContainer
          ref={mapRef}
          center={[20.5937, 78.9629]} // Center of India
          zoom={5}
          className="leaflet-map"
          zoomControl={true}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* User Location Marker */}
          {userLocation && (
            <Marker position={[userLocation.lat, userLocation.lng]} icon={userLocationIcon}>
              <Popup>
                <div className="popup-content">
                  <h3>📍 Your Location</h3>
                  <p>Current position</p>
                </div>
              </Popup>
            </Marker>
          )}
          
          {/* Hospital Markers */}
          {filteredHospitals.map((hospital) => (
            <Marker
              key={hospital.id}
              position={[hospital.coordinates[0], hospital.coordinates[1]]}
            >
              <Popup maxWidth={350} className="hospital-popup">
                <div className="popup-content">
                  <div className="popup-header">
                    <h3>{hospital.name}</h3>
                    <div className="hospital-type-badge">{hospital.type}</div>
                  </div>
                  
                  <div className="popup-details">
                    <div className="detail-row">
                      <MapPin size={16} />
                      <span>{hospital.address}</span>
                    </div>
                    
                    <div className="detail-row">
                      <Star size={16} />
                      <span>{hospital.rating} ⭐ Rating</span>
                    </div>
                    
                    {hospital.distance && (
                      <div className="detail-row">
                        <Navigation size={16} />
                        <span>{hospital.distance} km away</span>
                      </div>
                    )}
                    
                    <div className="detail-row">
                      <Clock size={16} />
                      <span className={hospital.isOpen ? 'open' : 'closed'}>
                        {hospital.isOpen ? '🟢 Open Now' : '🔴 Closed'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="specialties">
                    <strong>Specialties:</strong>
                    <div className="specialty-tags">
                      {hospital.specialties.slice(0, 3).map((specialty, index) => (
                        <span key={index} className="specialty-tag">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="popup-actions">
                    <button
                      className="call-btn"
                      onClick={() => callHospital(hospital.phone)}
                    >
                      <Phone size={16} />
                      Call
                    </button>
                    <button
                      className="directions-btn"
                      onClick={() => openInMaps(hospital)}
                    >
                      <Navigation size={16} />
                      Directions
                    </button>
                    {hospital.website && (
                      <button
                        className="website-btn"
                        onClick={() => window.open(hospital.website, '_blank')}
                      >
                        <Globe size={16} />
                        Website
                      </button>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
          
          <FitBounds hospitals={filteredHospitals} userLocation={userLocation} />
        </MapContainer>

        {/* Welcome Message when no hospitals */}
        {filteredHospitals.length === 0 && (
          <div className="map-welcome-overlay">
            <div className="welcome-content">
              <Stethoscope size={48} />
              <h3>Find Hospitals Near You</h3>
              <p>Choose your state and city above to find hospitals in your area.</p>
              <div className="welcome-steps">
                <div className="step">
                  <span className="step-number">1</span>
                  <span>Choose State</span>
                </div>
                <div className="step">
                  <span className="step-number">2</span>
                  <span>Choose City</span>
                </div>
                <div className="step">
                  <span className="step-number">3</span>
                  <span>Search Hospitals</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>

      {/* Map Legend */}
      {filteredHospitals.length > 0 && (
        <div className="map-legend">
          <div className="legend-item">
            <div className="legend-marker hospital"></div>
            <span>Hospitals ({filteredHospitals.length})</span>
          </div>
          {userLocation && (
            <div className="legend-item">
              <div className="legend-marker user"></div>
              <span>Your Location</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LeafletHospitalMap;
