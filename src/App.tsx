// src/App.tsx
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import LoginView from './components/LoginView';
import DashboardView from './components/DashboardView';
import EventsView from './components/EventsView';
import RegisterView from './components/RegisterView';
import SuccessView from './components/SuccessView';
import SecurityRulesView from './components/SecurityRulesView';
import { Event, Participant, UserAccount } from './types';
import { getEvents, mockAuth, mockFirestore, initLocalStorageDB } from './lib/firebase';
import { ShieldCheck, AlertCircle } from 'lucide-react';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  
  const [events, setEvents] = useState<Event[]>([]);
  const [registrations, setRegistrations] = useState<Participant[]>([]);
  
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [reprintRegistration, setReprintRegistration] = useState<Participant | null>(null);

  // Synchronize dynamic local-storage values
  const syncData = () => {
    initLocalStorageDB();
    const fetchedEvents = getEvents();
    setEvents(fetchedEvents);

    const loggedInUser = mockAuth.getCurrentUser();
    setCurrentUser(loggedInUser);

    if (loggedInUser) {
      const fetchedRegs = mockFirestore.getRegistrationsForUser(loggedInUser.email);
      setRegistrations(fetchedRegs);
    } else {
      setRegistrations([]);
    }
  };

  useEffect(() => {
    syncData();
  }, [currentRoute]);

  const handleLoginSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    // sync immediately
    const fetchedRegs = mockFirestore.getRegistrationsForUser(user.email);
    setRegistrations(fetchedRegs);
  };

  const handleLogout = () => {
    mockAuth.signOut();
    setCurrentUser(null);
    setRegistrations([]);
    setCurrentRoute('home');
  };

  const handleRegisterSuccess = (participant: Participant) => {
    setReprintRegistration(participant);
    // Refresh states
    syncData();
    setCurrentRoute('success');
  };

  const clearSuccessState = () => {
    setReprintRegistration(null);
    setSelectedEvent(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-700">
      
      {/* 1. SECURE NAVBAR SECTION */}
      <Navbar 
        currentRoute={currentRoute}
        setRoute={setCurrentRoute}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* 2. DYNAMIC WORKSPACE ROUTER */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {currentRoute === 'home' && (
          <HomeView 
            events={events}
            participants={registrations}
            setRoute={setCurrentRoute}
            setSelectedEvent={setSelectedEvent}
            setSearchQuery={setSearchQuery}
          />
        )}

        {currentRoute === 'events' && (
          <EventsView 
            events={events}
            registrations={registrations}
            setRoute={setCurrentRoute}
            setSelectedEventForReg={setSelectedEvent}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {currentRoute === 'about' && (
          <AboutView />
        )}

        {currentRoute === 'contact' && (
          <ContactView />
        )}

        {currentRoute === 'login' && (
          <LoginView 
            currentUser={currentUser}
            onLoginSuccess={handleLoginSuccess}
            setRoute={setCurrentRoute}
          />
        )}

        {currentRoute === 'dashboard' && currentUser && (
          <DashboardView 
            currentUser={currentUser}
            events={events}
            registrations={registrations}
            setRoute={setCurrentRoute}
            setSelectedEvent={setSelectedEvent}
            setReprintRegistration={setReprintRegistration}
          />
        )}

        {currentRoute === 'register' && (
          <RegisterView 
            currentUser={currentUser}
            selectedEvent={selectedEvent}
            events={events}
            onRegisterSuccess={handleRegisterSuccess}
            setRoute={setCurrentRoute}
          />
        )}

        {currentRoute === 'success' && (
          <SuccessView 
            participant={reprintRegistration}
            events={events}
            setRoute={setCurrentRoute}
            clearSuccessState={clearSuccessState}
          />
        )}

        {currentRoute === 'security' && (
          <SecurityRulesView />
        )}

        {/* 404 Visual Fallback page */}
        {![
          'home', 'events', 'about', 'contact', 'login', 
          'dashboard', 'register', 'success', 'security'
        ].includes(currentRoute) && (
          <div className="max-w-md mx-auto text-center py-16 space-y-4 animate-fade-in">
            <AlertCircle className="w-12 h-12 text-slate-300 mx-auto" />
            <h2 className="font-display font-black text-xl text-slate-900">404 - Section Not Found</h2>
            <p className="text-xs text-slate-500">The requested screen coordinate does not exist or has expired.</p>
            <button
              onClick={() => setCurrentRoute('home')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition"
            >
              Return Home
            </button>
          </div>
        )}

      </main>

      {/* 3. RESPONSIVE COMPLIANT FOOTER */}
      <Footer setRoute={setCurrentRoute} />

    </div>
  );
}
