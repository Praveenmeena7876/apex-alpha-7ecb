import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const ProgressStep = ({ step, currentStep, label }) => (
  <div className="flex items-center space-x-2">
    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
      currentStep >= step
        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
        : 'bg-white/10 text-white/40 border border-white/20'
    }`}>
      {currentStep > step ? <Icon name="Check" className="w-4 h-4" /> : step}
    </div>
    <span className={`text-sm transition-colors ${
      currentStep >= step ? 'text-white' : 'text-white/40'
    }`}>
      {label}
    </span>
  </div>
);

const FileUpload = ({ onFileSelect, preview, onRemove }) => (
  <div className="relative">
    {preview ? (
      <div className="relative inline-block">
        <img
          src={preview}
          alt="Profile preview"
          className="w-32 h-32 rounded-full object-cover border-4 border-white/20"
        />
        <button
          onClick={onRemove}
          className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 transition-colors"
        >
          <Icon name="X" className="w-4 h-4" />
        </button>
      </div>
    ) : (
      <label className="flex flex-col items-center justify-center w-32 h-32 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-full border-2 border-dashed border-white/20 cursor-pointer transition-all duration-300 hover:border-white/40">
        <Icon name="Camera" className="w-8 h-8 text-white/40 mb-2" />
        <span className="text-white/60 text-sm">Upload Photo</span>
        <input
          type="file"
          accept="image/*"
          onChange={onFileSelect}
          className="hidden"
        />
      </label>
    )}
  </div>
);

const InterestTag = ({ interest, isSelected, onToggle }) => (
  <button
    onClick={() => onToggle(interest)}
    className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
      isSelected
        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
        : 'bg-white/10 text-white/60 hover:bg-white/20 border border-white/20'
    }`}
  >
    {interest}
  </button>
);

export default function Signup() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    fullName: '',
    bio: '',
    dateOfBirth: '',
    profilePhoto: null,
    interests: [],
    agreeToTerms: false,
    ageVerified: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const interests = [
    'Dance', 'Music', 'Comedy', 'Cooking', 'Travel', 'Fitness', 
    'Art', 'Fashion', 'Gaming', 'Technology', 'Education', 'Sports',
    'Photography', 'Beauty', 'DIY', 'Pets', 'Nature', 'Books'
  ];

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
      
      if (!formData.password) newErrors.password = 'Password is required';
      else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
      
      if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
      else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (step === 2) {
      if (!formData.username) newErrors.username = 'Username is required';
      else if (formData.username.length < 3) newErrors.username = 'Username must be at least 3 characters';
      
      if (!formData.fullName) newErrors.fullName = 'Full name is required';
      
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
      
      if (formData.bio.length > 150) newErrors.bio = 'Bio must be less than 150 characters';
    }
    
    if (step === 3) {
      if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';
      if (!formData.ageVerified) newErrors.ageVerified = 'You must verify your age';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) return;
    
    setIsLoading(true);
    
    // TODO: connect API endpoint using src/config/api.js
    // try {
    //   const formDataToSend = new FormData();
    //   formDataToSend.append('email', formData.email);
    //   formDataToSend.append('password', formData.password);
    //   formDataToSend.append('username', formData.username);
    //   formDataToSend.append('fullName', formData.fullName);
    //   formDataToSend.append('bio', formData.bio);
    //   formDataToSend.append('dateOfBirth', formData.dateOfBirth);
    //   formDataToSend.append('interests', JSON.stringify(formData.interests));
    //   if (formData.profilePhoto) {
    //     formDataToSend.append('profilePhoto', formData.profilePhoto);
    //   }
    
    //   const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH_SIGNUP}`, {
    //     method: 'POST',
    //     body: formDataToSend
    //   });
    
    //   const data = await response.json();
    
    //   if (response.ok) {
    //     localStorage.setItem('token', data.token);
    //     window.location.href = '/';
    //   } else {
    //     setErrors({ general: data.message || 'Signup failed' });
    //   }
    // } catch (error) {
    //   setErrors({ general: 'Network error. Please try again.' });
    // }
    
    setTimeout(() => {
      setIsLoading(false);
      console.log('Signup successful:', formData);
    }, 2000);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData({ ...formData, profilePhoto: event.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleInterest = (interest) => {
    setFormData({
      ...formData,
      interests: formData.interests.includes(interest)
        ? formData.interests.filter(i => i !== interest)
        : [...formData.interests, interest]
    });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Create Account</h2>
              <p className="text-white/60">Let's get started with your email</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/80">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Icon name="Mail" className="w-5 h-5 text-white/40" />
                  </div>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    className={`w-full bg-white/10 backdrop-blur-xl rounded-xl pl-10 pr-4 py-3 border text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 transition-colors ${
                      errors.email ? 'border-red-500/50' : 'border-white/20'
                    }`}
                  />
                </div>
                {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/80">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Icon name="Lock" className="w-5 h-5 text-white/40" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Create a password"
                    className={`w-full bg-white/10 backdrop-blur-xl rounded-xl pl-10 pr-12 py-3 border text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 transition-colors ${
                      errors.password ? 'border-red-500/50' : 'border-white/20'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-white/40 hover:text-white/60 transition-colors"
                  >
                    <Icon name={showPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
                  </button>
                </div>
                {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/80">Confirm Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Icon name="Lock" className="w-5 h-5 text-white/40" />
                  </div>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Confirm your password"
                    className={`w-full bg-white/10 backdrop-blur-xl rounded-xl pl-10 pr-12 py-3 border text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 transition-colors ${
                      errors.confirmPassword ? 'border-red-500/50' : 'border-white/20'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-white/40 hover:text-white/60 transition-colors"
                  >
                    <Icon name={showConfirmPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-red-400 text-sm">{errors.confirmPassword}</p>}
              </div>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Profile Setup</h2>
              <p className="text-white/60">Make it uniquely yours</p>
            </div>
            
            <div className="flex justify-center mb-6">
              <FileUpload
                onFileSelect={handleFileSelect}
                preview={formData.profilePhoto}
                onRemove={() => setFormData({ ...formData, profilePhoto: null })}
              />
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/80">Username</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Icon name="AtSign" className="w-5 h-5 text-white/40" />
                  </div>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    placeholder="Choose a username"
                    className={`w-full bg-white/10 backdrop-blur-xl rounded-xl pl-10 pr-4 py-3 border text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 transition-colors ${
                      errors.username ? 'border-red-500/50' : 'border-white/20'
                    }`}
                  />
                </div>
                {errors.username && <p className="text-red-400 text-sm">{errors.username}</p>}
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/80">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Icon name="User" className="w-5 h-5 text-white/40" />
                  </div>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className={`w-full bg-white/10 backdrop-blur-xl rounded-xl pl-10 pr-4 py-3 border text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 transition-colors ${
                      errors.fullName ? 'border-red-500/50' : 'border-white/20'
                    }`}
                  />
                </div>
                {errors.fullName && <p className="text-red-400 text-sm">{errors.fullName}</p>}
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/80">Date of Birth</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Icon name="Calendar" className="w-5 h-5 text-white/40" />
                  </div>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    className={`w-full bg-white/10 backdrop-blur-xl rounded-xl pl-10 pr-4 py-3 border text-white focus:outline-none focus:border-blue-500/50 transition-colors ${
                      errors.dateOfBirth ? 'border-red-500/50' : 'border-white/20'
                    }`}
                  />
                </div>
                {errors.dateOfBirth && <p className="text-red-400 text-sm">{errors.dateOfBirth}</p>}
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/80">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Tell us about yourself (optional)"
                  maxLength={150}
                  className={`w-full bg-white/10 backdrop-blur-xl rounded-xl p-4 border text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 transition-colors resize-none ${
                    errors.bio ? 'border-red-500/50' : 'border-white/20'
                  }`}
                  rows={3}
                />
                <div className="flex items-center justify-between">
                  <span className="text-white/40 text-xs">Max 150 characters</span>
                  <span className="text-white/40 text-xs">{formData.bio.length}/150</span>
                </div>
                {errors.bio && <p className="text-red-400 text-sm">{errors.bio}</p>}
              </div>
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Interests</h2>
              <p className="text-white/60">What are you interested in?</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-3">Choose your interests</label>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <InterestTag
                      key={interest}
                      interest={interest}
                      isSelected={formData.interests.includes(interest)}
                      onToggle={toggleInterest}
                    />
                  ))}
                </div>
              </div>
              
              <div className="space-y-4">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.ageVerified}
                    onChange={(e) => setFormData({ ...formData, ageVerified: e.target.checked })}
                    className="w-4 h-4 text-blue-500 bg-white/10 border-white/20 rounded focus:ring-blue-500/50"
                  />
                  <span className="text-white/80">I confirm I am at least 13 years old</span>
                </label>
                {errors.ageVerified && <p className="text-red-400 text-sm">{errors.ageVerified}</p>}
                
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                    className="w-4 h-4 text-blue-500 bg-white/10 border-white/20 rounded focus:ring-blue-500/50 mt-1"
                  />
                  <span className="text-white/80 text-sm">
                    I agree to the{' '}
                    <Link to="/terms" className="text-blue-400 hover:text-blue-300 underline">Terms of Service</Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-blue-400 hover:text-blue-300 underline">Privacy Policy</Link>
                  </span>
                </label>
                {errors.agreeToTerms && <p className="text-red-400 text-sm">{errors.agreeToTerms}</p>}
              </div>
            </div>
            
            {errors.general && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-3">
                <p className="text-red-400 text-sm">{errors.general}</p>
              </div>
            )}
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050506] via-[#0A0A0B] to-[#111113] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-4">
            <Icon name="Play" className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Join InstaTube</h1>
          <p className="text-white/60">Create your account in minutes</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8">
          <div className="flex items-center justify-between mb-8">
            <ProgressStep step={1} currentStep={currentStep} label="Account" />
            <ProgressStep step={2} currentStep={currentStep} label="Profile" />
            <ProgressStep step={3} currentStep={currentStep} label="Interests" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {renderStep()}

            <div className="flex items-center justify-between">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/20 font-medium transition-all duration-300"
                >
                  Back
                </button>
              )}
              
              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl ml-auto"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:from-gray-500 disabled:to-gray-600 text-white rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl ml-auto"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <Icon name="Loader" className="w-5 h-5 animate-spin" />
                      <span>Creating...</span>
                    </div>
                  ) : (
                    'Create Account'
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="mt-8 text-center">
          <p className="text-white/60">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>

        <div className="mt-4 text-center">
          <p className="text-white/40 text-xs">
            By signing up, you agree to our{' '}
            <Link to="/terms" className="hover:text-white/60 transition-colors">Terms of Service</Link>{' '}
            and{' '}
            <Link to="/privacy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}