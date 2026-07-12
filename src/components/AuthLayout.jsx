import React from "react";
import { FaExclamationCircle } from "react-icons/fa";

export default function AuthLayout({ children, title, subtitle, altLinkText, altLinkAction, altActionLabel, errorMsg }) {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans antialiased text-slate-900">
      {/* Left Column: Visual/Brand Showcase */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative items-center justify-center p-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="relative z-10 max-w-md text-center lg:text-left">
          <div className="flex items-center gap-2 mb-8 justify-center lg:justify-start">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/30">JS</div>
            <span className="text-xl font-bold tracking-tight text-white">John Osariemen Creative Studio</span>
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight leading-none mb-4">We bring your vision to life.</h1>
          <p className="text-lg text-slate-400 mb-8 leading-relaxed">Join our global community of designers and developers.
            showcase your work, and build next-generation user experiences.
          </p>
                    {/* Micro Testimonial / Footnote */}
          <div className="border-t border-slate-800 pt-8 mt-8">
            <p className="text-sm italic text-slate-400">
              "This platform completely transformed how we prototype and hand off designs to our development team."
            </p>
            <p className="text-sm font-semibold text-white mt-2">— Creative Director, John Osariemen</p>
          </div>

        </div>
      </div>

      {/* Right Column: Form Container */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 md:p-20 bg-white">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h2>
            <p className="mt-2 text-sm text-slate-600">
              {subtitle}{' '}
              <button onClick={altLinkAction} className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                {altLinkText}
              </button>
            </p>
          </div>

          {/* Dynamic Error Warning Alert Banner */}
          {errorMsg && (
            <div className="flex items-center gap-3 bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm font-medium">
              <FaExclamationCircle className="flex-shrink-0 text-base" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Social Access Buttons */}
            <div className="grid grid-cols-2 gap-3">
            {/* Google Button */}
            <button 
                type="button" 
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-all active:scale-[0.98]"
            >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google
            </button>

            {/* Facebook Button */}
            <button 
                type="button" 
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-all active:scale-[0.98]"
            >
                <svg className="h-5 w-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
                Facebook
            </button>
            </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
            <span className="relative bg-white px-4 text-xs font-medium uppercase tracking-wider text-slate-400">Or {altActionLabel} with email</span>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
