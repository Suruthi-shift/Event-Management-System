// src/components/LoginView.tsx
import React, { useState } from 'react';
import { User, LogIn, Lock, AlertCircle, CheckCircle2, Key, HelpCircle } from 'lucide-react';
import { mockAuth } from '../lib/firebase';
import { UserAccount } from '../types';

interface LoginViewProps {
  currentUser: UserAccount | null;
  onLoginSuccess: (user: UserAccount) => void;
  setRoute: (route: string) => void;
}

export default function LoginView({ currentUser, onLoginSuccess, setRoute }: LoginViewProps) {
  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    college: '',
    department: '',
    year: '1st Year',
    gender: 'Male'
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please provide a valid email address.');
      setIsSubmitting(false);
      return;
    }

    if (formData.password.length < 8) {
      setError('Firebase Security Rules require passwords to be at least 8 characters long.');
      setIsSubmitting(false);
      return;
    }

    setTimeout(() => {
      if (isSignUpMode) {
        // Run SignUp
        const res = mockAuth.signUp(
          formData.name,
          formData.email,
          formData.phone,
          formData.college,
          formData.department,
          formData.year,
          formData.gender
        );

        if (res.success && res.user) {
          setSuccess('Account created successfully via Firebase Auth!');
          onLoginSuccess(res.user);
          setTimeout(() => setRoute('dashboard'), 1000);
        } else {
          setError(res.error || 'Registration failed.');
        }
      } else {
        // Run SignIn
        const res = mockAuth.signIn(formData.email);

        if (res.success && res.user) {
          setSuccess('Successfully authenticated via Firebase!');
          onLoginSuccess(res.user);
          setTimeout(() => setRoute('dashboard'), 1000);
        } else {
          setError(res.error || 'Authentication failed.');
        }
      }
      setIsSubmitting(false);
    }, 700);
  };

  // Pre-seed logins for demo ease
  const handleUseDemoAccount = (email: string) => {
    setFormData({
      ...formData,
      email: email,
      password: 'Password123!'
    });
    setIsSignUpMode(false);
  };

  return (
    <div className="max-w-md mx-auto bg-white border border-slate-200 p-8 rounded-3xl shadow-md space-y-6 animate-fade-in my-8">
      
      {/* View Header */}
      <div className="text-center space-y-2">
        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto shadow-inner">
          <Key className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-950 font-display">
          {isSignUpMode ? 'Participant Onboarding' : 'Participant Sign-On'}
        </h2>
        <p className="text-xs text-slate-400">
          {isSignUpMode 
            ? 'Create your university profile via Firebase Authentication' 
            : 'Access your registered ticket passes and event status dashboard'}
        </p>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-150 text-rose-800 text-xs font-semibold p-3.5 rounded-xl flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="bg-emerald-50 border border-emerald-150 text-emerald-800 text-xs font-semibold p-3.5 rounded-xl flex items-start gap-2.5 animate-pulse">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Auth Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {isSignUpMode && (
          <div className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 block">Full Student Name <span className="text-rose-500">*</span></label>
              <input
                type="text"
                name="name"
                required
                placeholder="E.g., Sruthi Prasanna"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">Phone Number <span className="text-rose-500">*</span></label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="10 digit phone"
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">College Affiliation <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  name="college"
                  required
                  placeholder="E.g., NIT Trichy"
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                  value={formData.college}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">Department <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  name="department"
                  required
                  placeholder="E.g., CSE"
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                  value={formData.department}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">Academic Year</label>
                <select
                  name="year"
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-white"
                  value={formData.year}
                  onChange={handleChange}
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 block">Gender</label>
              <select
                name="gender"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-white"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

          </div>
        )}

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 block">Email Address <span className="text-rose-500">*</span></label>
          <input
            type="email"
            name="email"
            required
            placeholder="E.g., prsuruthi6@gmail.com"
            className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 block">Password <span className="text-rose-500">*</span></label>
          <input
            type="password"
            name="password"
            required
            placeholder="Min 8 characters required"
            className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-600/10 transition flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          ) : (
            <>
              <LogIn className="w-4 h-4" /> 
              {isSignUpMode ? 'Register & Create Session' : 'Authenticate Credentials'}
            </>
          )}
        </button>

      </form>

      {/* Pre-seeded demo account quick shortcuts */}
      {!isSignUpMode && (
        <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl text-xs space-y-2">
          <span className="font-extrabold text-slate-600 flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-blue-500" /> Pre-configured Demo Accounts:
          </span>
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => handleUseDemoAccount('prsuruthi6@gmail.com')}
              className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 font-bold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 rounded-lg text-[10px] text-left transition flex-1"
            >
              👩‍💻 Sruthi (prsuruthi6@gmail.com)
            </button>
            <button
              onClick={() => handleUseDemoAccount('student@smart-events.com')}
              className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 font-bold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 rounded-lg text-[10px] text-left transition flex-1"
            >
              🧑‍🎓 Demo Student (student@smart-events.com)
            </button>
          </div>
        </div>
      )}

      {/* Mode Switch Footer */}
      <div className="text-center pt-2 border-t border-slate-100">
        <button
          onClick={() => {
            setIsSignUpMode(!isSignUpMode);
            setError('');
            setSuccess('');
          }}
          className="text-xs font-bold text-blue-600 hover:text-blue-700 transition"
        >
          {isSignUpMode 
            ? 'Already have a profile? Sign In' 
            : 'New student participant? Create a Profile'}
        </button>
      </div>

    </div>
  );
}
