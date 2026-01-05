
import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ShieldCheck, AlertCircle, User, Calendar, Globe, Mail, Phone, Sun, Moon } from 'lucide-react';
import { UserProfile } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface LoginPageProps {
  onNext: (data: Partial<UserProfile>) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

type AuthView = 'LOGIN' | 'SIGNUP' | 'VERIFY';

const LoginPage: React.FC<LoginPageProps> = ({ onNext, isDarkMode, toggleDarkMode }) => {
  const [view, setView] = useState<AuthView>('LOGIN');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    email: '',
    language: 'English'
  });

  const languages = ['English', 'Hindi', 'Tamil', 'Telugu', 'Bengali', 'Marathi', 'Gujarati'];

  const handleNextSteps = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setView('VERIFY');
    }, 1200);
  };

  const handleVerifyOTP = async () => {
    setError(null);
    setLoading(true);
    setTimeout(() => {
      const code = otp.join('');
      if (code === '123456') {
        onNext(formData);
      } else {
        setError("Invalid OTP. For demo purposes, use 123456.");
        setLoading(false);
      }
    }, 1000);
  };

  const updateOtp = (value: string, index: number) => {
    if (value.length > 1) value = value[0];
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const bgColor = isDarkMode ? 'bg-[#070707]' : 'bg-white';
  const textColor = isDarkMode ? 'text-white' : 'text-black';
  const secondaryText = isDarkMode ? 'text-zinc-500' : 'text-slate-400';
  const inputBorder = isDarkMode ? 'border-zinc-800' : 'border-slate-100';
  const subBg = isDarkMode ? 'bg-zinc-900/50' : 'bg-slate-50';

  return (
    <div className={`flex flex-col h-full px-8 pt-16 ${bgColor} overflow-y-auto custom-scrollbar transition-colors duration-500`}>
      <div className="flex justify-end mb-4">
        <button 
          onClick={toggleDarkMode} 
          className={`p-3 rounded-2xl ${isDarkMode ? 'bg-zinc-800 text-white' : 'bg-slate-100 text-slate-800'} active:scale-90 transition-all border ${isDarkMode ? 'border-zinc-700' : 'border-transparent'}`}
        >
          {isDarkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-500" />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {view === 'VERIFY' ? (
          <motion.div
            key="verify"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full pb-12"
          >
            <button onClick={() => setView(formData.name ? 'SIGNUP' : 'LOGIN')} className={`mb-8 flex items-center gap-2 ${secondaryText} font-bold uppercase text-[10px] tracking-widest`}>
              <ChevronLeft size={16} /> Back
            </button>
            <h2 className={`text-4xl font-black tracking-tighter ${textColor}`}>Verify OTP</h2>
            <p className={`${secondaryText} mt-2 font-medium`}>Check your phone for the code.</p>

            {error && (
              <div className="mt-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-2 text-rose-500 text-xs font-bold">
                <AlertCircle size={14} /> {error}
              </div>
            )}

            <div className="flex justify-between mt-12 gap-2">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  type="number"
                  value={digit}
                  onChange={(e) => updateOtp(e.target.value, i)}
                  className={`w-full h-14 ${subBg} border-2 ${inputBorder} rounded-xl text-center text-xl font-black text-emerald-500 focus:border-emerald-500 focus:bg-transparent outline-none transition-all`}
                />
              ))}
            </div>

            <button
              onClick={handleVerifyOTP}
              disabled={loading || otp.some(d => !d)}
              className={`w-full mt-12 ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'} font-bold py-5 rounded-3xl flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50 shadow-xl shadow-emerald-500/10`}
            >
              {loading ? "Confirming..." : "Verify & Continue"} <ShieldCheck size={20} className="text-emerald-500" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="auth"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full pb-12"
          >
            <div className="mb-10">
              <h2 className={`text-4xl font-black tracking-tighter ${textColor}`}>
                {view === 'LOGIN' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className={`${secondaryText} mt-2 font-medium`}>
                {view === 'LOGIN' 
                  ? 'Access your transit routes instantly.' 
                  : 'Join Atlas for real-time Indian transit data.'}
              </p>
            </div>

            {error && (
              <div className="mb-6 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-2 text-rose-500 text-xs font-bold leading-tight">
                <AlertCircle size={14} className="flex-shrink-0" /> {error}
              </div>
            )}

            <form onSubmit={handleNextSteps} className="space-y-5">
              <div className="space-y-4">
                {view === 'SIGNUP' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-4"
                  >
                    <div className={`relative border-b-2 ${inputBorder} focus-within:border-emerald-500 transition-colors py-2`}>
                      <div className="flex items-center gap-2 mb-1">
                        <User size={12} className="text-emerald-500" />
                        <span className={`text-[10px] font-black ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'} uppercase tracking-widest block`}>Full Name</span>
                      </div>
                      <input
                        type="text"
                        required={view === 'SIGNUP'}
                        className={`w-full bg-transparent py-1 font-bold text-lg outline-none placeholder:text-zinc-700 ${textColor}`}
                        placeholder="e.g. Rahul Sharma"
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className={`relative border-b-2 ${inputBorder} focus-within:border-emerald-500 transition-colors py-2`}>
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar size={12} className="text-emerald-500" />
                        <span className={`text-[10px] font-black ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'} uppercase tracking-widest block`}>Age</span>
                      </div>
                      <input
                        type="number"
                        required={view === 'SIGNUP'}
                        className={`w-full bg-transparent py-1 font-bold text-lg outline-none placeholder:text-zinc-700 ${textColor}`}
                        placeholder="24"
                        onChange={e => setFormData({ ...formData, age: e.target.value })}
                      />
                    </div>
                  </motion.div>
                )}

                <div className={`relative border-b-2 ${inputBorder} focus-within:border-emerald-500 transition-colors py-2`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Phone size={12} className="text-emerald-500" />
                    <span className={`text-[10px] font-black ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'} uppercase tracking-widest block`}>Phone Number</span>
                  </div>
                  <input
                    type="tel"
                    required
                    className={`w-full bg-transparent py-1 font-bold text-lg outline-none placeholder:text-zinc-700 ${textColor}`}
                    placeholder="+91 000 000 0000"
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className={`relative border-b-2 ${inputBorder} focus-within:border-emerald-500 transition-colors py-2`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Mail size={12} className="text-emerald-500" />
                    <span className={`text-[10px] font-black ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'} uppercase tracking-widest block`}>Email ID</span>
                  </div>
                  <input
                    type="email"
                    required
                    className={`w-full bg-transparent py-1 font-bold text-lg outline-none placeholder:text-zinc-700 ${textColor}`}
                    placeholder="hello@atlas.com"
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full mt-6 ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'} font-bold py-5 rounded-3xl flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50 shadow-xl shadow-emerald-500/10`}
              >
                {loading ? "Processing..." : (view === 'LOGIN' ? 'Log In' : 'Sign Up')} <ArrowRight size={20} className="text-emerald-500" />
              </button>
            </form>

            <div className="mt-8 text-center">
              <button 
                onClick={() => setView(view === 'LOGIN' ? 'SIGNUP' : 'LOGIN')}
                className="text-sm font-bold text-emerald-500 hover:text-emerald-600 transition-colors underline underline-offset-8 decoration-2"
              >
                {view === 'LOGIN' ? "New here? Create Account" : "Already have an account? Log In"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LoginPage;
