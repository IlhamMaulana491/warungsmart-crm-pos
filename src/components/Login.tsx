import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Store, 
  Lock, 
  User, 
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle
} from 'lucide-react';
import { cn, UserRole } from '../types';

interface LoginProps {
  onLogin: (username: string, role: UserRole) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Demo authentication
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        onLogin(username, 'admin');
      } else if (username === 'kasir' && password === 'kasir') {
        onLogin(username, 'kasir');
      } else {
        setError('Username atau password salah. Coba: admin/admin atau kasir/kasir');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-brand-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-3xl opacity-50" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-brand-600 rounded-2xl text-white shadow-xl shadow-brand-200 mb-4">
            <Store size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">WarungSmart</h1>
          <p className="text-slate-500 mt-2 font-medium">Sistem POS & CRM Toko Kelontong Modern</p>
        </div>

        <div className="card p-8 bg-white shadow-xl shadow-slate-200/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider pl-1">ID Pengguna</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  required
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center pl-1">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Kata Sandi</label>
                <button type="button" className="text-[11px] font-bold text-brand-600 hover:text-brand-700">Lupa Sandi?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-12 outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all text-sm font-mono"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 outline-none"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-rose-50 border border-rose-100 p-3 rounded-xl flex items-center gap-3 text-rose-600"
              >
                <AlertCircle size={18} />
                <p className="text-xs font-semibold">{error}</p>
              </motion.div>
            )}

            <button 
              disabled={isLoading}
              type="submit"
              className={cn(
                "w-full py-3.5 rounded-2xl bg-brand-600 text-white font-bold text-sm shadow-lg shadow-brand-100 flex items-center justify-center gap-2 hover:bg-brand-700 transition-all",
                isLoading && "opacity-70 cursor-not-allowed"
              )}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Masuk ke Panel Kontrol
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400">
              Butuh akun? <button className="font-bold text-brand-600 hover:text-brand-700">Hubungi Administrator</button>
            </p>
          </div>
        </div>
        
        <p className="text-center text-slate-400 text-[10px] uppercase font-bold tracking-[0.2em] mt-8">
          WarungSmart v1.2.0 • Build 2026.04
        </p>
      </motion.div>
    </div>
  );
}
