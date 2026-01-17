
import React from 'react';
import { UserSession } from '../types';
import { Wifi, LogOut, Clock, Activity, Zap, Shield, TrendingUp } from 'lucide-react';

interface UserDashboardProps {
  user: UserSession;
  onLogout: () => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-blue-600 p-3 rounded-2xl">
              <Wifi className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Hi, {user.username}!</h1>
              <p className="text-slate-500 text-sm">Current Session Active</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="text-slate-400 hover:text-red-500 transition p-2"
          >
            <LogOut size={24} />
          </button>
        </div>

        {/* Status Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm relative overflow-hidden group">
            <Clock className="text-blue-100 absolute -right-4 -bottom-4" size={120} />
            <div className="relative z-10">
              <p className="text-slate-500 text-sm font-medium mb-1">Time Remaining</p>
              <h3 className="text-4xl font-black text-slate-900 mb-4">12h 45m</h3>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full w-[65%]" />
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm relative overflow-hidden">
            <Activity className="text-emerald-100 absolute -right-4 -bottom-4" size={120} />
            <div className="relative z-10">
              <p className="text-slate-500 text-sm font-medium mb-1">Data Used</p>
              <h3 className="text-4xl font-black text-slate-900 mb-4">{user.dataUsed}MB</h3>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[35%]" />
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[2rem] text-white relative overflow-hidden group">
            <Zap className="text-yellow-500/20 absolute -right-4 -bottom-4" size={120} />
            <div className="relative z-10">
              <p className="text-slate-400 text-sm font-medium mb-1">Moja Points</p>
              <h3 className="text-4xl font-black text-white mb-4">420 pts</h3>
              <button className="bg-yellow-500 text-slate-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-yellow-400 transition">
                Redeem
              </button>
            </div>
          </div>
        </div>

        {/* Speed Stats */}
        <div className="bg-white rounded-[2rem] p-10 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-bold">Network Performance</h3>
            <span className="text-emerald-500 text-sm font-bold flex items-center gap-1">
              <TrendingUp size={16} /> Optimized
            </span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase mb-2">Latency</p>
              <p className="text-2xl font-bold">12ms</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase mb-2">Download</p>
              <p className="text-2xl font-bold text-blue-600">18.4Mbps</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase mb-2">Upload</p>
              <p className="text-2xl font-bold text-emerald-500">9.2Mbps</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase mb-2">Safety</p>
              <p className="text-2xl font-bold flex items-center justify-center gap-1">
                <Shield size={20} className="text-blue-500" /> Secure
              </p>
            </div>
          </div>
        </div>

        {/* Marketing/Ads */}
        <div className="bg-blue-600 rounded-[2rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-2">Need More Time?</h3>
            <p className="text-blue-100 max-w-sm">
              Watch a quick 30-second video from our partners and get an extra 15 minutes of high-speed browsing!
            </p>
          </div>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition transform duration-300">
            Earn Free Time Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
