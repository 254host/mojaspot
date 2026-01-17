
import React, { useState } from 'react';
import { UserSession } from '../types';
import { ChevronLeft, Lock, User, Wifi } from 'lucide-react';

interface LoginProps {
  onAdminSuccess: () => void;
  onUserSuccess: (user: UserSession) => void;
  onBack: () => void;
}

const Login: React.FC<LoginProps> = ({ onAdminSuccess, onUserSuccess, onBack }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock Authentication logic
    setTimeout(() => {
      if (username === 'admin' && password === 'Moja123') {
        onAdminSuccess();
      } else if (username && password) {
        onUserSuccess({
          id: 'mock-1',
          username,
          packageId: '1',
          startTime: Date.now(),
          expiryTime: Date.now() + 3600000,
          dataUsed: 120,
          status: 'ACTIVE'
        });
      } else {
        alert('Invalid credentials');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-6">
      <div className="w-full max-w-md animate-in zoom-in duration-500">
        <button 
          onClick={onBack}
          className="text-white/60 hover:text-white flex items-center gap-1 mb-8 transition"
        >
          <ChevronLeft size={20} /> Back to Portal
        </button>

        <div className="glass-panel p-10 rounded-[2.5rem] border border-white/10 shadow-2xl">
          <div className="text-center mb-10">
            <div className="bg-blue-600 inline-block p-4 rounded-[1.5rem] mb-6 shadow-xl shadow-blue-600/30">
              <Wifi className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-slate-400">Login to your MojaConnect account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type="text" 
                  placeholder="Username / Phone" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white outline-none focus:border-blue-500 focus:bg-white/10 transition"
                  required
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type="password" 
                  placeholder="Password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white outline-none focus:border-blue-500 focus:bg-white/10 transition"
                  required
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                <input type="checkbox" className="rounded border-white/10 bg-white/5" />
                Remember me
              </label>
              <a href="#" className="text-blue-400 hover:underline">Forgot password?</a>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl text-white font-bold text-lg shadow-xl shadow-blue-600/20 transition disabled:opacity-50"
            >
              {isLoading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-slate-500 text-sm">
              New here? <a href="#" className="text-blue-400 font-bold ml-1">Connect now</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
