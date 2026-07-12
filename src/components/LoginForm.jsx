import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import AuthLayout from "./AuthLayout";

export default function LoginForm({ onNavigate, onSuccess, errorMsg, setErrorMsg }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPsw, setShowPsw] = useState(false);
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setErrorMsg("Please fill out all requirements to access your dashboard.");
      return;
    }
    onSuccess(formData.email);
  };

  function togglePassword(){
    setShowPsw((preview)=> !preview)
  }


  return (
    <AuthLayout title="Welcome back" subtitle="Don't have an account?" altLinkText="Sign up" altLinkAction={onNavigate} altActionLabel="sign in" errorMsg={errorMsg}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600 text-sm bg-slate-50/50" />
        </div>
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="block text-sm font-semibold text-slate-700">Password</label>
            <a href="#forgot" className="text-xs font-semibold text-indigo-600">Forgot password?</a>
          </div>
          <div className="relative">
            <input type={showPsw ? "text" : "password"}  name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600 text-sm bg-slate-50/50 pr-10" />
            {/* The eye icon button will only render if there is text typed inside the password field */}
            {formData.password.length > 0 && (
              <button type="button" onClick={togglePassword} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                {showPsw ? <FaEyeSlash /> : <FaEye />}
              </button>
            )}
          </div>
        </div>
        <button type="submit" className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-all active:scale-[0.99]">Sign In</button>
      </form>
    </AuthLayout>
  );
}
