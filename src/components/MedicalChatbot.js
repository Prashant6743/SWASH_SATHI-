import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Send, 
  X, 
  User,
  Heart,
  Thermometer,
  Activity,
  AlertCircle
} from 'lucide-react';
import './MedicalChatbot.css';

const MedicalChatbot = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Predefined medical responses
  const medicalResponses = {
    // Symptoms
    'fever': {
      response: "🌡️ For fever management:\n• Rest and stay hydrated\n• Take paracetamol as directed\n• Monitor temperature regularly\n• Seek medical help if fever exceeds 103°F (39.4°C)",
      icon: Thermometer
    },
    'headache': {
      response: "🧠 For headache relief:\n• Rest in a quiet, dark room\n• Apply cold/warm compress\n• Stay hydrated\n• Consider over-the-counter pain relief\n• Consult doctor if severe or persistent",
      icon: AlertCircle
    },
    'cough': {
      response: "😷 For cough management:\n• Stay hydrated with warm liquids\n• Use honey for soothing\n• Avoid irritants like smoke\n• Consider steam inhalation\n• See doctor if persistent or with blood",
      icon: Activity
    },
    'chest pain': {
      response: "⚠️ CHEST PAIN ALERT:\n• Seek immediate medical attention\n• Call emergency services if severe\n• Don't ignore chest pain\n• Could indicate serious condition\n• Get professional evaluation ASAP",
      icon: Heart
    },
    'stomach pain': {
      response: "🤢 For stomach pain:\n• Avoid solid foods temporarily\n• Stay hydrated with clear fluids\n• Try BRAT diet (Banana, Rice, Apple, Toast)\n• Apply warm compress\n• Consult doctor if severe or persistent",
      icon: AlertCircle
    },
    'cold': {
      response: "🤧 For cold symptoms:\n• Get plenty of rest\n• Drink warm fluids\n• Use saline nasal spray\n• Gargle with salt water\n• Usually resolves in 7-10 days",
      icon: Activity
    },
    'diabetes': {
      response: "🩺 Diabetes management:\n• Monitor blood sugar regularly\n• Follow prescribed medication\n• Maintain healthy diet\n• Exercise regularly\n• Regular doctor checkups essential",
      icon: Heart
    },
    'blood pressure': {
      response: "💓 Blood pressure management:\n• Reduce sodium intake\n• Exercise regularly\n• Maintain healthy weight\n• Limit alcohol\n• Take medications as prescribed\n• Monitor regularly",
      icon: Heart
    },
    'emergency': {
      response: "🚨 EMERGENCY SERVICES:\n• Call 108 (India Emergency)\n• Call 911 (US Emergency)\n• Describe symptoms clearly\n• Stay calm and follow instructions\n• Have someone stay with you if possible",
      icon: AlertCircle
    },
    'appointment': {
      response: "📅 To book an appointment:\n• Contact your preferred hospital\n• Use online booking systems\n• Call during business hours\n• Have your details ready\n• Mention urgency if needed",
      icon: Activity
    }
  };

  const quickSuggestions = [
    'fever', 'headache', 'cough', 'stomach pain', 
    'cold', 'diabetes', 'blood pressure', 'emergency'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial welcome message
      setMessages([{
        id: 1,
        text: "👋 Hello! I'm your AI Health Assistant. I can help you with common health symptoms and provide basic medical guidance.\n\n⚠️ **Important**: This is for informational purposes only. Always consult a healthcare professional for serious concerns.",
        sender: 'bot',
        timestamp: new Date()
      }]);
    }
  }, [isOpen]);

  const findBestResponse = (input) => {
    const lowerInput = input.toLowerCase();
    
    // Check for exact matches first
    for (const [key, value] of Object.entries(medicalResponses)) {
      if (lowerInput.includes(key)) {
        return value;
      }
    }

    // Check for related terms
    const relatedTerms = {
      'temperature': 'fever',
      'hot': 'fever',
      'pain': 'headache',
      'hurt': 'headache',
      'sick': 'cold',
      'sneeze': 'cold',
      'sugar': 'diabetes',
      'bp': 'blood pressure',
      'hypertension': 'blood pressure',
      'help': 'emergency',
      'urgent': 'emergency'
    };

    for (const [term, key] of Object.entries(relatedTerms)) {
      if (lowerInput.includes(term)) {
        return medicalResponses[key];
      }
    }

    return {
      response: "I understand you're looking for health information. I can help with:\n\n• Fever management\n• Headache relief\n• Cough treatment\n• Stomach pain\n• Cold symptoms\n• Diabetes care\n• Blood pressure\n• Emergency guidance\n\nPlease type a symptom or health concern, or click on the suggestions below.",
      icon: Bot
    };
  };

  const handleSendMessage = async (messageText = inputValue) => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const response = findBestResponse(messageText);
      const botMessage = {
        id: Date.now() + 1,
        text: response.response,
        sender: 'bot',
        timestamp: new Date(),
        icon: response.icon
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      className="chatbot-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div 
        className="chatbot-container"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="chatbot-header">
          <div className="bot-info">
            <div className="bot-avatar">
              <Bot size={24} />
            </div>
            <div>
              <h3>Swasth Sathi AI</h3>
              <span className="status">Online • Ready to Help</span>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="chatbot-messages">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                className={`message ${message.sender}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {message.sender === 'bot' && (
                  <div className="message-avatar">
                    {message.icon ? <message.icon size={16} /> : <Bot size={16} />}
                  </div>
                )}
                <div className="message-content">
                  <p>{message.text}</p>
                  <span className="message-time">
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
                {message.sender === 'user' && (
                  <div className="message-avatar">
                    <User size={16} />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isTyping && (
            <motion.div 
              className="message bot typing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="message-avatar">
                <Bot size={16} />
              </div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestions */}
        <div className="quick-suggestions">
          {quickSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              className="suggestion-btn"
              onClick={() => handleSendMessage(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="chatbot-input">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your health concern..."
            disabled={isTyping}
          />
          <button 
            className="send-btn"
            onClick={() => handleSendMessage()}
            disabled={!inputValue.trim() || isTyping}
          >
            <Send size={18} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MedicalChatbot;
