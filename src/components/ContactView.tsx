// src/components/ContactView.tsx
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircleCode, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Registration Query',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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

    // Field verification
    if (!formData.name.trim()) {
      setError('Please provide your full name.');
      setIsSubmitting(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please provide a valid university email address.');
      setIsSubmitting(false);
      return;
    }

    if (!formData.message.trim() || formData.message.length < 10) {
      setError('Your query message must be at least 10 characters long.');
      setIsSubmitting(false);
      return;
    }

    // Simulate database write & network delay
    setTimeout(() => {
      // Save contact logs in localStorage
      const existingLogs = JSON.parse(localStorage.getItem('sems_contact_logs') || '[]');
      existingLogs.push({
        ...formData,
        id: 'CON-' + Date.now(),
        date: new Date().toISOString()
      });
      localStorage.setItem('sems_contact_logs', JSON.stringify(existingLogs));

      setIsSubmitting(false);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: 'Registration Query', message: '' });
    }, 800);
  };

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
          Contact Helpdesk & Support
        </h1>
        <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
          Need technical help with event registration? Are you an organizer wanting to update event details? Drop us a query.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Helpdesk Coordinates Column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-3xl p-8 space-y-8 shadow-lg shadow-blue-500/10">
            <h3 className="font-display font-bold text-lg">Central Hub</h3>
            <p className="text-xs text-blue-100 leading-relaxed">
              Drop by the Central Computer Science Block for help regarding ticketing, physical pass printing, and on-spot cash registration desks.
            </p>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-blue-300 flex-shrink-0" />
                <div>
                  <span className="font-bold block text-white">Office Location</span>
                  <p className="text-blue-100 mt-1">Ground Floor, CSE Block A, National Campus</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-blue-300 flex-shrink-0" />
                <div>
                  <span className="font-bold block text-white">Support Phone</span>
                  <p className="text-blue-100 mt-1">+1 (555) 489-0294</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-blue-300 flex-shrink-0" />
                <div>
                  <span className="font-bold block text-white">General Inquiry</span>
                  <p className="text-blue-100 mt-1">support@smart-events.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center gap-4 shadow-3xs">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 flex-shrink-0">
              <MessageCircleCode className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-slate-400 block uppercase tracking-wider">Lobby Working Hours</span>
              <p className="text-xs font-bold text-slate-800 mt-1">Mon - Fri: 09:00 AM - 05:30 PM</p>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-slate-150 p-6 sm:p-10 rounded-3xl shadow-xs space-y-6">
            
            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-xl text-slate-900">Send an Enquiry</h3>
              <p className="text-xs text-slate-400">Our administrative support team usually reviews logs and responds within 24 hours.</p>
            </div>

            {success && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <div className="text-xs sm:text-sm">
                  <span className="font-bold">Message logged successfully!</span>
                  <p className="text-emerald-600 mt-1">Thank you. Your support ticket has been recorded in our secure local storage queue. We will contact you at your provided email shortly.</p>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs sm:text-sm font-semibold">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">Your Full Name <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="E.g., Sruthi Prasanna"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600">University Email Address <span className="text-rose-500">*</span></label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="E.g., suruthi@gmail.com"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Inquiry Subject</label>
                <select
                  name="subject"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm bg-white"
                  value={formData.subject}
                  onChange={handleChange}
                >
                  <option value="Registration Query">Registration / Ticket Pass Issue</option>
                  <option value="Event Sponsorship">Event Sponsorship Coordination</option>
                  <option value="Host Proposal">Department Host Proposal</option>
                  <option value="Database Correction">Database Error / Bug Report</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Your Inquiry Message <span className="text-rose-500">*</span></label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Provide a detailed description of your issue or question..."
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-xs sm:text-sm"
                  value={formData.message}
                  onChange={handleChange}
                />
                <span className="text-[10px] text-slate-400 block text-right">Minimum 10 characters required.</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Submit Enquiry
                  </>
                )}
              </button>
            </form>

          </div>
        </div>

      </div>

    </div>
  );
}
