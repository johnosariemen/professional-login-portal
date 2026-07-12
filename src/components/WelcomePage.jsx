import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function WelcomePage({ email, onLogout }) {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6 font-sans antialiased">
      <div className="max-w-md w-full bg-slate-800 rounded-3xl border border-slate-700 p-8 shadow-2xl text-center space-y-6 relative overflow-hidden">
        <div className="w-16 h-16 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl flex items-center justify-center mx-auto">
          <FaCheckCircle className="text-3xl text-white" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight">Login Successful!</h1>
          <p className="text-slate-400 text-sm">Welcome back to John Osariemen Creative Studio</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 text-sm font-mono text-indigo-300 break-all">
          {email}
        </div>
        <button onClick={onLogout} className="w-full py-2.5 px-4 rounded-xl border border-slate-700 bg-slate-800 text-sm font-semibold transition-all">Log Out</button>
      </div>
    </div>
  );
}
