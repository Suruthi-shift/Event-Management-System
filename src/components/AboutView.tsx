// src/components/AboutView.tsx
import React from 'react';
import { Calendar, ShieldAlert, Award, FileSpreadsheet, Send, HelpCircle } from 'lucide-react';

export default function AboutView() {
  const objectives = [
    {
      title: "Real-time Operations",
      desc: "Instantaneous state synchronization for participants registering across multiple university clubs.",
      icon: Calendar
    },
    {
      title: "Firebase Security Rules",
      desc: "Robust granular database rules defining public read access for events, but owner-only access for participant records.",
      icon: ShieldAlert
    },
    {
      title: "Event Status Lifecycle",
      desc: "Automatic status calculations marking active programs as completed once their set event dates pass.",
      icon: Award
    },
    {
      title: "Roster Management",
      desc: "Exportable receipts, unique digital passes, and detailed breakdown counts for student councils.",
      icon: FileSpreadsheet
    }
  ];

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      
      {/* Hero Banner Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
          About Smart Event Management System
        </h1>
        <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
          SmartEvents is a production-quality campus platform designed to empower students with single-point access to university events, hackathons, and sports tournaments.
        </p>
      </div>

      <hr className="border-slate-100" />

      {/* Modern Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
            Designed for Speed, Security, and Scalability
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            Whether you are coordinating an inter-college technical hackathon or looking forward to the annual choreo dance night, our platform abstracts database synchronization and authentication complexities.
          </p>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            Equipped with deep input validation safeguards, duplicate registration handlers, and strict Firebase Firestore schemas, this application matches production security guidelines.
          </p>
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 text-xs text-blue-700 leading-relaxed">
            <strong>🎓 Student Experience Focus:</strong> Developed with responsiveness in mind. From instant digital pass rendering to adaptive mobile layouts, students are guaranteed an eye-friendly, friction-free portal.
          </div>
        </div>

        {/* Technical/Vision Graphics or Block */}
        <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm space-y-6">
          <h3 className="font-display font-bold text-lg text-slate-900">Platform Pillars</h3>
          <div className="space-y-4">
            {objectives.map((obj, i) => {
              const Icon = obj.icon;
              return (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{obj.title}</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{obj.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 sm:p-12 space-y-8">
        <h3 className="font-display font-extrabold text-xl text-slate-900 text-center">Frequently Answered Queries</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
          
          <div className="bg-white p-6 rounded-2xl space-y-2 border border-slate-150 shadow-2xs">
            <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-500" /> How do I know if my registration succeeded?
            </h4>
            <p className="text-slate-500 leading-relaxed text-xs">
              Upon successful validation and collection storage, you will be redirected to the Ticket Pass Pass badge. You can also print the pass or review all of them inside your dashboard.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl space-y-2 border border-slate-150 shadow-2xs">
            <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-500" /> Can I register more than once?
            </h4>
            <p className="text-slate-500 leading-relaxed text-xs">
              To prevent roster clutter, duplicate registration checks are enforced based on email and event ID. The system will throw a descriptive error if you try registering again.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl space-y-2 border border-slate-150 shadow-2xs">
            <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-500" /> How are completed events marked?
            </h4>
            <p className="text-slate-500 leading-relaxed text-xs">
              Events are automatically checked against the system date. Once an event date has passed, its status switches to "Completed", archiving registrations safely.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl space-y-2 border border-slate-150 shadow-2xs">
            <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-500" /> What does 'Free' vs 'Paid' entail?
            </h4>
            <p className="text-slate-500 leading-relaxed text-xs">
              Paid events might require a registration fee to the host department desk during badge pickup. Specific details are outlined on individual event information cards.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
