
import React, { useState, useEffect } from 'react';
import { Package, UserSession } from '../types';
import { PACKAGES } from '../constants';
import { Wifi, Shield, Zap, Globe, Smartphone, CreditCard, X, Play, Timer, CheckCircle, Gift, ArrowRight } from 'lucide-react';

interface CaptivePortalProps {
  onLogin: () => void;
  onRewardAccess: (user: UserSession) => void;
}

const CaptivePortal: React.FC<CaptivePortalProps> = ({ onLogin, onRewardAccess }) => {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [phone, setPhone] = useState('');
  
  const [isWatchingAd, setIsWatchingAd] = useState(false);
  const [adProgress, setAdProgress] = useState(0);
  const [adFinished, setAdFinished] = useState(false);
  const [countdown, setCountdown] = useState(15);

  const handlePay = () => {
    if (!phone) return alert('Please enter phone number');
    alert(`M-Pesa STK Push sent to ${phone} for ${selectedPackage?.price} KSH. Reference: MOJA-${Math.floor(Math.random() * 10000)}`);
    setShowPayment(false);
  };

  const startAdFlow = () => {
    setIsWatchingAd(true);
    setAdProgress(0);
    setAdFinished(false);
    setCountdown(15);
  };

  useEffect(() => {
    let timer: number;
    if (isWatchingAd && countdown > 0) {
      timer = window.setInterval(() => {
        setCountdown((prev) => prev - 1);
        setAdProgress((prev) => Math.min(prev + (100 / 15), 100));
      }, 1000);
    } else if (countdown === 0 && isWatchingAd) {
      setAdFinished(true);
    }
    return () => clearInterval(timer);
  }, [isWatchingAd, countdown]);

  const claimReward = () => {
    const rewardUser: UserSession = {
      id: `reward-${Date.now()}`,
      username: 'Guest_User',
      packageId: 'reward-pkg',
      startTime: Date.now(),
      expiryTime: Date.now() + 900000,
      dataUsed: 0,
      status: 'ACTIVE'
    };
    onRewardAccess(rewardUser);
  };

  return (
    <div className="min-h-screen gradient-bg text-white overflow-x-hidden flex flex-col selection:bg-blue-500/30">
      <nav className="p-6 flex justify-between items-center glass-panel sticky top-0 z-50 border-b border-white/10 shadow-xl shadow-black/20">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <Wifi className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter">Moja<span className="text-blue-400">Connect</span></span>
        </div>
        <button 
          onClick={onLogin}
          className="bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-2xl transition-all text-sm font-semibold border border-white/10 hover:border-white/20 active:scale-95"
        >
          Account Login
        </button>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 md:p-12 lg:p-20">
        <div className="text-center mb-20 animate-in fade-in slide-in-from-top-10 duration-1000">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
            <Zap size={14} className="animate-pulse" /> Now with 5G Speeds
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40">
            Internet for <br/> Everyone.
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Experience ultra-fast internet starting from as low as <span className="text-white font-bold underline decoration-blue-500 decoration-2">KES 10</span>. Powered by MikroTik Core and M-Pesa.
          </p>
        </div>

        <div className="mb-20 glass-panel p-1 rounded-[2rem] border border-white/10 shadow-2xl animate-in fade-in zoom-in duration-700">
          <div className="bg-white/5 p-8 rounded-[1.8rem] flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
            <div className="flex items-center gap-6 relative z-10 text-center md:text-left">
              <div className="p-4 bg-emerald-500/20 rounded-2xl border border-emerald-500/30">
                <Gift className="text-emerald-400" size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Promo: Home Fiber Trial</h4>
                <p className="text-slate-400 text-sm">Upgrade today and get 50% off your first month!</p>
              </div>
            </div>
            <button className="bg-white text-black px-8 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all shadow-lg active:scale-95 relative z-10 shrink-0">
              Check Eligibility
            </button>
          </div>
        </div>

        <div className="mb-12 flex items-center justify-between">
            <h2 className="text-3xl font-bold tracking-tight">Select a Plan</h2>
            <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <div className="w-2 h-2 rounded-full bg-blue-500/30"></div>
                <div className="w-2 h-2 rounded-full bg-blue-500/30"></div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {PACKAGES.filter(p => p.type === 'HOTSPOT').map((pkg, idx) => (
            <div 
              key={pkg.id}
              onClick={() => setSelectedPackage(pkg)}
              style={{ animationDelay: `${idx * 150}ms` }}
              className={`group p-8 rounded-[2.5rem] border-2 cursor-pointer transition-all duration-500 transform hover:-translate-y-3 relative overflow-hidden animate-in fade-in slide-in-from-bottom-10 ${
                selectedPackage?.id === pkg.id 
                ? 'bg-blue-600 border-blue-400 shadow-2xl' 
                : 'bg-white/5 border-white/5 hover:bg-white/10 shadow-xl'
              }`}
            >
              {selectedPackage?.id === pkg.id && (
                  <div className="absolute top-0 right-0 p-4 text-white/40">
                      <CheckCircle size={48} />
                  </div>
              )}
              <div className="mb-6">
                <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                    selectedPackage?.id === pkg.id ? 'bg-white/20 text-white' : 'bg-blue-500/20 text-blue-400'
                }`}>
                  {pkg.duration} Access
                </span>
              </div>
              <h3 className="text-3xl font-black mb-1">{pkg.name}</h3>
              <p className={`text-sm mb-8 flex items-center gap-2 ${
                  selectedPackage?.id === pkg.id ? 'text-blue-100' : 'text-slate-400'
              }`}>
                <Zap size={14} /> Up to {pkg.speed} Unlimited
              </p>
              
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-xs font-bold uppercase tracking-widest opacity-60">KES</span>
                <span className="text-5xl font-black">{pkg.price}</span>
              </div>

              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedPackage(pkg); setShowPayment(true); }}
                className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 text-lg active:scale-95 shadow-lg ${
                    selectedPackage?.id === pkg.id 
                    ? 'bg-white text-blue-600 hover:bg-slate-100' 
                    : 'bg-blue-600 text-white hover:bg-blue-500'
                }`}
              >
                Purchase Plan <ArrowRight size={20} />
              </button>
            </div>
          ))}
        </div>

        <div className="group relative bg-gradient-to-br from-emerald-600 to-emerald-800 p-12 rounded-[3.5rem] border border-white/10 shadow-3xl overflow-hidden transition-all duration-700">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px] -mr-64 -mt-64 transition-transform group-hover:scale-110"></div>
          
          <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
            <div className="space-y-8">
              <div className="inline-block bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
                 <span className="text-xs font-bold uppercase tracking-widest text-emerald-100 flex items-center gap-2">
                     <Gift size={14} /> Rewards Program
                 </span>
              </div>
              <h2 className="text-5xl font-black leading-tight text-white">No Credit? <br/> No Problem.</h2>
              <p className="text-emerald-50 text-xl leading-relaxed opacity-80 font-medium">
                Watch a high-quality 15-second sponsor advertisement and earn a free high-speed session instantly.
              </p>
              <button 
                onClick={startAdFlow}
                className="group flex items-center gap-4 bg-white text-emerald-700 px-10 py-5 rounded-3xl font-black text-lg shadow-2xl hover:bg-slate-100 transition-all active:scale-95"
              >
                Earn 15 Mins Free <Play size={20} className="fill-emerald-700 group-hover:scale-110 transition-transform" />
              </button>
            </div>
            <div className="hidden md:grid grid-cols-2 gap-6 scale-105">
              {[
                { icon: Shield, label: 'Verified Sponsors' },
                { icon: Smartphone, label: 'Instant Connect' },
                { icon: CreditCard, label: 'Zero Cost' },
                { icon: Zap, label: 'Full Speed' }
              ].map((item, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] flex flex-col items-center justify-center text-center border border-white/10 hover:bg-white/20 transition-colors">
                  <item.icon className="text-white mb-4" size={32} />
                  <h4 className="font-bold text-white text-sm uppercase tracking-wide">{item.label}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {showPayment && selectedPackage && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-[12px] z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-white/10 w-full max-w-md rounded-[3rem] p-10 shadow-2xl animate-in zoom-in duration-500">
            <div className="flex justify-between items-start mb-10">
                <div>
                    <h2 className="text-3xl font-black mb-2">Secure Checkout</h2>
                    <p className="text-slate-400 font-medium">Complete payment via M-Pesa</p>
                </div>
                <button 
                  onClick={() => setShowPayment(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest ml-1">M-Pesa Number</label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                        <Smartphone size={20} />
                    </div>
                    <input 
                      type="text" 
                      placeholder="07XX XXX XXX" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-blue-500 transition-all font-bold text-lg text-white"
                    />
                </div>
              </div>

              <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5">
                <div className="flex justify-between mb-3 text-sm font-medium text-slate-400">
                  <span>Selected Package</span>
                  <span className="text-white">{selectedPackage.name}</span>
                </div>
                <div className="flex justify-between font-black text-2xl text-blue-400 pt-4 border-t border-white/10">
                  <span>Total Due</span>
                  <span>KES {selectedPackage.price}</span>
                </div>
              </div>

              <button 
                onClick={handlePay}
                className="w-full bg-emerald-600 hover:bg-emerald-500 py-5 rounded-[1.8rem] font-black text-xl shadow-2xl transition-all active:scale-95"
              >
                Pay via M-Pesa
              </button>
            </div>
          </div>
        </div>
      )}

      {isWatchingAd && (
        <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-3xl z-[200] flex items-center justify-center p-4">
          <div className="w-full max-w-5xl glass-panel rounded-[3.5rem] overflow-hidden flex flex-col aspect-video shadow-2xl border border-white/10 animate-in zoom-in duration-500">
            <div className="p-6 flex justify-between items-center bg-black/40 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="bg-blue-600 p-1.5 rounded-lg">
                  <Play size={16} fill="white" className="text-white" />
                </div>
                <span className="text-sm font-black uppercase tracking-widest text-slate-300">Sponsored Story</span>
              </div>
              {!adFinished && (
                <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-2xl border border-white/10">
                  <Timer size={18} className="text-blue-400" />
                  <span className="text-lg font-black tabular-nums tracking-tighter text-white">0:{countdown.toString().padStart(2, '0')}</span>
                </div>
              )}
              {adFinished && (
                <button 
                  onClick={() => setIsWatchingAd(false)}
                  className="hover:bg-white/10 p-2 rounded-full transition-all"
                >
                  <X size={28} />
                </button>
              )}
            </div>

            <div className="flex-1 bg-black relative flex items-center justify-center group overflow-hidden">
               <div className="text-center z-10 px-12">
                  {adFinished ? (
                    <div className="animate-in zoom-in duration-700 flex flex-col items-center">
                      <div className="bg-emerald-500 text-white p-8 rounded-full mb-8 shadow-2xl animate-bounce-slow">
                        <CheckCircle size={80} strokeWidth={2.5} />
                      </div>
                      <h2 className="text-5xl font-black mb-4 tracking-tight">Access Unlocked!</h2>
                      <p className="text-slate-400 text-xl mb-10 max-w-lg font-medium">
                        You've earned 15 minutes of lightning-fast WiFi. Connect now and enjoy.
                      </p>
                      <button 
                        onClick={claimReward}
                        className="bg-emerald-500 hover:bg-emerald-400 px-16 py-6 rounded-3xl font-black text-2xl shadow-2xl transition-all active:scale-95 text-white"
                      >
                        Claim Free Access
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-10">
                      <div className="relative inline-block">
                          <div className="absolute inset-0 bg-blue-500 blur-[40px] opacity-40 animate-pulse"></div>
                          <div className="relative w-32 h-32 bg-white rounded-[2.5rem] mx-auto flex items-center justify-center shadow-2xl">
                            <Smartphone size={60} className="text-blue-600" />
                          </div>
                      </div>
                      <div>
                        <h3 className="text-5xl font-black italic tracking-tighter mb-4">Safaricom Home Fiber</h3>
                        <p className="text-2xl text-slate-400 max-w-lg mx-auto leading-relaxed font-medium">
                          The most reliable network in Kenya. Bringing families together.
                        </p>
                      </div>
                    </div>
                  )}
               </div>

               {!adFinished && (
                <div className="absolute bottom-0 left-0 right-0 h-3 bg-white/5 overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 transition-all duration-1000 ease-linear"
                    style={{ width: `${adProgress}%` }}
                  />
                </div>
               )}
            </div>
          </div>
        </div>
      )}

      <footer className="p-12 border-t border-white/5 text-center text-slate-500 text-sm mt-20">
        <p className="font-bold opacity-30">&copy; 2024 MojaConnect ISP. Licensed by Communication Authority of Kenya.</p>
      </footer>
      
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(-5%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
          50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default CaptivePortal;
