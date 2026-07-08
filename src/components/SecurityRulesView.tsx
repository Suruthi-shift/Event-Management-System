// src/components/SecurityRulesView.tsx
import React from 'react';
import { ShieldCheck, Lock, Database, Code, Key } from 'lucide-react';
import { FIREBASE_AUTH_RULES, FIRESTORE_SECURITY_RULES } from '../lib/firebase';

export default function SecurityRulesView() {
  return (
    <div className="space-y-10 text-left animate-fade-in pb-12">
      
      {/* Page Header */}
      <div className="bg-white border border-slate-200 p-6 sm:p-10 rounded-3xl shadow-3xs space-y-3">
        <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-200">
          <ShieldCheck className="w-4 h-4 text-emerald-500" /> Production Security Layer
        </div>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
          Firebase Authentication & Firestore Security Rules
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-3xl">
          Below are the actual production security configurations designed for this system. They guarantee that participant registration data is locked to the owner's session and that only verified academic identities can modify active records.
        </p>
      </div>

      {/* Rules double panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Auth Rules Card */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-3xs flex flex-col">
          <div className="bg-slate-900 text-white p-5 flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Key className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-[9px] text-blue-400 font-extrabold uppercase tracking-widest block">Authentication configuration</span>
              <h3 className="font-display font-bold text-sm text-white">Firebase Auth Parameters</h3>
            </div>
          </div>

          <div className="p-6 space-y-4 flex-1">
            <p className="text-xs text-slate-500 leading-relaxed">
              Firebase Authentication operates client-side to manage password security, session persistence across restarts, and student access keys.
            </p>

            <div className="bg-slate-950 p-4 rounded-2xl font-mono text-xs text-blue-400 overflow-x-auto border border-slate-800">
              <pre>{FIREBASE_AUTH_RULES.trim()}</pre>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <span className="font-bold text-slate-800 block">Enforced Validations:</span>
              <ul className="list-disc pl-4 space-y-1.5 leading-relaxed">
                <li>Passwords must adhere to a minimum length of 8 characters.</li>
                <li>Session credentials are saved securely in browser storage.</li>
                <li>Inputs are validated on-the-fly to block injection.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Firestore Rules Card */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-3xs flex flex-col">
          <div className="bg-slate-900 text-white p-5 flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Database className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-[9px] text-blue-400 font-extrabold uppercase tracking-widest block">Access ruleset file</span>
              <h3 className="font-display font-bold text-sm text-white">firestore.rules</h3>
            </div>
          </div>

          <div className="p-6 space-y-4 flex-1">
            <p className="text-xs text-slate-500 leading-relaxed">
              Granular Firestore Security Rules define permissions for document paths, blocking unauthorized read/write access.
            </p>

            <div className="bg-slate-950 p-4 rounded-2xl font-mono text-xs text-emerald-400 overflow-x-auto border border-slate-800 max-h-72 overflow-y-auto">
              <pre>{FIRESTORE_SECURITY_RULES.trim()}</pre>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <span className="font-bold text-slate-800 block">Security Policies Explained:</span>
              <ul className="list-disc pl-4 space-y-1.5 leading-relaxed">
                <li><strong>Public Reads:</strong> Anyone can read/list upcoming active events.</li>
                <li><strong>Participant Isolation:</strong> A logged-in participant can write a registration record ONLY if the registration email matches their active logged-in email.</li>
                <li><strong>Strict Write Block:</strong> Administrators-only write permissions prevent rogue event modifications.</li>
              </ul>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
