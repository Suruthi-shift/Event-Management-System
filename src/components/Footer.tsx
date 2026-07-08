// src/components/Footer.tsx
import React from 'react';
import { Calendar, ShieldCheck, Mail, MapPin, Heart } from 'lucide-react';

interface FooterProps {
  setRoute: (route: string) => void;
}

export default function Footer({ setRoute }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 mt-auto border-t border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand/About */}
          <div className="space-y-4 col-span-1 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-black text-lg">
                E
              </div>
              <span className="font-display font-black text-white tracking-tight text-lg">SmartEvents</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              An offline-first, production-quality Event Management System built to facilitate seamless registrations, live event status tracking, and secure Firebase compliance models.
            </p>
            <div className="flex items-center gap-4 text-xs font-bold text-slate-500 uppercase tracking-widest pt-2">
              <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Firebase Auth</span>
              <span className="w-1 h-1 rounded-full bg-slate-700"></span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Firestore DB</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setRoute('home')} className="hover:text-white transition">
                  Welcome Hub
                </button>
              </li>
              <li>
                <button onClick={() => setRoute('events')} className="hover:text-white transition">
                  Browse Events
                </button>
              </li>
              <li>
                <button onClick={() => setRoute('about')} className="hover:text-white transition">
                  About the Platform
                </button>
              </li>
              <li>
                <button onClick={() => setRoute('contact')} className="hover:text-white transition">
                  Contact Helpdesk
                </button>
              </li>
            </ul>
          </div>

          {/* Platform Coordinates */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Support Hub</h4>
            <ul className="space-y-2 text-sm text-slate-450">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span>Central Campus Hall, Block A</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span>help@smart-events.com</span>
              </li>
              <li className="pt-2 text-xs text-slate-500 font-mono">
                System Time: 2026 UTC
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Smart Event Management System. Crafted in compliance with high-security rules.</p>
          <p className="flex items-center gap-1.5 font-medium">
            Developed for <span className="text-blue-500">Participant Registrations</span> with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
