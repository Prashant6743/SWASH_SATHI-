# Swasth Sathi - Medical Companion App

A comprehensive React-based medical companion application with a beautiful, modern UI designed for health management and medical assistance.

## Features

### 🎨 Modern Medical UI
- **Splash Screen**: Dark green medical theme with animated medical icons (stethoscope, heart, pills, injections)
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Medical Theme**: Consistent green color palette with medical iconography

### 📝 Comprehensive Signup Flow
**3-Part Registration Process:**

1. **Personal Information**
   - Full name, email, phone number
   - Date of birth and complete address
   - Form validation with medical-themed styling

2. **Health Profile**
   - Blood group, height, weight, gender
   - Known allergies and current medications
   - Medical history documentation

3. **Emergency Contacts**
   - Primary and secondary emergency contacts
   - Relationship details and phone numbers
   - Terms and conditions acceptance

### 🏠 Medical Dashboard
- **Health Vitals**: Real-time monitoring of heart rate, blood pressure, BMI, daily steps
- **Quick Actions**: Book appointments, add medications, view reports, emergency calls
- **Appointments**: Upcoming doctor visits with detailed information
- **Medications**: Medicine tracking with dosage and timing reminders
- **Emergency Services**: 24/7 medical assistance access

### 📱 Responsive Design
- Mobile-first approach with responsive layouts
- Bottom navigation for mobile devices
- Optimized for all screen sizes

## Technology Stack

- **React 18** - Modern React with hooks
- **React Router DOM** - Client-side routing
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful medical icons
- **React Hook Form** - Form handling and validation
- **CSS3** - Custom styling with CSS Grid and Flexbox

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd swasth-sathi
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── SplashScreen.js      # Animated splash screen
│   ├── SplashScreen.css     # Splash screen styles
│   ├── SignupFlow.js        # 3-part signup process
│   ├── SignupFlow.css       # Signup form styles
│   ├── HomePage.js          # Main dashboard
│   └── HomePage.css         # Dashboard styles
├── App.js                   # Main app component
├── App.css                  # Global app styles
├── index.js                 # React entry point
└── index.css                # Global CSS variables
```

## Key Components

### SplashScreen
- 3-second animated loading screen
- Floating medical icons with animations
- Progress bar with medical branding
- Dark green gradient background

### SignupFlow
- Multi-step form with progress indicator
- Comprehensive form validation
- Medical-themed input styling
- Smooth step transitions

### HomePage
- Health vitals dashboard
- Appointment management
- Medication tracking
- Emergency contact access
- Responsive bottom navigation

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Medical icons from Lucide React
- Animations powered by Framer Motion
- Design inspiration from modern healthcare applications
