\'use client';

import { useState } from 'react';
import { GraduationCap, ArrowRight, UserPlus } from 'lucide-react';
// import { useRouter } from 'next/navigation'; // We will use this when we wire up Supabase

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [exam, setExam] = useState('UPSC');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Logging in with:', { email, password });
    // Supabase auth logic will go here
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Registering with:', { name, email, password, exam });
    // Supabase registration logic will go here
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-bg animate-fade-in-up">
      <div className="w-full max-w-[420px] bg-surface border border-border-light rounded-[20px] shadow-xl overflow-hidden">
        
        {/* Header Section */}
        <div className="relative bg-gradient-to-br from-brand-accent to-[#175e3e] pt-11 pb-9 px-8 text-center text-white overflow-hidden">
          {/* Decorative background circle */}
          <div className="absolute -top-[50%] -right-[30%] w-[250px] h-[250px] bg-white/10 rounded-full pointer-events-none blur-2xl" />
          
          <div className="flex justify-center mb-3">
            <GraduationCap size={42} className="drop-shadow-md text-[#d1ebd8]" />
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight mb-1 drop-shadow-sm">
            CivilPrep
          </h1>
          <span className="text-[11px] font-bold text-[#d1ebd8] tracking-[1.5px] uppercase block mb-2">
            By Gyankunj Academy
          </span>
          <p className="font-hindi text-sm opacity-90 mt-2">
            ????? ???????????? — ????? ??? ?????????
          </p>
        </div>

        {/* Body Section */}
        <div className="p-8">
          {/* Tabs */}
          <div className="flex bg-bg border border-border-light rounded-xl p-1 mb-7 gap-1">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2.5 rounded-lg font-body text-sm font-semibold transition-all duration-200 ${
                activeTab === 'login'
                  ? 'bg-surface text-brand-accent shadow-sm'
                  : 'text-text-muted hover:text-text-main hover:bg-border-light/30'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2.5 rounded-lg font-body text-sm font-semibold transition-all duration-200 ${
                activeTab === 'register'
                  ? 'bg-surface text-brand-accent shadow-sm'
                  : 'text-text-muted hover:text-text-main hover:bg-border-light/30'
              }`}
            >
              Register
            </button>
          </div>

          {/* Login Form */}
          {activeTab === 'login' && (
            <form onSubmit={handleLogin} className="space-y-5 animate-fade-in-up">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-2 tracking-wide uppercase">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border-[1.5px] border-border-light rounded-xl font-body text-sm text-text-main bg-surface focus:border-brand-accent focus:ring-4 focus:ring-brand-light outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-2 tracking-wide uppercase">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border-[1.5px] border-border-light rounded-xl font-body text-sm text-text-main bg-surface focus:border-brand-accent focus:ring-4 focus:ring-brand-light outline-none transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 mt-2 rounded-xl font-body font-semibold text-white bg-brand-accent hover:bg-brand-hover hover:-translate-y-[1px] hover:shadow-lg transition-all"
              >
                Sign In <ArrowRight size={18} />
              </button>
            </form>
          )}

          {/* Register Form */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4 animate-fade-in-up">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1.5 tracking-wide uppercase">Full Name / ???? ???</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Arjun Sharma"
                  className="w-full px-4 py-2.5 border-[1.5px] border-border-light rounded-xl font-body text-sm text-text-main bg-surface focus:border-brand-accent focus:ring-4 focus:ring-brand-light outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1.5 tracking-wide uppercase">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 border-[1.5px] border-border-light rounded-xl font-body text-sm text-text-main bg-surface focus:border-brand-accent focus:ring-4 focus:ring-brand-light outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1.5 tracking-wide uppercase">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  minLength={6}
                  className="w-full px-4 py-2.5 border-[1.5px] border-border-light rounded-xl font-body text-sm text-text-main bg-surface focus:border-brand-accent focus:ring-4 focus:ring-brand-light outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1.5 tracking-wide uppercase">Target Exam</label>
                <select
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  className="w-full px-4 py-2.5 border-[1.5px] border-border-light rounded-xl font-body text-sm text-text-main bg-surface focus:border-brand-accent focus:ring-4 focus:ring-brand-light outline-none transition-all appearance-none cursor-pointer"
                >
                  <option value="UPSC">UPSC Civil Services</option>
                  <option value="MPPSC">MPPSC</option>
                  <option value="SSC">SSC CGL / CHSL</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 mt-2 rounded-xl font-body font-semibold text-white bg-brand-accent hover:bg-brand-hover hover:-translate-y-[1px] hover:shadow-lg transition-all"
              >
                Create Account <UserPlus size={18} />
              </button>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border-light p-5 text-center text-xs text-text-muted bg-bg">
          By continuing you agree to our Terms & Privacy Policy
        </div>
      </div>
    </div>
  );
}