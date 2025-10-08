import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Heart, 
  Activity,
  Shield,
  ChevronRight,
  ChevronLeft,
  Check
} from 'lucide-react';
import './SignupFlow.css';

const SignupFlow = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, control, formState: { errors }, reset } = useForm();
  const navigate = useNavigate();

  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async container => {
    // console.log(container);
  }, []);

  // Allergy options
  const allergyOptions = [
    { value: 'none', label: '✅ No Known Allergies', isFixed: true },
    { value: 'peanuts', label: '🥜 Peanuts' },
    { value: 'shellfish', label: '🦐 Shellfish' },
    { value: 'dairy', label: '🥛 Dairy Products' },
    { value: 'eggs', label: '🥚 Eggs' },
    { value: 'soy', label: '🌱 Soy' },
    { value: 'wheat', label: '🌾 Wheat/Gluten' },
    { value: 'fish', label: '🐟 Fish' },
    { value: 'treenuts', label: '🌰 Tree Nuts' },
    { value: 'latex', label: '🧤 Latex' },
    { value: 'penicillin', label: '💊 Penicillin' },
    { value: 'aspirin', label: '💊 Aspirin' },
    { value: 'pollen', label: '🌸 Pollen' },
    { value: 'dust', label: '🏠 Dust Mites' },
    { value: 'pet', label: '🐕 Pet Dander' }
  ];

  // Medication options
  const medicationOptions = [
    { value: 'none', label: '✅ No Current Medications', isFixed: true },
    { value: 'aspirin', label: '💊 Aspirin' },
    { value: 'ibuprofen', label: '💊 Ibuprofen' },
    { value: 'paracetamol', label: '💊 Paracetamol' },
    { value: 'metformin', label: '💊 Metformin' },
    { value: 'lisinopril', label: '💊 Lisinopril' },
    { value: 'amlodipine', label: '💊 Amlodipine' },
    { value: 'simvastatin', label: '💊 Simvastatin' },
    { value: 'omeprazole', label: '💊 Omeprazole' },
    { value: 'levothyroxine', label: '💊 Levothyroxine' },
    { value: 'albuterol', label: '💨 Albuterol Inhaler' },
    { value: 'insulin', label: '💉 Insulin' },
    { value: 'warfarin', label: '💊 Warfarin' },
    { value: 'prednisone', label: '💊 Prednisone' },
    { value: 'losartan', label: '💊 Losartan' }
  ];

  // Custom select styles for dark theme
  const selectStyles = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      border: '2px solid rgba(74, 222, 128, 0.3)',
      borderRadius: '12px',
      padding: '6px',
      boxShadow: state.isFocused ? '0 0 0 3px rgba(74, 222, 128, 0.2)' : 'none',
      backdropFilter: 'blur(10px)',
      '&:hover': {
        border: '2px solid rgba(74, 222, 128, 0.5)'
      }
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: 'rgba(26, 95, 63, 0.95)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(74, 222, 128, 0.3)',
      borderRadius: '12px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)'
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected 
        ? 'rgba(74, 222, 128, 0.3)' 
        : state.isFocused 
        ? 'rgba(74, 222, 128, 0.1)' 
        : 'transparent',
      color: 'white',
      '&:hover': {
        backgroundColor: 'rgba(74, 222, 128, 0.2)'
      }
    }),
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: 'rgba(74, 222, 128, 0.8)',
      borderRadius: '8px'
    }),
    multiValueLabel: (provided) => ({
      ...provided,
      color: 'white',
      fontWeight: '500'
    }),
    multiValueRemove: (provided) => ({
      ...provided,
      color: 'white',
      '&:hover': {
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        color: 'white'
      }
    }),
    placeholder: (provided) => ({
      ...provided,
      color: 'rgba(255, 255, 255, 0.7)'
    }),
    singleValue: (provided) => ({
      ...provided,
      color: 'white'
    }),
    input: (provided) => ({
      ...provided,
      color: 'white'
    })
  };

  const steps = [
    { id: 1, title: 'Personal Information', icon: User },
    { id: 2, title: 'Health Profile', icon: Heart },
    { id: 3, title: 'Emergency Contacts', icon: Shield }
  ];

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = (data) => {
    const updatedData = { ...formData, ...data };
    setFormData(updatedData);
    
    if (currentStep === 3) {
      setIsSubmitting(true);
      
      // Simulate processing time for better UX
      setTimeout(() => {
        // Final submission - save to localStorage for profile
        localStorage.setItem('userProfile', JSON.stringify(updatedData));
        console.log('Complete form data:', updatedData);
        
        // Call the onComplete callback to update parent state
        onComplete();
        
        // Navigate to home page
        navigate('/home');
      }, 1500);
    } else {
      nextStep();
    }
  };

  const renderPersonalInfo = () => (
    <motion.div
      key="personal"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="form-section"
    >
      <div className="form-header">
        <div className="step-icon">
          <User size={24} />
        </div>
        <h2>Personal Information</h2>
        <p>Let's start with your basic details</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="signup-form">
        <div className="form-row">
          <div className="form-group">
            <label>First Name</label>
            <div className="input-with-icon">
              <User size={18} />
              <input
                {...register('firstName', { required: 'First name is required' })}
                type="text"
                className="form-input"
                placeholder="Enter your first name"
              />
            </div>
            {errors.firstName && <span className="error">{errors.firstName.message}</span>}
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <div className="input-with-icon">
              <User size={18} />
              <input
                {...register('lastName', { required: 'Last name is required' })}
                type="text"
                className="form-input"
                placeholder="Enter your last name"
              />
            </div>
            {errors.lastName && <span className="error">{errors.lastName.message}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <div className="input-with-icon">
            <Mail size={18} />
            <input
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: 'Invalid email address'
                }
              })}
              type="email"
              className="form-input"
              placeholder="Enter your email address"
            />
          </div>
          {errors.email && <span className="error">{errors.email.message}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone Number</label>
            <div className="input-with-icon">
              <Phone size={18} />
              <input
                {...register('phone', { required: 'Phone number is required' })}
                type="tel"
                className="form-input"
                placeholder="+91 98765 43210"
              />
            </div>
            {errors.phone && <span className="error">{errors.phone.message}</span>}
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            <div className="input-with-icon">
              <Calendar size={18} />
              <input
                {...register('dateOfBirth', { required: 'Date of birth is required' })}
                type="date"
                className="form-input"
              />
            </div>
            {errors.dateOfBirth && <span className="error">{errors.dateOfBirth.message}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Address</label>
          <div className="input-with-icon">
            <MapPin size={18} />
            <textarea
              {...register('address', { required: 'Address is required' })}
              className="form-input"
              rows="3"
              placeholder="Enter your complete address"
            />
          </div>
          {errors.address && <span className="error">{errors.address.message}</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Next Step <ChevronRight size={18} />
          </button>
        </div>
      </form>
    </motion.div>
  );

  const renderHealthProfile = () => (
    <motion.div
      key="health"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="form-section"
    >
      <div className="form-header">
        <div className="step-icon">
          <Heart size={24} />
        </div>
        <h2>Health Profile</h2>
        <p>Help us understand your health better</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="signup-form">
        <div className="form-row">
          <div className="form-group">
            <label>Blood Group</label>
            <select
              {...register('bloodGroup', { required: 'Blood group is required' })}
              className="form-input"
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
            {errors.bloodGroup && <span className="error">{errors.bloodGroup.message}</span>}
          </div>

          <div className="form-group">
            <label>Height (cm)</label>
            <div className="input-with-icon">
              <Activity size={18} />
              <input
                {...register('height', { required: 'Height is required' })}
                type="number"
                className="form-input"
                placeholder="170"
              />
            </div>
            {errors.height && <span className="error">{errors.height.message}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Weight (kg)</label>
            <div className="input-with-icon">
              <Activity size={18} />
              <input
                {...register('weight', { required: 'Weight is required' })}
                type="number"
                className="form-input"
                placeholder="70"
              />
            </div>
            {errors.weight && <span className="error">{errors.weight.message}</span>}
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select
              {...register('gender', { required: 'Gender is required' })}
              className="form-input"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && <span className="error">{errors.gender.message}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Known Allergies</label>
          <Controller
            name="allergies"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                isMulti
                options={allergyOptions}
                styles={selectStyles}
                placeholder="Select any known allergies..."
                className="react-select-container"
                classNamePrefix="react-select"
                onChange={(selected) => {
                  // If "No Known Allergies" is selected, clear other selections
                  if (selected && selected.some(item => item.value === 'none')) {
                    field.onChange([{ value: 'none', label: '✅ No Known Allergies' }]);
                  } else {
                    field.onChange(selected);
                  }
                }}
              />
            )}
          />
        </div>

        <div className="form-group">
          <label>Current Medications</label>
          <Controller
            name="medications"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                isMulti
                options={medicationOptions}
                styles={selectStyles}
                placeholder="Select current medications..."
                className="react-select-container"
                classNamePrefix="react-select"
                onChange={(selected) => {
                  // If "No Current Medications" is selected, clear other selections
                  if (selected && selected.some(item => item.value === 'none')) {
                    field.onChange([{ value: 'none', label: '✅ No Current Medications' }]);
                  } else {
                    field.onChange(selected);
                  }
                }}
              />
            )}
          />
        </div>

        <div className="form-group">
          <label>Medical History</label>
          <textarea
            {...register('medicalHistory')}
            className="form-input"
            rows="4"
            placeholder="Brief medical history (optional)"
          />
        </div>

        <div className="form-actions">
          <button type="button" onClick={prevStep} className="btn-secondary">
            <ChevronLeft size={18} /> Previous
          </button>
          <button type="submit" className="btn-primary">
            Next Step <ChevronRight size={18} />
          </button>
        </div>
      </form>
    </motion.div>
  );

  const renderEmergencyContacts = () => (
    <motion.div
      key="emergency"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="form-section"
    >
      <div className="form-header">
        <div className="step-icon">
          <Shield size={24} />
        </div>
        <h2>Emergency Contacts</h2>
        <p>Add people we can contact in case of emergency</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="signup-form">
        <div className="emergency-contact">
          <h3>Primary Contact</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Name</label>
              <div className="input-with-icon">
                <User size={18} />
                <input
                  {...register('emergencyContact1Name', { required: 'Primary contact name is required' })}
                  type="text"
                  className="form-input"
                  placeholder="Contact person name"
                />
              </div>
              {errors.emergencyContact1Name && <span className="error">{errors.emergencyContact1Name.message}</span>}
            </div>

            <div className="form-group">
              <label>Relationship</label>
              <select
                {...register('emergencyContact1Relation', { required: 'Relationship is required' })}
                className="form-input"
              >
                <option value="">Select Relationship</option>
                <option value="parent">Parent</option>
                <option value="spouse">Spouse</option>
                <option value="sibling">Sibling</option>
                <option value="child">Child</option>
                <option value="friend">Friend</option>
                <option value="other">Other</option>
              </select>
              {errors.emergencyContact1Relation && <span className="error">{errors.emergencyContact1Relation.message}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <div className="input-with-icon">
              <Phone size={18} />
              <input
                {...register('emergencyContact1Phone', { required: 'Primary contact phone is required' })}
                type="tel"
                className="form-input"
                placeholder="+91 98765 43210"
              />
            </div>
            {errors.emergencyContact1Phone && <span className="error">{errors.emergencyContact1Phone.message}</span>}
          </div>
        </div>

        <div className="emergency-contact">
          <h3>Secondary Contact (Optional)</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Name</label>
              <div className="input-with-icon">
                <User size={18} />
                <input
                  {...register('emergencyContact2Name')}
                  type="text"
                  className="form-input"
                  placeholder="Contact person name"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Relationship</label>
              <select
                {...register('emergencyContact2Relation')}
                className="form-input"
              >
                <option value="">Select Relationship</option>
                <option value="parent">Parent</option>
                <option value="spouse">Spouse</option>
                <option value="sibling">Sibling</option>
                <option value="child">Child</option>
                <option value="friend">Friend</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <div className="input-with-icon">
              <Phone size={18} />
              <input
                {...register('emergencyContact2Phone')}
                type="tel"
                className="form-input"
                placeholder="+91 98765 43210"
              />
            </div>
          </div>
        </div>

        <div className="form-group">
          <label>
            <input
              {...register('termsAccepted', { required: 'You must accept the terms and conditions' })}
              type="checkbox"
              className="checkbox"
            />
            I agree to the Terms and Conditions and Privacy Policy
          </label>
          {errors.termsAccepted && <span className="error">{errors.termsAccepted.message}</span>}
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            onClick={prevStep} 
            className="btn-secondary"
            disabled={isSubmitting}
          >
            <ChevronLeft size={18} /> Previous
          </button>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <div className="loading-spinner"></div>
                Creating Profile...
              </>
            ) : (
              <>
                Complete Registration <Check size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );

  return (
    <div className="signup-flow medical-pattern">
      {/* Web3 Particle Background */}
      <Particles
        id="signup-particles"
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
                distance: 100,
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
              opacity: 0.2,
              width: 1,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: {
                default: "bounce",
              },
              random: false,
              speed: 1,
              straight: false,
            },
            number: {
              density: {
                enable: true,
                area: 1000,
              },
              value: 50,
            },
            opacity: {
              value: 0.3,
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
      <div className="signup-container glassmorphism">
        {/* Progress Steps */}
        <div className="progress-steps">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`step ${currentStep >= step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}
            >
              <div className="step-number">
                {currentStep > step.id ? <Check size={16} /> : step.id}
              </div>
              <div className="step-info">
                <div className="step-title">{step.title}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Form Content */}
        <div className="form-container">
          <AnimatePresence mode="wait">
            {currentStep === 1 && renderPersonalInfo()}
            {currentStep === 2 && renderHealthProfile()}
            {currentStep === 3 && renderEmergencyContacts()}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SignupFlow;
