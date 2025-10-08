# Swasth Sathi Voice Assistant Bot API

## 🎤 Overview

The Swasth Sathi Voice Assistant Bot API is a comprehensive healthcare voice interface that enables natural language interactions with the Swasth Sathi medical companion platform. This API provides intelligent voice-driven healthcare assistance, real-time health monitoring, emergency services, and personalized medical guidance.

## 🚀 Key Capabilities

### 🩺 Health Monitoring & Analysis
- **Real-time Vitals Tracking**: Monitor heart rate, blood pressure, BMI, and daily steps
- **Health Status Assessment**: Intelligent analysis of health metrics with trend detection
- **Personalized Health Insights**: AI-powered recommendations based on user profile
- **Medication Reminders**: Voice-activated medication tracking and alerts

### 🏥 Medical Services Integration
- **Hospital Finder**: Voice-activated nearby hospital and clinic discovery
- **Appointment Booking**: Schedule medical appointments through voice commands
- **Emergency Services**: Instant access to emergency contacts and services
- **Doctor Consultation**: Connect with healthcare professionals via voice interface

### 🗣️ Natural Language Processing
- **Medical Query Understanding**: Comprehend complex health-related questions
- **Symptom Analysis**: Interpret symptom descriptions and provide guidance
- **Multi-language Support**: Support for multiple Indian languages
- **Context-aware Responses**: Maintain conversation context for better assistance

### 📊 Data Analytics & Reporting
- **Health Reports Generation**: Create comprehensive health summaries
- **Trend Analysis**: Track health patterns over time
- **Predictive Health Insights**: Early warning systems for health issues
- **Data Visualization**: Voice-driven chart and graph generation

## 🔧 API Architecture

### Core Services

#### 1. Voice Recognition Service
```javascript
// Speech-to-Text processing
POST /api/voice/recognize
{
  "audioData": "base64_encoded_audio",
  "language": "en-IN",
  "context": "medical"
}
```

#### 2. Natural Language Understanding (NLU)
```javascript
// Intent classification and entity extraction
POST /api/nlu/analyze
{
  "text": "Check my blood pressure from last week",
  "userId": "user_123",
  "sessionId": "session_456"
}
```

#### 3. Health Data Processing
```javascript
// Real-time health data analysis
GET /api/health/vitals/{userId}
POST /api/health/vitals/{userId}
{
  "heartRate": 72,
  "bloodPressure": "120/80",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

#### 4. Text-to-Speech Service
```javascript
// Convert responses to speech
POST /api/voice/synthesize
{
  "text": "Your blood pressure is normal at 120/80 mmHg",
  "voice": "female_indian",
  "language": "en-IN"
}
```

## 🎯 Voice Commands & Capabilities

### Health Monitoring Commands
```
"Check my heart rate"
"What's my blood pressure today?"
"Show me my BMI"
"How many steps have I taken?"
"Track my medication for diabetes"
"Remind me to take my pills at 8 PM"
```

### Medical Assistance Commands
```
"Find hospitals near me"
"Book an appointment with Dr. Smith"
"Call emergency services"
"What are the symptoms of fever?"
"I have a headache, what should I do?"
"Connect me to a doctor"
```

### Data & Reports Commands
```
"Generate my weekly health report"
"Show my blood pressure trends"
"Export my health data"
"Compare this month's vitals with last month"
"What's my health score?"
```

### Emergency Commands
```
"Emergency! Call 108"
"I need immediate medical help"
"Contact my emergency contact"
"Find the nearest emergency room"
"I'm having chest pain"
```

## 🔐 Authentication & API Keys

### Getting Started

1. **Register for API Access**
   ```bash
   curl -X POST https://api.swasthsathi.com/auth/register \
     -H "Content-Type: application/json" \
     -d '{
       "email": "developer@example.com",
       "organization": "Your Healthcare App",
       "use_case": "Voice Assistant Integration"
     }'
   ```

2. **Generate API Key**
   ```bash
   curl -X POST https://api.swasthsathi.com/auth/api-key \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -d '{
       "name": "Voice Bot API Key",
       "permissions": ["voice", "health_data", "medical_services"]
     }'
   ```

3. **API Key Usage**
   ```javascript
   // Include in all API requests
   headers: {
     'Authorization': 'Bearer YOUR_API_KEY',
     'Content-Type': 'application/json',
     'X-API-Version': 'v1'
   }
   ```

### Security Features
- **OAuth 2.0 Authentication**: Secure token-based authentication
- **Rate Limiting**: 1000 requests per hour for free tier
- **Data Encryption**: End-to-end encryption for health data
- **HIPAA Compliance**: Healthcare data protection standards
- **Audit Logging**: Complete request/response logging

## 📋 API Endpoints

### Voice Processing Endpoints

#### Speech Recognition
```http
POST /api/v1/voice/recognize
Content-Type: multipart/form-data

Parameters:
- audio_file: Audio file (WAV, MP3, OGG)
- language: Language code (en-IN, hi-IN, etc.)
- context: medical|general|emergency
```

#### Speech Synthesis
```http
POST /api/v1/voice/synthesize
Content-Type: application/json

{
  "text": "Your health report is ready",
  "voice_profile": "doctor_male|nurse_female|assistant_neutral",
  "speed": 1.0,
  "pitch": 1.0
}
```

### Health Data Endpoints

#### User Health Profile
```http
GET /api/v1/health/profile/{user_id}
PUT /api/v1/health/profile/{user_id}
DELETE /api/v1/health/profile/{user_id}
```

#### Vital Signs
```http
GET /api/v1/health/vitals/{user_id}?date_range=7d
POST /api/v1/health/vitals/{user_id}
```

#### Medications
```http
GET /api/v1/health/medications/{user_id}
POST /api/v1/health/medications/{user_id}
PUT /api/v1/health/medications/{user_id}/{medication_id}
```

### Medical Services Endpoints

#### Hospital Finder
```http
GET /api/v1/medical/hospitals/nearby?lat=28.6139&lng=77.2090&radius=5km
GET /api/v1/medical/hospitals/search?city=Mumbai&state=Maharashtra
```

#### Appointments
```http
GET /api/v1/medical/appointments/{user_id}
POST /api/v1/medical/appointments
PUT /api/v1/medical/appointments/{appointment_id}
```

#### Emergency Services
```http
POST /api/v1/emergency/alert
GET /api/v1/emergency/contacts/{user_id}
POST /api/v1/emergency/call
```

## 💡 Integration Examples

### Basic Voice Bot Setup
```javascript
const SwasthSathiVoiceAPI = require('swasth-sathi-voice-api');

const voiceBot = new SwasthSathiVoiceAPI({
  apiKey: 'your_api_key_here',
  baseURL: 'https://api.swasthsathi.com/v1',
  language: 'en-IN'
});

// Initialize voice recognition
voiceBot.startListening({
  onSpeechRecognized: async (text) => {
    const response = await voiceBot.processQuery(text);
    await voiceBot.speak(response.message);
  },
  onError: (error) => {
    console.error('Voice recognition error:', error);
  }
});
```

### Health Monitoring Integration
```javascript
// Monitor user vitals
async function monitorVitals(userId) {
  try {
    const vitals = await voiceBot.getHealthVitals(userId);
    
    if (vitals.heartRate > 100) {
      await voiceBot.speak(
        "Your heart rate is elevated. Please consider resting and staying hydrated."
      );
      
      // Send alert to emergency contacts if critical
      if (vitals.heartRate > 120) {
        await voiceBot.sendEmergencyAlert(userId, {
          type: 'elevated_heart_rate',
          value: vitals.heartRate
        });
      }
    }
  } catch (error) {
    console.error('Health monitoring error:', error);
  }
}
```

### Appointment Booking Flow
```javascript
// Voice-driven appointment booking
voiceBot.addIntent('book_appointment', async (entities) => {
  const { doctor_name, date, time } = entities;
  
  try {
    const appointment = await voiceBot.bookAppointment({
      doctorName: doctor_name,
      preferredDate: date,
      preferredTime: time,
      userId: currentUser.id
    });
    
    return {
      message: `Appointment booked with ${doctor_name} on ${date} at ${time}. 
                Confirmation number is ${appointment.confirmationId}.`,
      action: 'appointment_confirmed'
    };
  } catch (error) {
    return {
      message: "I couldn't book the appointment. Please try again or contact support.",
      action: 'booking_failed'
    };
  }
});
```

## 📊 Response Formats

### Standard API Response
```json
{
  "status": "success",
  "data": {
    "message": "Your blood pressure is normal",
    "voice_response": "base64_encoded_audio",
    "metadata": {
      "confidence": 0.95,
      "processing_time": "150ms",
      "language": "en-IN"
    }
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Health Data Response
```json
{
  "status": "success",
  "data": {
    "vitals": {
      "heart_rate": {
        "value": 72,
        "unit": "bpm",
        "status": "normal",
        "trend": "stable"
      },
      "blood_pressure": {
        "systolic": 120,
        "diastolic": 80,
        "unit": "mmHg",
        "status": "normal"
      }
    },
    "recommendations": [
      "Continue your current exercise routine",
      "Maintain a balanced diet"
    ]
  }
}
```

### Error Response
```json
{
  "status": "error",
  "error": {
    "code": "VOICE_RECOGNITION_FAILED",
    "message": "Unable to process audio input",
    "details": "Audio quality too low or background noise detected"
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## 🔧 SDK & Libraries

### JavaScript/Node.js SDK
```bash
npm install swasth-sathi-voice-sdk
```

### Python SDK
```bash
pip install swasth-sathi-voice-sdk
```

### React Native SDK
```bash
npm install @swasth-sathi/react-native-voice-sdk
```

### Flutter Plugin
```bash
flutter pub add swasth_sathi_voice
```

## 📈 Rate Limits & Pricing

### Free Tier
- **1,000 API calls/month**
- **10 concurrent voice sessions**
- **Basic health monitoring**
- **Standard support**

### Professional Tier ($99/month)
- **50,000 API calls/month**
- **100 concurrent voice sessions**
- **Advanced health analytics**
- **Priority support**
- **Custom voice profiles**

### Enterprise Tier (Custom pricing)
- **Unlimited API calls**
- **Unlimited concurrent sessions**
- **White-label solutions**
- **24/7 dedicated support**
- **On-premise deployment**

## 🛠️ Development Tools

### API Testing
```bash
# Test voice recognition
curl -X POST https://api.swasthsathi.com/v1/voice/recognize \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F "audio_file=@test_audio.wav" \
  -F "language=en-IN"

# Test health data retrieval
curl -X GET https://api.swasthsathi.com/v1/health/vitals/user_123 \
  -H "Authorization: Bearer YOUR_API_KEY"
```

### Webhook Configuration
```javascript
// Set up webhooks for real-time notifications
POST /api/v1/webhooks/configure
{
  "url": "https://your-app.com/webhooks/swasth-sathi",
  "events": [
    "health_alert",
    "appointment_reminder",
    "medication_reminder",
    "emergency_alert"
  ],
  "secret": "your_webhook_secret"
}
```

## 🌐 Supported Languages

- **English (India)**: en-IN
- **Hindi**: hi-IN
- **Bengali**: bn-IN
- **Telugu**: te-IN
- **Marathi**: mr-IN
- **Tamil**: ta-IN
- **Gujarati**: gu-IN
- **Kannada**: kn-IN
- **Malayalam**: ml-IN
- **Punjabi**: pa-IN

## 🚨 Emergency Features

### Automatic Emergency Detection
```javascript
// AI-powered emergency detection from voice patterns
{
  "emergency_keywords": [
    "help", "emergency", "pain", "chest pain", 
    "can't breathe", "unconscious", "accident"
  ],
  "voice_stress_analysis": true,
  "automatic_emergency_services": true,
  "emergency_contact_notification": true
}
```

### Emergency Response Flow
1. **Detection**: AI identifies emergency situation
2. **Verification**: Quick voice confirmation
3. **Alert**: Immediate notification to emergency contacts
4. **Services**: Automatic connection to emergency services
5. **Location**: GPS coordinates shared with responders
6. **Medical Info**: Critical health information transmitted

## 📞 Support & Documentation

### Developer Resources
- **API Documentation**: https://docs.swasthsathi.com/voice-api
- **SDK Documentation**: https://docs.swasthsathi.com/sdks
- **Code Examples**: https://github.com/swasth-sathi/voice-api-examples
- **Community Forum**: https://community.swasthsathi.com

### Support Channels
- **Email**: api-support@swasthsathi.com
- **Slack**: #swasth-sathi-developers
- **Phone**: +91-80-4567-8901 (Business hours)
- **Emergency**: +91-80-4567-8902 (24/7)

### SLA Commitments
- **99.9% Uptime**: Guaranteed service availability
- **<200ms Response Time**: For voice processing
- **24/7 Monitoring**: Continuous service monitoring
- **Instant Failover**: Automatic backup systems

## 🔮 Future Roadmap

### Q1 2024
- [ ] Advanced AI health predictions
- [ ] Integration with wearable devices
- [ ] Multi-modal interaction (voice + gesture)
- [ ] Telemedicine video integration

### Q2 2024
- [ ] Regional language expansion
- [ ] Offline voice processing
- [ ] Advanced medical knowledge base
- [ ] Integration with hospital systems

### Q3 2024
- [ ] AI-powered health coaching
- [ ] Family health management
- [ ] Insurance integration
- [ ] Prescription management

### Q4 2024
- [ ] Global expansion
- [ ] Advanced analytics dashboard
- [ ] Machine learning insights
- [ ] IoT device integration

## 📄 License & Terms

This API is provided under the Swasth Sathi Developer License Agreement. By using this API, you agree to:

- **Data Privacy**: Comply with healthcare data protection regulations
- **Usage Limits**: Respect rate limits and fair usage policies
- **Security**: Implement proper security measures for user data
- **Attribution**: Include proper attribution in your applications

For complete terms and conditions, visit: https://swasthsathi.com/developer-terms

---

**Ready to build the future of healthcare voice assistance?** 

Get started today with our comprehensive API and transform how users interact with healthcare technology through the power of voice.

For immediate assistance, contact our developer relations team at developers@swasthsathi.com
