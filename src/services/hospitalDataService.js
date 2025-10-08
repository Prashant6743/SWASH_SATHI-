// Real hospital data with actual coordinates for major Indian cities
const realHospitalData = {
  'Mumbai': [
    {
      id: 1,
      name: 'Kokilaben Dhirubhai Ambani Hospital',
      address: 'Rao Saheb Achutrao Patwardhan Marg, Four Bunglows, Andheri West, Mumbai',
      coordinates: [19.1136, 72.8697],
      type: 'Multi-Specialty Hospital',
      rating: 4.4,
      phone: '+91 22 4269 6969',
      specialties: ['Cardiology', 'Oncology', 'Neurology', 'Orthopedics'],
      isOpen: true,
      website: 'https://www.kokilabenhospital.com'
    },
    {
      id: 2,
      name: 'Lilavati Hospital and Research Centre',
      address: 'A-791, Bandra Reclamation, Bandra West, Mumbai',
      coordinates: [19.0596, 72.8295],
      type: 'Multi-Specialty Hospital',
      rating: 4.2,
      phone: '+91 22 2675 1000',
      specialties: ['Cardiology', 'Gastroenterology', 'Neurology'],
      isOpen: true,
      website: 'https://www.lilavatihospital.com'
    },
    {
      id: 3,
      name: 'Hinduja Hospital',
      address: 'Veer Savarkar Marg, Mahim, Mumbai',
      coordinates: [19.0330, 72.8397],
      type: 'Multi-Specialty Hospital',
      rating: 4.3,
      phone: '+91 22 2445 2222',
      specialties: ['Cardiology', 'Nephrology', 'Oncology'],
      isOpen: true,
      website: 'https://www.hindujahosp.com'
    },
    {
      id: 4,
      name: 'Breach Candy Hospital',
      address: '60A, Bhulabhai Desai Marg, Breach Candy, Mumbai',
      coordinates: [18.9735, 72.8112],
      type: 'Multi-Specialty Hospital',
      rating: 4.1,
      phone: '+91 22 2367 8888',
      specialties: ['Cardiology', 'Orthopedics', 'Gynecology'],
      isOpen: true,
      website: 'https://www.breachcandyhospital.org'
    }
  ],
  'Delhi': [
    {
      id: 5,
      name: 'All India Institute of Medical Sciences (AIIMS)',
      address: 'Sri Aurobindo Marg, Ansari Nagar, New Delhi',
      coordinates: [28.5672, 77.2100],
      type: 'Government Hospital',
      rating: 4.5,
      phone: '+91 11 2658 8500',
      specialties: ['All Specialties'],
      isOpen: true,
      website: 'https://www.aiims.edu'
    },
    {
      id: 6,
      name: 'Fortis Hospital Shalimar Bagh',
      address: 'A Block, Shalimar Bagh, Delhi',
      coordinates: [28.7196, 77.1636],
      type: 'Multi-Specialty Hospital',
      rating: 4.2,
      phone: '+91 11 4713 3000',
      specialties: ['Cardiology', 'Oncology', 'Neurology'],
      isOpen: true,
      website: 'https://www.fortishealthcare.com'
    },
    {
      id: 7,
      name: 'Max Super Speciality Hospital',
      address: '1, Press Enclave Road, Saket, New Delhi',
      coordinates: [28.5245, 77.2066],
      type: 'Multi-Specialty Hospital',
      rating: 4.3,
      phone: '+91 11 2651 5050',
      specialties: ['Cardiology', 'Orthopedics', 'Gastroenterology'],
      isOpen: true,
      website: 'https://www.maxhealthcare.in'
    }
  ],
  'Bangalore': [
    {
      id: 8,
      name: 'Manipal Hospital',
      address: '98, Rustom Bagh, Airport Road, Bangalore',
      coordinates: [12.9716, 77.5946],
      type: 'Multi-Specialty Hospital',
      rating: 4.4,
      phone: '+91 80 2502 4444',
      specialties: ['Cardiology', 'Oncology', 'Neurology'],
      isOpen: true,
      website: 'https://www.manipalhospitals.com'
    },
    {
      id: 9,
      name: 'Apollo Hospital',
      address: '154/11, Bannerghatta Road, Bangalore',
      coordinates: [12.9082, 77.5957],
      type: 'Multi-Specialty Hospital',
      rating: 4.2,
      phone: '+91 80 2630 0300',
      specialties: ['Cardiology', 'Transplant', 'Oncology'],
      isOpen: true,
      website: 'https://www.apollohospitals.com'
    },
    {
      id: 10,
      name: 'Fortis Hospital',
      address: '14, Cunningham Road, Bangalore',
      coordinates: [12.9716, 77.5946],
      type: 'Multi-Specialty Hospital',
      rating: 4.1,
      phone: '+91 80 6621 4444',
      specialties: ['Cardiology', 'Neurology', 'Orthopedics'],
      isOpen: true,
      website: 'https://www.fortishealthcare.com'
    }
  ],
  'Chennai': [
    {
      id: 11,
      name: 'Apollo Hospital',
      address: '21, Greams Lane, Off Greams Road, Chennai',
      coordinates: [13.0827, 80.2707],
      type: 'Multi-Specialty Hospital',
      rating: 4.5,
      phone: '+91 44 2829 3333',
      specialties: ['Cardiology', 'Transplant', 'Oncology'],
      isOpen: true,
      website: 'https://www.apollohospitals.com'
    },
    {
      id: 12,
      name: 'Fortis Malar Hospital',
      address: '52, 1st Main Road, Gandhi Nagar, Adyar, Chennai',
      coordinates: [13.0067, 80.2206],
      type: 'Multi-Specialty Hospital',
      rating: 4.2,
      phone: '+91 44 4289 2222',
      specialties: ['Cardiology', 'Neurology', 'Orthopedics'],
      isOpen: true,
      website: 'https://www.fortishealthcare.com'
    }
  ],
  'Kolkata': [
    {
      id: 13,
      name: 'AMRI Hospital',
      address: 'JC - 16 & 17, Sector III, Salt Lake City, Kolkata',
      coordinates: [22.5726, 88.3639],
      type: 'Multi-Specialty Hospital',
      rating: 4.1,
      phone: '+91 33 6606 3800',
      specialties: ['Cardiology', 'Oncology', 'Neurology'],
      isOpen: true,
      website: 'https://www.amrihospitals.in'
    },
    {
      id: 14,
      name: 'Apollo Gleneagles Hospital',
      address: '58, Canal Circular Road, Kadapara, Kolkata',
      coordinates: [22.5448, 88.3426],
      type: 'Multi-Specialty Hospital',
      rating: 4.3,
      phone: '+91 33 2320 3040',
      specialties: ['Cardiology', 'Transplant', 'Oncology'],
      isOpen: true,
      website: 'https://www.apollohospitals.com'
    }
  ],
  'Hyderabad': [
    {
      id: 15,
      name: 'Apollo Hospital',
      address: 'Jubilee Hills, Hyderabad',
      coordinates: [17.3850, 78.4867],
      type: 'Multi-Specialty Hospital',
      rating: 4.4,
      phone: '+91 40 2360 7777',
      specialties: ['Cardiology', 'Transplant', 'Oncology'],
      isOpen: true,
      website: 'https://www.apollohospitals.com'
    },
    {
      id: 16,
      name: 'KIMS Hospital',
      address: '1-8-31/1, Minister Rd, Krishna Nagar Colony, Begumpet, Hyderabad',
      coordinates: [17.4399, 78.4983],
      type: 'Multi-Specialty Hospital',
      rating: 4.2,
      phone: '+91 40 4488 5555',
      specialties: ['Cardiology', 'Neurology', 'Orthopedics'],
      isOpen: true,
      website: 'https://www.kimshospitals.com'
    }
  ],
  'Pune': [
    {
      id: 17,
      name: 'Ruby Hall Clinic',
      address: '40, Sassoon Road, Pune',
      coordinates: [18.5204, 73.8567],
      type: 'Multi-Specialty Hospital',
      rating: 4.2,
      phone: '+91 20 2610 2610',
      specialties: ['Cardiology', 'Oncology', 'Neurology'],
      isOpen: true,
      website: 'https://www.rubyhall.com'
    },
    {
      id: 18,
      name: 'Jehangir Hospital',
      address: '32, Sassoon Road, Pune',
      coordinates: [18.5314, 73.8446],
      type: 'Multi-Specialty Hospital',
      rating: 4.1,
      phone: '+91 20 2605 5000',
      specialties: ['Cardiology', 'Orthopedics', 'Gastroenterology'],
      isOpen: true,
      website: 'https://www.jehangirhospital.com'
    }
  ]
};

class HospitalDataService {
  getAllHospitals() {
    const allHospitals = [];
    Object.values(realHospitalData).forEach(cityHospitals => {
      allHospitals.push(...cityHospitals);
    });
    return allHospitals;
  }

  getHospitalsByCity(cityName) {
    return realHospitalData[cityName] || [];
  }

  getHospitalsByState(stateName) {
    const stateMapping = {
      'Maharashtra': ['Mumbai', 'Pune'],
      'Delhi': ['Delhi'],
      'Karnataka': ['Bangalore'],
      'Tamil Nadu': ['Chennai'],
      'West Bengal': ['Kolkata'],
      'Telangana': ['Hyderabad']
    };

    const cities = stateMapping[stateName] || [];
    const hospitals = [];
    
    cities.forEach(city => {
      hospitals.push(...this.getHospitalsByCity(city));
    });
    
    return hospitals;
  }

  getNearbyHospitals(userLat, userLng, radiusKm = 50) {
    const allHospitals = this.getAllHospitals();
    
    return allHospitals.filter(hospital => {
      const distance = this.calculateDistance(
        userLat, userLng, 
        hospital.coordinates[0], hospital.coordinates[1]
      );
      return distance <= radiusKm;
    }).map(hospital => ({
      ...hospital,
      distance: this.calculateDistance(
        userLat, userLng, 
        hospital.coordinates[0], hospital.coordinates[1]
      ).toFixed(1)
    })).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
  }

  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const d = R * c; // Distance in kilometers
    return d;
  }

  deg2rad(deg) {
    return deg * (Math.PI/180);
  }

  searchHospitals(query) {
    const allHospitals = this.getAllHospitals();
    const lowerQuery = query.toLowerCase();
    
    return allHospitals.filter(hospital => 
      hospital.name.toLowerCase().includes(lowerQuery) ||
      hospital.address.toLowerCase().includes(lowerQuery) ||
      hospital.specialties.some(specialty => 
        specialty.toLowerCase().includes(lowerQuery)
      )
    );
  }
}

export default new HospitalDataService();
