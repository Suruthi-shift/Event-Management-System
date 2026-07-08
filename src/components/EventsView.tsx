// src/components/EventsView.tsx
import React, { useState, useEffect } from 'react';
import { Search, Filter, Calendar, MapPin, Users, HelpCircle, X, Check, CreditCard, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Event, Participant, EventCategory } from '../types';

interface EventsViewProps {
  events: Event[];
  registrations: Participant[];
  setRoute: (route: string) => void;
  setSelectedEventForReg: (event: Event | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function EventsView({ events, registrations, setRoute, setSelectedEventForReg, searchQuery, setSearchQuery }: EventsViewProps) {
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [selectedFee, setSelectedFee] = useState<string>('All');
  const [detailEvent, setDetailEvent] = useState<Event | null>(null);

  const todayStr = "2026-07-07";

  // Filter Logic
  const filteredEvents = events.filter(event => {
    // 1. Search Query Match
    const matchesSearch = 
      event.eventName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. Category Match
    const matchesCat = selectedCat === 'All' || event.category === selectedCat;

    // 3. Fee Match
    const matchesFee = selectedFee === 'All' || event.feeType === selectedFee;

    return matchesSearch && matchesCat && matchesFee;
  });

  const handleRegisterClick = (event: Event) => {
    setSelectedEventForReg(event);
    setDetailEvent(null);
    setRoute('register');
  };

  const categories = ['All', 'Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar'];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* 1. FILTER HEADER BAR */}
      <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-3xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display font-extrabold text-xl text-slate-900">Events Catalog</h2>
            <p className="text-xs text-slate-400">Search and filter active campus invitations.</p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by event title, venue, or dept..."
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Category & Fee Selectors */}
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  selectedCat === cat 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Fee Type Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Entry Fee:</span>
            <select
              value={selectedFee}
              onChange={(e) => setSelectedFee(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold bg-white text-slate-700 focus:outline-none focus:border-blue-500"
            >
              <option value="All">All Fees</option>
              <option value="Free">Free Entry</option>
              <option value="Paid">Paid Entry</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2. EVENTS GRID LIST */}
      {filteredEvents.length === 0 ? (
        <div className="text-center bg-white border border-slate-200 rounded-3xl py-16 px-4 space-y-3">
          <HelpCircle className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="font-display font-bold text-lg text-slate-800">No Events Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            No events match your selected filters. Try broadening your keywords or clearing the category filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCat('All');
              setSelectedFee('All');
            }}
            className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-xl transition"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map(event => {
            const currentRegs = registrations.filter(r => r.registeredEventId === event.eventId).length;
            const isFull = currentRegs >= event.maxParticipants;
            const isDeadlinePassed = event.registrationDeadline < todayStr;
            const isCompleted = event.status === 'Completed' || event.eventDate < todayStr;

            return (
              <div 
                key={event.eventId}
                onClick={() => setDetailEvent(event)}
                className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-2xs hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer flex flex-col group text-left"
              >
                {/* Image Banner */}
                <div className="h-44 w-full relative bg-slate-100 overflow-hidden">
                  <img 
                    src={event.posterImage} 
                    alt={event.eventName} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=1000';
                    }}
                  />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 bg-white/95 text-blue-600 font-bold text-[9px] uppercase tracking-wider rounded-full shadow-xs">
                      {event.category}
                    </span>
                  </div>

                  {/* Fee tag */}
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full text-white shadow-xs ${
                      event.feeType === 'Free' ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}>
                      {event.feeType === 'Free' ? 'FREE' : 'PAID'}
                    </span>
                  </div>

                  {/* Complete/Deadline Overlays */}
                  {isCompleted ? (
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center">
                      <span className="px-4 py-1.5 bg-slate-800 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-full border border-slate-700">
                        Completed / Archived
                      </span>
                    </div>
                  ) : isDeadlinePassed ? (
                    <div className="absolute inset-0 bg-rose-950/40 backdrop-blur-xs flex items-center justify-center">
                      <span className="px-4 py-1.5 bg-rose-700 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-full">
                        Registration Closed
                      </span>
                    </div>
                  ) : isFull ? (
                    <div className="absolute inset-0 bg-amber-950/40 backdrop-blur-xs flex items-center justify-center">
                      <span className="px-4 py-1.5 bg-amber-600 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-full">
                        Sold Out / Full
                      </span>
                    </div>
                  ) : null}
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-400 font-bold block">{event.organizer}</span>
                    <h3 className="font-display font-black text-base text-slate-900 group-hover:text-blue-600 transition leading-snug line-clamp-1">
                      {event.eventName}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  {/* Capacity Counter */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                      <span>Seats Reservation:</span>
                      <span className={isFull ? 'text-amber-600' : 'text-blue-600'}>
                        {currentRegs} / {event.maxParticipants} Registered
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${isFull ? 'bg-amber-500' : 'bg-blue-600'}`}
                        style={{ width: `${Math.min((currentRegs / event.maxParticipants) * 100, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Footer Row */}
                  <div className="pt-3 border-t border-slate-50 flex items-center justify-between text-xs text-slate-500 gap-2">
                    <span className="flex items-center gap-1 truncate font-medium">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      {event.venue}
                    </span>
                    <span className="text-xs font-bold text-slate-700 flex-shrink-0">
                      📅 {event.eventDate}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 3. EVENT DETAIL MODAL PANEL */}
      {detailEvent && (() => {
        const currentRegs = registrations.filter(r => r.registeredEventId === detailEvent.eventId).length;
        const isFull = currentRegs >= detailEvent.maxParticipants;
        const isDeadlinePassed = detailEvent.registrationDeadline < todayStr;
        const isCompleted = detailEvent.status === 'Completed' || detailEvent.eventDate < todayStr;

        return (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in no-print">
            <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]">
              
              {/* Close Button */}
              <button 
                onClick={() => setDetailEvent(null)}
                className="absolute top-4 right-4 bg-slate-900/45 hover:bg-slate-900 text-white p-2 rounded-full transition z-10"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Banner */}
              <div className="h-60 w-full relative bg-slate-100">
                <img 
                  src={detailEvent.posterImage} 
                  alt={detailEvent.eventName} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=1000';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-6">
                  <div className="space-y-1 text-white">
                    <span className="px-2.5 py-0.5 bg-blue-600 text-white font-bold text-[9px] uppercase tracking-widest rounded-full">
                      {detailEvent.category}
                    </span>
                    <h2 className="font-display font-black text-xl sm:text-2xl tracking-tight leading-tight">
                      {detailEvent.eventName}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1 text-left">
                
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Description</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {detailEvent.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
                  
                  <div className="border border-slate-100 p-3 rounded-xl space-y-1">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Date & Timing</span>
                    <span className="font-bold text-slate-800 block">📅 {detailEvent.eventDate}</span>
                    <span className="text-xs text-slate-500 font-mono">🕒 {detailEvent.startTime} - {detailEvent.endTime}</span>
                  </div>

                  <div className="border border-slate-100 p-3 rounded-xl space-y-1">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Event Location Venue</span>
                    <span className="font-bold text-slate-800 block flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      {detailEvent.venue}
                    </span>
                    <span className="text-xs text-slate-400 block">{detailEvent.organizer}</span>
                  </div>

                  <div className="border border-slate-100 p-3 rounded-xl space-y-1">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Admission Costs</span>
                    <span className="font-extrabold block text-slate-800 flex items-center gap-1">
                      <CreditCard className="w-4 h-4 text-slate-400" />
                      {detailEvent.feeType === 'Free' ? 'FREE ENTRY' : 'REGISTRATION FEE APPLIES'}
                    </span>
                    <span className="text-xs text-slate-400 block">Requires student college ID card</span>
                  </div>

                  <div className="border border-slate-100 p-3 rounded-xl space-y-1">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Team Constellation</span>
                    <span className="font-bold text-slate-800 block">
                      👥 {detailEvent.teamSize > 1 ? `Team size of ${detailEvent.teamSize} members` : 'Solo Participation'}
                    </span>
                    <span className="text-xs text-slate-400 block">One registration pass per team</span>
                  </div>

                </div>

                <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Registration Limit</span>
                    <span className="font-bold text-slate-700">{currentRegs} registered / {detailEvent.maxParticipants} slots</span>
                  </div>
                  <div className="space-y-0.5 text-right">
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Deadline</span>
                    <span className="font-bold text-slate-700">⌛ {detailEvent.registrationDeadline}</span>
                  </div>
                </div>

                {/* Validation warnings on detailed view */}
                {isCompleted && (
                  <div className="bg-slate-100 border border-slate-200 text-slate-700 p-3 rounded-xl flex items-center gap-2 text-xs">
                    <Clock className="w-4 h-4 flex-shrink-0 text-slate-500" />
                    <span>This event has already taken place and is now in our archives.</span>
                  </div>
                )}

                {!isCompleted && isDeadlinePassed && (
                  <div className="bg-rose-50 border border-rose-150 text-rose-800 p-3 rounded-xl flex items-center gap-2 text-xs">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0 text-rose-500" />
                    <span>The registration deadline ({detailEvent.registrationDeadline}) for this event has already elapsed.</span>
                  </div>
                )}

                {!isCompleted && !isDeadlinePassed && isFull && (
                  <div className="bg-amber-50 border border-amber-150 text-amber-800 p-3 rounded-xl flex items-center gap-2 text-xs">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0 text-amber-500" />
                    <span>This event's reservation cap has been fully met. Registrations are closed.</span>
                  </div>
                )}

              </div>

              {/* Action Buttons */}
              <div className="bg-slate-50 p-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  onClick={() => setDetailEvent(null)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-900 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  disabled={isCompleted || isDeadlinePassed || isFull}
                  onClick={() => handleRegisterClick(detailEvent)}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-450 text-white font-extrabold text-xs rounded-xl shadow-xs transition"
                >
                  Register Now
                </button>
              </div>

            </div>
          </div>
        );
      })()}

    </div>
  );
}
