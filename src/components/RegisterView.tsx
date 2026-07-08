// src/components/RegisterView.tsx
import React, { useState, useEffect } from 'react';
import { Calendar, User, Phone, BookOpen, MapPin, AlertCircle, CheckCircle2, ArrowLeft, ArrowRight, ShieldCheck, CreditCard, Sparkles } from 'lucide-react';
import { Event, Participant, UserAccount } from '../types';
import { mockFirestore } from '../lib/firebase';

interface RegisterViewProps {
  currentUser: UserAccount | null;
  selectedEvent: Event | null;
  events: Event[];
  onRegisterSuccess: (participant: Participant) => void;
  setRoute: (route: string) => void;
}

export default function RegisterView({ currentUser, selectedEvent, events, onRegisterSuccess, setRoute }: RegisterViewProps) {
  
  // Filter active events for dropdown pickers
  const todayStr = "2026-07-07";
  const activeEvents = events.filter(e => e.status === 'Active' && e.registrationDeadline >= todayStr);

  const [chosenEventId, setChosenEventId] = useState<string>(
    selectedEvent ? selectedEvent.eventId : (activeEvents[0]?.eventId || '')
  );

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    department: '',
    year: '1st Year',
    gender: 'Male'
  });

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-fill user data if logged in
  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        college: currentUser.college || '',
        department: currentUser.department || '',
        year: currentUser.year || '1st Year',
        gender: currentUser.gender || 'Male'
      });
    }
  }, [currentUser]);

  // Handle selectedEvent changes
  useEffect(() => {
    if (selectedEvent) {
      setChosenEventId(selectedEvent.eventId);
    }
  }, [selectedEvent]);

  const matchedEvent = events.find(e => e.eventId === chosenEventId);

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

    if (!currentUser) {
      setError('Firebase Security Rules require that you be logged in to register for events.');
      setIsSubmitting(false);
      return;
    }

    // 1. Inputs validation
    if (!formData.name.trim()) {
      setError('Student name is required.');
      setIsSubmitting(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please provide a valid university email address.');
      setIsSubmitting(false);
      return;
    }

    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setError('Phone number must be exactly 10 digits.');
      setIsSubmitting(false);
      return;
    }

    if (!formData.college.trim()) {
      setError('College affiliation is required.');
      setIsSubmitting(false);
      return;
    }

    if (!formData.department.trim()) {
      setError('Academic department is required.');
      setIsSubmitting(false);
      return;
    }

    if (!chosenEventId) {
      setError('Please select an active event.');
      setIsSubmitting(false);
      return;
    }

    // 2. Mock Firestore write
    setTimeout(() => {
      const result = mockFirestore.registerForEvent(chosenEventId, {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: cleanPhone,
        college: formData.college.trim(),
        department: formData.department.trim(),
        year: formData.year,
        gender: formData.gender,
        registeredEventId: chosenEventId
      });

      if (result.success && result.participantId) {
        // Build the complete Participant record
        const completeParticipant: Participant = {
          participantId: result.participantId,
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: cleanPhone,
          college: formData.college.trim(),
          department: formData.department.trim(),
          year: formData.year,
          gender: formData.gender,
          registeredEventId: chosenEventId,
          registrationDate: new Date().toISOString()
        };

        onRegisterSuccess(completeParticipant);
      } else {
        setError(result.error || 'Failed to submit registration.');
      }
      setIsSubmitting(false);
    }, 800);
  };

  // If not logged in, prompt to log in first
  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto bg-white border border-slate-200 p-8 rounded-3xl shadow-md space-y-6 text-center animate-fade-in my-8">
        <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mx-auto shadow-inner">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 font-display">Authentication Required</h2>
        <p className="text-xs text-slate-500 leading-relaxed">
          According to Firestore security rules, only authenticated students can submit event registration details. Please sign in or create an account to proceed.
        </p>
        <button
          onClick={() => setRoute('login')}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
        >
          Sign In / Create Profile <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in pb-12">
      
      {/* Event summary side card */}
      <div className="lg:col-span-1 space-y-6 text-left">
        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-3xs space-y-5">
          <button 
            onClick={() => setRoute('events')}
            className="text-xs font-bold text-slate-400 hover:text-slate-600 flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Catalog
          </button>

          <hr className="border-slate-100" />

          {matchedEvent ? (
            <div className="space-y-4">
              <div className="h-40 bg-slate-100 rounded-2xl overflow-hidden relative">
                <img 
                  src={matchedEvent.posterImage} 
                  alt={matchedEvent.eventName} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-0.5 bg-white/95 text-blue-600 font-extrabold text-[9px] uppercase tracking-wider rounded-full shadow-xs">
                    {matchedEvent.category}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] text-slate-400 font-bold block">{matchedEvent.organizer}</span>
                <h3 className="font-display font-extrabold text-base text-slate-900 leading-snug">
                  {matchedEvent.eventName}
                </h3>
              </div>

              <div className="space-y-2 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <span>📅</span>
                  <span className="font-bold text-slate-700">Date: {matchedEvent.eventDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>📍</span>
                  <span className="truncate">Venue: {matchedEvent.venue}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-slate-400" />
                  <span className="font-semibold text-slate-700">Entry: {matchedEvent.feeType}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-slate-400" />
                  <span className="font-semibold text-slate-700">Size: {matchedEvent.teamSize > 1 ? `Team of ${matchedEvent.teamSize}` : 'Solo participation'}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 text-slate-400 italic text-xs">
              Select an active event on the right to review parameters.
            </div>
          )}
        </div>

        <div className="bg-slate-50 border border-slate-150 p-5 rounded-2xl flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <div className="text-xs text-slate-500 leading-relaxed">
            <span className="font-bold text-slate-700 block">Firebase Guard Active</span>
            Ruleset `match /participants` validates that the registration email matches your secure Auth session token.
          </div>
        </div>
      </div>

      {/* Registration details form */}
      <div className="lg:col-span-2 text-left">
        <div className="bg-white border border-slate-200 p-6 sm:p-10 rounded-3xl shadow-xs space-y-6">
          
          <div className="space-y-1">
            <h3 className="font-display font-black text-xl text-slate-900">Event Reservation Form</h3>
            <p className="text-xs text-slate-400">Complete standard fields below to reserve your entry badge pass.</p>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-150 text-rose-800 text-xs font-semibold p-4 rounded-2xl flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Event Dropdown Selection (if multiple are open or no event pre-selected) */}
            <div className="space-y-1">
              <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">Target Event <span className="text-rose-500">*</span></label>
              <select
                required
                value={chosenEventId}
                onChange={(e) => setChosenEventId(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-white font-semibold text-slate-700"
              >
                {!selectedEvent && <option value="">-- Choose an active event --</option>}
                {activeEvents.map(e => (
                  <option key={e.eventId} value={e.eventId}>
                    {e.eventName} ({e.category}) - {e.eventDate}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">Student Name <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Sruthi Prasanna"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-slate-50 text-slate-500 cursor-not-allowed"
                  value={formData.name}
                  disabled
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">Secure Auth Email <span className="text-rose-500">*</span></label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="prsuruthi6@gmail.com"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-slate-50 text-slate-500 cursor-not-allowed"
                  value={formData.email}
                  disabled
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">Phone Number <span className="text-rose-500">*</span></label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="E.g., 9876543210"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-slate-50 text-slate-500 cursor-not-allowed"
                  value={formData.phone}
                  disabled
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">College Affiliation <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  name="college"
                  required
                  placeholder="E.g., Engineering College"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-slate-50 text-slate-500 cursor-not-allowed"
                  value={formData.college}
                  disabled
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1 sm:col-span-1">
                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">Department <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  name="department"
                  required
                  placeholder="E.g., IT"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-slate-50 text-slate-500 cursor-not-allowed"
                  value={formData.department}
                  disabled
                />
              </div>

              <div className="space-y-1 sm:col-span-1">
                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">Year</label>
                <select
                  name="year"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-slate-50 text-slate-500 cursor-not-allowed bg-white"
                  value={formData.year}
                  disabled
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>

              <div className="space-y-1 sm:col-span-1">
                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">Gender</label>
                <select
                  name="gender"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-slate-50 text-slate-500 cursor-not-allowed bg-white"
                  value={formData.gender}
                  disabled
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-xs text-slate-500 leading-normal flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span>We prefilled and locked your student details based on your authenticated profile coordinates. This ensures 100% accurate department statistics.</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !chosenEventId}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 text-white font-extrabold text-xs rounded-xl shadow-md shadow-blue-500/10 transition flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              {isSubmitting ? (
                <div className="animate-spin rounded-full h-4.5 w-4.5 border-b-2 border-white"></div>
              ) : (
                <>
                  Confirm Secure Register <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

          </form>

        </div>
      </div>

    </div>
  );
}
