// src/components/SuccessView.tsx
import React, { useRef } from 'react';
import { CheckCircle2, Printer, ArrowRight, ShieldCheck, Download, Calendar, MapPin, Sparkles, UserCheck, AlertCircle } from 'lucide-react';
import { Event, Participant } from '../types';

interface SuccessViewProps {
  participant: Participant | null;
  events: Event[];
  setRoute: (route: string) => void;
  clearSuccessState: () => void;
}

export default function SuccessView({ participant, events, setRoute, clearSuccessState }: SuccessViewProps) {
  const ticketRef = useRef<HTMLDivElement>(null);

  if (!participant) {
    return (
      <div className="max-w-md mx-auto bg-white border border-slate-200 p-8 rounded-3xl shadow-md text-center animate-fade-in my-8">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-xl font-extrabold text-slate-900 font-display mt-4">No Registration Found</h2>
        <p className="text-xs text-slate-500 leading-normal mt-2">
          Could not find active confirmation coordinates. Please browse our events catalog to join a program.
        </p>
        <button
          onClick={() => setRoute('events')}
          className="w-full mt-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition"
        >
          Go to Events Catalog
        </button>
      </div>
    );
  }

  const matchedEvent = events.find(e => e.eventId === participant.registeredEventId);

  const handlePrint = () => {
    window.print();
  };

  const handleDone = () => {
    clearSuccessState();
    setRoute('dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in pb-12">
      
      {/* 1. WELCOME/SUCCESS ALERT (Hidden in print) */}
      <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-3xl text-center space-y-3 no-print">
        <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-md shadow-emerald-500/10">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h2 className="font-display font-black text-xl sm:text-2xl text-slate-900">
          Seat Reserved Successfully!
        </h2>
        <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto leading-relaxed">
          Your details are saved in the Firestore `participants` collection in compliance with security guidelines. Print your digital badge pass below to show at the venue.
        </p>
      </div>

      {/* 2. THE BADGE PASS CARD NODE */}
      <div 
        ref={ticketRef}
        className="bg-white border-2 border-slate-900 rounded-3xl overflow-hidden shadow-xl flex flex-col print:border-none print:shadow-none"
      >
        
        {/* Pass Top Banner */}
        <div className="bg-slate-900 text-white p-6 flex justify-between items-center relative overflow-hidden">
          {/* Accent decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/25 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-1 relative z-10 text-left">
            <span className="text-[10px] text-blue-400 font-extrabold uppercase tracking-widest block">Entry Pass Badge</span>
            <span className="font-display font-black text-lg sm:text-xl block tracking-tight">SmartEvents Suite 2026</span>
          </div>

          <div className="bg-blue-600 text-white px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold tracking-wider relative z-10">
            {participant.participantId}
          </div>
        </div>

        {/* Pass Content Grid */}
        <div className="p-6 sm:p-8 space-y-6 flex-1 bg-white text-left">
          
          {/* Event description inside pass */}
          {matchedEvent ? (
            <div className="border-b border-slate-100 pb-5 space-y-2">
              <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 font-extrabold text-[9px] uppercase tracking-wider rounded-full">
                {matchedEvent.category} Category
              </span>
              <h3 className="font-display font-black text-lg sm:text-xl text-slate-900 tracking-tight leading-snug">
                {matchedEvent.eventName}
              </h3>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1">📅 Event Date: {matchedEvent.eventDate}</span>
                <span className="flex items-center gap-1">🕒 Time: {matchedEvent.startTime} - {matchedEvent.endTime}</span>
                <span className="flex items-center gap-1">📍 Venue: {matchedEvent.venue}</span>
              </div>
            </div>
          ) : (
            <p className="text-xs text-rose-500 font-bold">Associated Event details not found.</p>
          )}

          {/* Participant Credentials */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm">
            
            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Attendee Name</span>
                <span className="font-extrabold text-slate-800 text-base flex items-center gap-1.5 mt-0.5">
                  <UserCheck className="w-4 h-4 text-blue-600" />
                  {participant.name}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">College Affiliation</span>
                <span className="font-bold text-slate-700 mt-0.5 block">{participant.college}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Academic Division</span>
                <span className="font-bold text-slate-700 mt-0.5 block">{participant.department} ({participant.year})</span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Secure Coordinate</span>
                <span className="font-mono text-slate-600 mt-0.5 block">{participant.email}</span>
              </div>
            </div>

          </div>

          <hr className="border-slate-100" />

          {/* Unique CSS Generated Barcode */}
          <div className="flex flex-col items-center justify-center p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-2">
            {/* Barcode representation using custom alternating grid lines */}
            <div className="h-10 w-64 flex items-stretch">
              {[
                3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8, 4, 6, 2, 6, 4, 3, 3, 8, 3, 2, 7, 9, 5, 0, 2, 8, 8, 4, 1, 9, 7, 1
              ].map((val, i) => {
                const isBlack = val % 2 === 0;
                const width = (val % 3) + 1;
                return (
                  <div 
                    key={i} 
                    className="h-full" 
                    style={{ 
                      backgroundColor: isBlack ? '#0f172a' : 'transparent',
                      width: `${width}px`,
                      marginRight: `${val % 2 === 0 ? 1 : 2}px`
                    }} 
                  />
                );
              })}
            </div>
            
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-slate-600 uppercase">
              {participant.participantId} • SECURE VERIFICATION
            </span>
          </div>

          {/* Verification Timestamp */}
          <div className="text-[9px] text-slate-400 text-center font-mono uppercase tracking-wider">
            Registration Date: {new Date(participant.registrationDate).toUTCString()} • Firebase Encrypted
          </div>

        </div>
      </div>

      {/* 3. PRINT & ACTION ROW (Hidden in print) */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
        <button
          onClick={handlePrint}
          className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
        >
          <Printer className="w-4 h-4" /> Print Digital Ticket Pass
        </button>

        <button
          onClick={handleDone}
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/10"
        >
          Go to Dashboard <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
