import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import AuthLayout from "./AuthLayout";

export default function SignUpForm({ onNavigate, onSuccess, errorMsg, setErrorMsg }) {
  const [formData, setFormData] = useState({ fullName: "", email: "", password: "", agreeToTerms: false });
  const [showPsw, setShowPsw] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.password || !formData.agreeToTerms) {
      setErrorMsg("Please fill out all requirements and accept the terms to sign up.");
      return;
    }
    onSuccess(formData.email);
  };

  function togglePassword() {
    setShowPsw((preview) => !preview);
  }

  return (
    <AuthLayout title="Create an account" subtitle="Already have an account?" altLinkText="Sign in" altLinkAction={onNavigate} altActionLabel="register" errorMsg={errorMsg}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
          <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="John Doe" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600 text-sm bg-slate-50/50" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600 text-sm bg-slate-50/50" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
          <div className="relative">
            <input type={showPsw ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600 text-sm bg-slate-50/50 pr-10" />
            
            {/* The eye icon button will only render if there is text typed inside the password field */}
            {formData.password.length > 0 && (
              <button type="button" onClick={togglePassword} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                {showPsw ? <FaEyeSlash /> : <FaEye />}
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center">
          <input id="agreeToTerms" type="checkbox" name="agreeToTerms" checked={formData.agreeToTerms} onChange={handleChange} className="h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500" />
          <label htmlFor="agreeToTerms" className="ml-2 block text-sm text-slate-600">I agree to the Terms and Privacy Policy</label>
        </div>
        <button type="submit" className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-all active:scale-[0.99]">Sign Up</button>
      </form>
    </AuthLayout>
  );
}
