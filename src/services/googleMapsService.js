import { Loader } from '@googlemaps/js-api-loader';

const GOOGLE_MAPS_API_KEY = 'AIzaSyCEdyJ14e4JQuL_BfUZybU-Vo8OxmPPazo';

class GoogleMapsService {
  constructor() {
    this.loader = new Loader({
      apiKey: GOOGLE_MAPS_API_KEY,
      version: 'weekly',
      libraries: ['places', 'geometry']
    });
    this.google = null;
    this.map = null;
    this.service = null;
    this.initialized = false;
  }

  async initialize() {
    if (this.initialized) return this.google;
    
    try {
      this.google = await this.loader.load();
      this.initialized = true;
      return this.google;
    } catch (error) {
      console.error('Failed to load Google Maps:', error);
      throw error;
    }
  }

  async initializeMap(mapElement, center = { lat: 28.6139, lng: 77.2090 }) {
    await this.initialize();
    
    this.map = new this.google.maps.Map(mapElement, {
      center: center,
      zoom: 12,
      styles: [
        {
          featureType: 'all',
          elementType: 'geometry.fill',
          stylers: [{ color: '#1a5f3f' }]
        },
        {
          featureType: 'water',
          elementType: 'geometry',
          stylers: [{ color: '#0f2027' }]
        },
        {
          featureType: 'road',
          elementType: 'geometry',
          stylers: [{ color: '#2c5364' }]
        },
        {
          featureType: 'poi.medical',
          elementType: 'geometry',
          stylers: [{ color: '#4ade80' }]
        }
      ]
    });

    this.service = new this.google.maps.places.PlacesService(this.map);
    return this.map;
  }

  async findNearbyHospitals(location, radius = 5000) {
    if (!this.service) {
      throw new Error('Google Maps service not initialized');
    }

    return new Promise((resolve, reject) => {
      const request = {
        location: location,
        radius: radius,
        type: ['hospital', 'doctor', 'health'],
        keyword: 'hospital clinic medical center'
      };

      this.service.nearbySearch(request, (results, status) => {
        if (status === this.google.maps.places.PlacesServiceStatus.OK) {
          const hospitals = results.map(place => this.formatHospitalData(place));
          resolve(hospitals);
        } else {
          reject(new Error(`Places service failed: ${status}`));
        }
      });
    });
  }

  async findHospitalsByCity(cityName, stateName) {
    if (!this.service) {
      throw new Error('Google Maps service not initialized');
    }

    return new Promise((resolve, reject) => {
      const request = {
        query: `hospitals in ${cityName}, ${stateName}, India`,
        fields: ['name', 'geometry', 'formatted_address', 'rating', 'photos', 'place_id', 'types', 'opening_hours']
      };

      this.service.textSearch(request, (results, status) => {
        if (status === this.google.maps.places.PlacesServiceStatus.OK) {
          const hospitals = results.slice(0, 10).map(place => this.formatHospitalData(place));
          resolve(hospitals);
        } else {
          reject(new Error(`Places service failed: ${status}`));
        }
      });
    });
  }

  async getHospitalDetails(placeId) {
    if (!this.service) {
      throw new Error('Google Maps service not initialized');
    }

    return new Promise((resolve, reject) => {
      const request = {
        placeId: placeId,
        fields: [
          'name', 'formatted_address', 'formatted_phone_number', 
          'rating', 'reviews', 'website', 'opening_hours', 
          'geometry', 'photos', 'types'
        ]
      };

      this.service.getDetails(request, (place, status) => {
        if (status === this.google.maps.places.PlacesServiceStatus.OK) {
          resolve(this.formatDetailedHospitalData(place));
        } else {
          reject(new Error(`Place details failed: ${status}`));
        }
      });
    });
  }

  formatHospitalData(place) {
    const types = place.types || [];
    const isHospital = types.includes('hospital');
    const isClinic = types.includes('doctor') || types.includes('health');
    
    let hospitalType = 'Medical Center';
    if (isHospital) hospitalType = 'Hospital';
    else if (isClinic) hospitalType = 'Clinic';

    return {
      id: place.place_id,
      name: place.name,
      address: place.formatted_address || place.vicinity,
      type: hospitalType,
      rating: place.rating || 0,
      coordinates: {
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng()
      },
      placeId: place.place_id,
      photos: place.photos ? place.photos.slice(0, 1).map(photo => 
        photo.getUrl({ maxWidth: 300, maxHeight: 200 })
      ) : [],
      isOpen: place.opening_hours?.isOpen() || null,
      priceLevel: place.price_level || null
    };
  }

  formatDetailedHospitalData(place) {
    const basicData = this.formatHospitalData(place);
    
    return {
      ...basicData,
      phone: place.formatted_phone_number,
      website: place.website,
      reviews: place.reviews ? place.reviews.slice(0, 3) : [],
      openingHours: place.opening_hours?.weekday_text || [],
      totalRatings: place.user_ratings_total || 0
    };
  }

  calculateDistance(point1, point2) {
    if (!this.google) return null;
    
    const distance = this.google.maps.geometry.spherical.computeDistanceBetween(
      new this.google.maps.LatLng(point1.lat, point1.lng),
      new this.google.maps.LatLng(point2.lat, point2.lng)
    );
    
    // Convert meters to kilometers
    const km = (distance / 1000).toFixed(1);
    return `${km} km`;
  }

  openInGoogleMaps(hospital) {
    const { lat, lng } = hospital.coordinates;
    const query = encodeURIComponent(hospital.name + ' ' + hospital.address);
    const url = `https://www.google.com/maps/search/${query}/@${lat},${lng},15z`;
    window.open(url, '_blank');
  }

  getCurrentLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  }

  // City coordinates for major Indian cities
  getCityCoordinates(cityName, stateName) {
    const cityCoords = {
      'Mumbai': { lat: 19.0760, lng: 72.8777 },
      'Pune': { lat: 18.5204, lng: 73.8567 },
      'Nagpur': { lat: 21.1458, lng: 79.0882 },
      'New Delhi': { lat: 28.6139, lng: 77.2090 },
      'Central Delhi': { lat: 28.6508, lng: 77.2311 },
      'South Delhi': { lat: 28.5355, lng: 77.2283 },
      'Bangalore': { lat: 12.9716, lng: 77.5946 },
      'Mysore': { lat: 12.2958, lng: 76.6394 },
      'Chennai': { lat: 13.0827, lng: 80.2707 },
      'Coimbatore': { lat: 11.0168, lng: 76.9558 },
      'Kolkata': { lat: 22.5726, lng: 88.3639 },
      'Howrah': { lat: 22.5958, lng: 88.2636 },
      'Ahmedabad': { lat: 23.0225, lng: 72.5714 },
      'Surat': { lat: 21.1702, lng: 72.8311 },
      'Jaipur': { lat: 26.9124, lng: 75.7873 },
      'Jodhpur': { lat: 26.2389, lng: 73.0243 },
      'Lucknow': { lat: 26.8467, lng: 80.9462 },
      'Kanpur': { lat: 26.4499, lng: 80.3319 },
      'Hyderabad': { lat: 17.3850, lng: 78.4867 },
      'Warangal': { lat: 17.9689, lng: 79.5941 },
      'Visakhapatnam': { lat: 17.6868, lng: 83.2185 },
      'Vijayawada': { lat: 16.5062, lng: 80.6480 }
    };

    return cityCoords[cityName] || { lat: 20.5937, lng: 78.9629 }; // Default to India center
  }
}

export default new GoogleMapsService();
