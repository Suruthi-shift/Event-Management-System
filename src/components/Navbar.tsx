// src/components/Navbar.tsx
import React, { useState } from 'react';
import { Calendar, User, LogOut, ShieldAlert, Menu, X, Home, BookOpen, MessageSquare, Briefcase } from 'lucide-react';
import { UserAccount } from '../types';

interface NavbarProps {
  currentRoute: string;
  setRoute: (route: string) => void;
  currentUser: UserAccount | null;
  onLogout: () => void;
}

export default function Navbar({ currentRoute, setRoute, currentUser, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', value: 'home', icon: Home },
    { label: 'Events', value: 'events', icon: Calendar },
    { label: 'About', value: 'about', icon: BookOpen },
    { label: 'Contact', value: 'contact', icon: MessageSquare },
  ];

  const handleNavClick = (route: string) => {
    setRoute(route);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Brand Logo */}
          <div 
            className="flex items-center gap-2.5 cursor-pointer select-none group" 
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 bg-blue-600 group-hover:bg-blue-700 text-white rounded-xl flex items-center justify-center font-black text-xl shadow-md shadow-blue-500/10 transition">
              E
            </div>
            <div>
              <span className="font-display font-extrabold text-slate-900 tracking-tight text-base block leading-none">SmartEvents</span>
              <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider block mt-1">Management System</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => handleNavClick(item.value)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    isActive 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}

            <button
              onClick={() => handleNavClick('security')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                currentRoute === 'security'
                  ? 'bg-amber-50 text-amber-700'
                  : 'text-slate-600 hover:bg-amber-50/50 hover:text-amber-800'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              Firebase Rules
            </button>
          </div>

          {/* Desktop Auth State / Actions */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleNavClick('dashboard')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border border-slate-200 ${
                    currentRoute === 'dashboard'
                      ? 'bg-blue-600 text-white border-transparent'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  Dashboard
                </button>

                <div className="h-6 w-px bg-slate-200" />

                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-bold text-slate-900 block leading-tight">{currentUser.name}</span>
                    <span className="text-[10px] text-slate-400 block">{currentUser.email}</span>
                  </div>
                </div>

                <button
                  onClick={onLogout}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                  title="Logout Session"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('login')}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-1.5"
              >
                <User className="w-4 h-4" /> Participant Sign In
              </button>
            )}
          </div>

          {/* Mobile Hamburguer toggle */}
          <div className="flex items-center md:hidden gap-2">
            <button
              onClick={() => handleNavClick('security')}
              className="p-2 text-slate-500 hover:text-amber-600"
              title="Firebase Security"
            >
              <ShieldAlert className="w-5 h-5 text-amber-500" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3 shadow-inner">
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.value}
                  onClick={() => handleNavClick(item.value)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2.5 ${
                    currentRoute === item.value 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}

            <button
              onClick={() => handleNavClick('security')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2.5 ${
                currentRoute === 'security'
                  ? 'bg-amber-50 text-amber-700'
                  : 'text-slate-600 hover:bg-amber-50/50'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              Firebase Security Rules
            </button>
          </div>

          <div className="h-px bg-slate-100" />

          <div>
            {currentUser ? (
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="text-sm font-bold text-slate-900 block leading-tight">{currentUser.name}</span>
                    <span className="text-xs text-slate-400 block">{currentUser.email}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleNavClick('dashboard')}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2 shadow-xs transition"
                >
                  <Briefcase className="w-4 h-4" /> Go to Dashboard
                </button>

                <button
                  onClick={onLogout}
                  className="w-full py-2.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition"
                >
                  <LogOut className="w-4 h-4" /> Sign Out Session
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('login')}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition"
              >
                <User className="w-4 h-4" /> Participant Login
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
