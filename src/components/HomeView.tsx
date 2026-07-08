// src/components/HomeView.tsx
import React, { useState } from 'react';
import { Search, Sparkles, Calendar, MapPin, Users, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { Event, Participant } from '../types';

interface HomeViewProps {
  events: Event[];
  participants: Participant[];
  setRoute: (route: string) => void;
  setSelectedEvent: (event: Event | null) => void;
  setSearchQuery: (query: string) => void;
}

export default function HomeView({ events, participants, setRoute, setSelectedEvent, setSearchQuery }: HomeViewProps) {
  const [searchInput, setSearchInput] = useState('');

  // Calculate real-time statistics
  const totalEventsCount = events.length;
  const upcomingCount = events.filter(e => e.status === 'Active').length;
  const completedCount = events.filter(e => e.status === 'Completed').length;
  const totalRegistrations = participants.length;

  // Get 3 upcoming featured events
  const featuredEvents = events
    .filter(e => e.status === 'Active')
    .slice(0, 3);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setRoute('events');
  };

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setRoute('events');
  };

  return (
    <div className="space-y-16 animate-fade-in pb-12">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-800 text-white rounded-3xl py-16 px-6 sm:px-12 lg:px-16 shadow-xl shadow-blue-500/10">
        
        {/* Abstract Background Accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-2xl -ml-20 -mb-20 pointer-events-none" />

        <div className="relative max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-blue-300" /> Discover Campus life 2026
          </div>

          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
            Connecting Talent with <span className="text-blue-200">Campus Events</span>.
          </h1>

          <p className="text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
            Register for hackathons, choreography nights, deep-learning masterclasses, and sports championships. Experience seamless Firebase authentication and dynamic local database tracking.
          </p>

          {/* Integrated Search Bar inside Hero */}
          <form onSubmit={handleHeroSearchSubmit} className="max-w-xl flex items-center bg-white p-1.5 rounded-2xl shadow-lg">
            <div className="flex-1 flex items-center px-3 gap-2 text-slate-400">
              <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <input 
                type="text" 
                placeholder="Search events (e.g. hackathon, dance, free)..." 
                className="w-full bg-transparent border-none text-slate-800 text-sm font-medium placeholder-slate-400 focus:outline-none"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>
            <button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-bold px-6 py-3 rounded-xl transition flex items-center gap-1.5 shadow-md shadow-blue-600/15"
            >
              Search
            </button>
          </form>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-4 pt-3 text-xs text-blue-100/85 font-medium">
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Real-time Firebase persistence simulation</span>
            </div>
            <div className="hidden sm:block text-white/30">•</div>
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Duplicate entry checks</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REAL-TIME STATISTICS GRID */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs hover:shadow-md hover:border-blue-100 transition duration-300">
          <span className="text-xs text-slate-400 font-extrabold uppercase tracking-widest block">Total Available</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-display font-black text-slate-900">{totalEventsCount}</span>
            <span className="text-xs text-blue-600 font-bold">Programs</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Full collection of campus programs.</p>
        </div>

        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs hover:shadow-md hover:border-blue-100 transition duration-300">
          <span className="text-xs text-slate-400 font-extrabold uppercase tracking-widest block">Upcoming Events</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-display font-black text-blue-600">{upcomingCount}</span>
            <span className="text-xs text-blue-600 font-bold">Active</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Registrations currently open.</p>
        </div>

        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs hover:shadow-md hover:border-blue-100 transition duration-300">
          <span className="text-xs text-slate-400 font-extrabold uppercase tracking-widest block">Completed events</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-display font-black text-indigo-700">{completedCount}</span>
            <span className="text-xs text-indigo-700 font-bold">Archived</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Tracking completed after event date.</p>
        </div>

        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs hover:shadow-md hover:border-blue-100 transition duration-300">
          <span className="text-xs text-slate-400 font-extrabold uppercase tracking-widest block">Total Registered</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-display font-black text-emerald-600">{totalRegistrations}</span>
            <span className="text-xs text-emerald-600 font-bold">Seats</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Verified registrations logged in database.</p>
        </div>

      </section>

      {/* 3. FEATURED UPCOMING EVENTS */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Active Upcoming Events</h2>
            <p className="text-sm text-slate-500">Do not miss the deadlines. Register to reserve your team seat.</p>
          </div>
          <button 
            onClick={() => setRoute('events')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition"
          >
            Explore All Events <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredEvents.map((event) => (
            <div 
              key={event.eventId} 
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col group"
            >
              {/* Event Image Banner */}
              <div className="h-48 w-full relative bg-slate-100 overflow-hidden">
                <img 
                  src={event.posterImage} 
                  alt={event.eventName} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=1000';
                  }}
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/95 text-blue-600 font-bold text-[10px] uppercase tracking-wider rounded-full shadow-sm">
                    {event.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full ${
                    event.feeType === 'Free' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                  }`}>
                    {event.feeType === 'Free' ? 'FREE ENTRY' : 'PAID ENTRY'}
                  </span>
                </div>
              </div>

              {/* Event Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    <span>Date: {event.eventDate}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-blue-600 transition leading-snug line-clamp-1">
                    {event.eventName}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-50 flex items-center justify-between text-xs text-slate-500 gap-2">
                  <span className="flex items-center gap-1 font-medium truncate">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    {event.venue}
                  </span>
                  <span className="flex items-center gap-1 font-bold text-slate-700 flex-shrink-0">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    Size: {event.teamSize > 1 ? `Team of ${event.teamSize}` : 'Solo'}
                  </span>
                </div>

                <button
                  onClick={() => handleEventClick(event)}
                  className="w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 group-hover:bg-blue-600 group-hover:text-white"
                >
                  View Event Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. KEY ADVANTAGES INFO SECTION */}
      <section className="bg-slate-50 border border-slate-100 rounded-3xl p-8 sm:p-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="space-y-3">
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold text-sm">
            01
          </div>
          <h4 className="font-display font-bold text-lg text-slate-900">Firebase Auth & Session</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Your login parameters are handled securely via standard simulated auth state machine. Sessions persist locally inside your browser so you do not have to sign back in.
          </p>
        </div>

        <div className="space-y-3">
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold text-sm">
            02
          </div>
          <h4 className="font-display font-bold text-lg text-slate-900">Prevent Duplicate Registrations</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            The platform checks Firestore database rules and prevents multiple registration requests under the same participant email for any single event.
          </p>
        </div>

        <div className="space-y-3">
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold text-sm">
            03
          </div>
          <h4 className="font-display font-bold text-lg text-slate-900">Event Tracking Status</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Event status dynamically updates based on dates. View registered events on your dashboard, and look up completed ones under past archives.
          </p>
        </div>

      </section>

    </div>
  );
}
