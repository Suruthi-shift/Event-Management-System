// src/components/DashboardView.tsx
import React from 'react';
import { Calendar, CheckCircle2, AlertCircle, Sparkles, Printer, ArrowRight, ShieldCheck, PieChart, BarChart3, Clock, ArrowUpRight } from 'lucide-react';
import { Event, Participant, UserAccount } from '../types';

interface DashboardViewProps {
  currentUser: UserAccount;
  events: Event[];
  registrations: Participant[];
  setRoute: (route: string) => void;
  setSelectedEvent: (event: Event | null) => void;
  setReprintRegistration: (p: Participant | null) => void;
}

export default function DashboardView({ currentUser, events, registrations, setRoute, setSelectedEvent, setReprintRegistration }: DashboardViewProps) {
  
  // Cross reference registrations with actual events metadata
  const userRegisteredEvents = registrations.map(reg => {
    const matchedEvent = events.find(e => e.eventId === reg.registeredEventId);
    return {
      registration: reg,
      event: matchedEvent
    };
  }).filter(item => item.event !== undefined) as { registration: Participant; event: Event }[];

  const todayStr = "2026-07-07";

  // Filter into Upcoming vs Completed registrations
  const upcomingRegistrations = userRegisteredEvents.filter(item => item.event.status === 'Active' && item.event.eventDate >= todayStr);
  const completedRegistrations = userRegisteredEvents.filter(item => item.event.status === 'Completed' || item.event.eventDate < todayStr);

  const totalRegisteredCount = registrations.length;
  const completedRegisteredCount = completedRegistrations.length;
  const activeRegisteredCount = upcomingRegistrations.length;

  // Calculate Category distribution for charts
  const categoriesList = ['Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar'];
  const categoryCounts = categoriesList.map(cat => {
    return {
      category: cat,
      count: userRegisteredEvents.filter(item => item.event.category === cat).length
    };
  });

  const maxCategoryCount = Math.max(...categoryCounts.map(c => c.count), 1);

  const handleReprint = (p: Participant) => {
    setReprintRegistration(p);
    setRoute('success');
  };

  return (
    <div className="space-y-10 animate-fade-in pb-12">
      
      {/* 1. HEADER ROW */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-3xl shadow-3xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200">Participant Panel</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] text-slate-400 font-mono">2026-07-07 Client Session</span>
          </div>
          <h1 className="font-display font-black text-2xl text-slate-900">
            Welcome Back, {currentUser.name}!
          </h1>
          <p className="text-xs text-slate-500">
            Profile registered under <strong className="text-slate-700">{currentUser.college || 'Central Campus'}</strong> • {currentUser.department}
          </p>
        </div>

        <button
          onClick={() => setRoute('events')}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center justify-center gap-1.5 self-start md:self-center"
        >
          Browse Upcoming Events <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 2. STATS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-center gap-4 shadow-3xs">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Total Registered</span>
            <span className="text-2xl font-display font-black text-slate-900 block mt-0.5">{totalRegisteredCount}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-center gap-4 shadow-3xs">
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Completed events</span>
            <span className="text-2xl font-display font-black text-emerald-600 block mt-0.5">{completedRegisteredCount}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-center gap-4 shadow-3xs">
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Active Upcoming</span>
            <span className="text-2xl font-display font-black text-amber-600 block mt-0.5">{activeRegisteredCount}</span>
          </div>
        </div>

      </div>

      {/* 3. DOUBLE PANEL: CHARTS & SUMMARY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Chart Column (1/3 width) */}
        <div className="lg:col-span-1 bg-white border border-slate-200 p-6 rounded-3xl shadow-3xs space-y-6">
          <div className="space-y-1">
            <h3 className="font-display font-bold text-base text-slate-900 flex items-center gap-1.5">
              <PieChart className="w-4 h-4 text-blue-600" /> Category Breakdown
            </h3>
            <p className="text-[10px] text-slate-400">Distribution of your registered events by category.</p>
          </div>

          {/* SVG Animated Bar Chart representation */}
          <div className="space-y-4 pt-2">
            {categoryCounts.map((item, i) => {
              const pct = (item.count / maxCategoryCount) * 100;
              return (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>{item.category}</span>
                    <span className="text-blue-600">{item.count} {item.count === 1 ? 'Event' : 'Events'}</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-1000" 
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl flex items-start gap-2.5 text-[11px] text-slate-500 leading-normal">
            <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>Category rules guarantee verified roster divisions for departmental scheduling.</span>
          </div>
        </div>

        {/* Registered Lists Column (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Registrations */}
          <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-3xs space-y-4">
            <h3 className="font-display font-extrabold text-lg text-slate-900 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Active Event Registrations
            </h3>

            {upcomingRegistrations.length === 0 ? (
              <div className="text-center py-8 space-y-4">
                <AlertCircle className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  You haven't registered for any active upcoming events yet. Check out the roster and join!
                </p>
                <button
                  onClick={() => setRoute('events')}
                  className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-xl transition"
                >
                  Explore Events Catalog
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingRegistrations.map((item) => (
                  <div 
                    key={item.registration.participantId} 
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-slate-100 rounded-2xl hover:border-blue-200 hover:bg-blue-50/10 transition gap-4"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-bold text-[9px] uppercase tracking-wide rounded-full">
                          {item.event.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">ID: {item.registration.participantId}</span>
                      </div>
                      <h4 className="font-bold text-sm text-slate-900">{item.event.eventName}</h4>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                        <span>📅 {item.event.eventDate}</span>
                        <span>📍 {item.event.venue}</span>
                        <span className="font-medium text-slate-700">👥 Solo/Team of {item.event.teamSize}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto self-stretch sm:self-center border-t sm:border-t-0 pt-2 sm:pt-0">
                      <button
                        onClick={() => handleReprint(item.registration)}
                        className="flex-1 sm:flex-initial px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
                        title="Print Digital Entry Pass Ticket"
                      >
                        <Printer className="w-3.5 h-3.5 text-slate-400" />
                        Pass
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Past/Completed Registrations */}
          <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-3xs space-y-4">
            <h3 className="font-display font-bold text-base text-slate-900 flex items-center gap-2 text-slate-600">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-400" /> Completed Events Archive
            </h3>

            {completedRegistrations.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No completed events in your archive history.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {completedRegistrations.map((item) => (
                  <div 
                    key={item.registration.participantId} 
                    className="p-4 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50 space-y-2 text-left"
                  >
                    <div className="flex justify-between items-center">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-500 font-bold text-[9px] uppercase tracking-wide rounded-full">
                        {item.event.category}
                      </span>
                      <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                        ✓ Attended
                      </span>
                    </div>
                    <h4 className="font-bold text-xs text-slate-800 line-clamp-1">{item.event.eventName}</h4>
                    <p className="text-[10px] text-slate-450">Date: {item.event.eventDate} • Reg ID: {item.registration.participantId}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
