
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Settings, 
  BarChart3, 
  Network, 
  Database, 
  CreditCard, 
  LogOut, 
  Plus, 
  Search,
  Activity,
  Cpu,
  ArrowUpRight,
  TrendingUp,
  Mail,
  Zap,
  CheckCircle2,
  XCircle,
  Smartphone,
  Edit2,
  Trash2,
  Save,
  Clock,
  Gauge,
  MoreVertical,
  UserPlus,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PACKAGES, MIKROTIK_COMMANDS } from '../constants';
import { generateMarketingCampaign, analyzeUsageData } from '../services/gemini';

const data = [
  { name: 'Mon', revenue: 4000, users: 240 },
  { name: 'Tue', revenue: 3000, users: 198 },
  { name: 'Wed', revenue: 2000, users: 980 },
  { name: 'Thu', revenue: 2780, users: 390 },
  { name: 'Fri', revenue: 1890, users: 480 },
  { name: 'Sat', revenue: 2390, users: 380 },
  { name: 'Sun', revenue: 3490, users: 430 }
];

interface UserProfile {
  id: string;
  name: string;
  downloadLimit: string;
  uploadLimit: string;
  dataCap: string;
  sessionTimeout: string;
}

interface RadiusUser {
  id: string;
  username: string;
  profileId: string;
  status: 'ONLINE' | 'OFFLINE' | 'EXPIRED';
  uptime: string;
  ipAddress: string;
  macAddress: string;
}

const INITIAL_PROFILES: UserProfile[] = [
  { id: '1', name: 'Basic_5M', downloadLimit: '5', uploadLimit: '2', dataCap: 'Unlimited', sessionTimeout: '1h' },
  { id: '2', name: 'Premium_10M', downloadLimit: '10', uploadLimit: '5', dataCap: '50', sessionTimeout: '24h' },
  { id: '3', name: 'Home_Fiber_20M', downloadLimit: '20', uploadLimit: '10', dataCap: '500', sessionTimeout: '30d' }
];

const INITIAL_USERS: RadiusUser[] = [
  { id: 'u1', username: 'john_doe', profileId: '1', status: 'ONLINE', uptime: '00:42:15', ipAddress: '10.5.50.22', macAddress: 'AA:BB:CC:11:22:33' },
  { id: 'u2', username: 'sara_connor', profileId: '2', status: 'ONLINE', uptime: '04:12:00', ipAddress: '10.5.50.45', macAddress: 'DD:EE:FF:44:55:66' },
  { id: 'u3', username: 'kevin_mwangi', profileId: '3', status: 'ONLINE', uptime: '12d 02h', ipAddress: '10.5.50.12', macAddress: '11:22:33:AA:BB:CC' },
  { id: 'u4', username: 'guest_ad_42', profileId: '1', status: 'EXPIRED', uptime: '01:00:00', ipAddress: '10.5.50.99', macAddress: '88:99:00:11:22:33' }
];

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'USERS' | 'MIKROTIK' | 'MARKETING' | 'PACKAGES'>('OVERVIEW');
  const [profiles, setProfiles] = useState<UserProfile[]>(INITIAL_PROFILES);
  const [users] = useState<RadiusUser[]>(INITIAL_USERS);
  
  // Profile Management States
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [currentEditId, setCurrentEditId] = useState<string | null>(null);
  const [profileForm, setProfileForm] = useState<Partial<UserProfile>>({
    name: '',
    downloadLimit: '5',
    uploadLimit: '2',
    dataCap: 'Unlimited',
    sessionTimeout: '1h'
  });

  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAiAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeUsageData(data);
      setAiAnalysis(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetForm = () => {
    setProfileForm({
      name: '',
      downloadLimit: '5',
      uploadLimit: '2',
      dataCap: 'Unlimited',
      sessionTimeout: '1h'
    });
    setIsEditingProfile(false);
    setCurrentEditId(null);
  };

  const handleSaveProfile = () => {
    if (!profileForm.name) return alert('Profile name is required');
    
    if (currentEditId) {
      // Update
      setProfiles(prev => prev.map(p => p.id === currentEditId ? { ...p, ...profileForm } as UserProfile : p));
      console.log("MikroTik Profile Updated:", profileForm.name);
    } else {
      // Create
      const profile: UserProfile = {
        id: Date.now().toString(),
        name: profileForm.name as string,
        downloadLimit: profileForm.downloadLimit as string,
        uploadLimit: profileForm.uploadLimit as string,
        dataCap: profileForm.dataCap as string,
        sessionTimeout: profileForm.sessionTimeout as string,
      };
      setProfiles([...profiles, profile]);
      console.log("MikroTik Command Generated:", MIKROTIK_COMMANDS.ADD_USER_PROFILE(profile.name, `${profile.uploadLimit}M/${profile.downloadLimit}M`, profile.sessionTimeout));
    }
    resetForm();
  };

  const startEdit = (profile: UserProfile) => {
    setProfileForm(profile);
    setCurrentEditId(profile.id);
    setIsEditingProfile(true);
  };

  const deleteProfile = (id: string) => {
    if (confirm('Are you sure you want to delete this profile?')) {
      setProfiles(profiles.filter(p => p.id !== id));
    }
  };

  const SidebarItem = ({ id, label, icon: Icon }: any) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        activeTab === id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-white">
      <aside className="w-64 border-r border-slate-200 p-6 flex flex-col h-full bg-slate-50">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Network className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold">Admin<span className="text-blue-600">Moja</span></span>
        </div>
        <nav className="flex-1 space-y-1">
          <SidebarItem id="OVERVIEW" label="Overview" icon={BarChart3} />
          <SidebarItem id="USERS" label="Users & Radius" icon={Users} />
          <SidebarItem id="MIKROTIK" label="MikroTik Link" icon={Cpu} />
          <SidebarItem id="PACKAGES" label="Billing & Packs" icon={CreditCard} />
          <SidebarItem id="MARKETING" label="Marketing AI" icon={Mail} />
        </nav>
        <div className="pt-6 mt-6 border-t border-slate-200">
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition">
            <LogOut size={20} /><span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8 bg-slate-50/30">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">
              {activeTab === 'OVERVIEW' && 'Network Overview'}
              {activeTab === 'USERS' && 'Radius Management'}
              {activeTab === 'MIKROTIK' && 'MikroTik Controller'}
              {activeTab === 'MARKETING' && 'Marketing Intelligence'}
              {activeTab === 'PACKAGES' && 'Package Management'}
            </h1>
            <p className="text-slate-500 font-medium">Monitoring MojaConnect Nodes</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
              <input type="text" placeholder="Search sessions..." className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition w-64 shadow-sm" />
            </div>
            <button className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-500 transition shadow-lg shadow-blue-600/20">
              <UserPlus size={20} />
            </button>
          </div>
        </header>

        {activeTab === 'OVERVIEW' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Active Sessions', value: '1,284', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12%' },
                { label: 'Revenue (24h)', value: 'KES 42,400', icon: CreditCard, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+8%' },
                { label: 'Node Health', value: '99.8%', icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Stable' },
                { label: 'Total Bandwidth', value: '1.2 Gbps', icon: Zap, color: 'text-purple-600', bg: 'bg-purple-50', trend: 'Peak' }
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200 hover:shadow-xl hover:shadow-slate-200/50 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}><stat.icon size={24} /></div>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg flex items-center gap-1">{stat.trend} <TrendingUp size={12} /></span>
                  </div>
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                  <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
                </div>
              ))}
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs><linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/><stop offset="95%" stopColor="#2563eb" stopOpacity={0}/></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                    <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'USERS' && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-600 p-8 rounded-[2.5rem] text-white flex flex-col justify-between">
                <ShieldCheck size={40} className="mb-4 opacity-50" />
                <div>
                  <h4 className="text-lg font-bold mb-1">Enforcement Active</h4>
                  <p className="text-blue-100 text-sm">Radius profiles are actively disconnecting users exceeding session timeouts.</p>
                </div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-amber-100 text-amber-600 p-2 rounded-xl"><AlertCircle size={20} /></div>
                  <h4 className="font-bold">Near Expiry</h4>
                </div>
                <p className="text-3xl font-black text-slate-900">12 Users</p>
                <p className="text-slate-500 text-sm mt-1">Sessions ending in &lt; 5 mins</p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-red-100 text-red-600 p-2 rounded-xl"><XCircle size={20} /></div>
                  <h4 className="font-bold">Expired Today</h4>
                </div>
                <p className="text-3xl font-black text-slate-900">142 Users</p>
                <p className="text-slate-500 text-sm mt-1">Successfully terminated by Radius</p>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold">Live Radius Sessions</h3>
                <div className="flex gap-2">
                  <button className="text-sm font-bold text-blue-600 px-4 py-2 hover:bg-blue-50 rounded-xl transition">Export CSV</button>
                  <button className="text-sm font-bold bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-slate-800 transition">Disconnect All</button>
                </div>
              </div>
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs font-black uppercase tracking-widest border-b border-slate-100">
                    <th className="px-8 py-5">Client / User</th>
                    <th className="px-8 py-5">Assigned Profile</th>
                    <th className="px-8 py-5">Session Limit</th>
                    <th className="px-8 py-5">Current Uptime</th>
                    <th className="px-8 py-5">Network IP</th>
                    <th className="px-8 py-5">Status</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((user) => {
                    const profile = profiles.find(p => p.id === user.profileId);
                    return (
                      <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-3">
                            <div className="bg-slate-200 w-10 h-10 rounded-full flex items-center justify-center font-bold text-slate-500">
                              {user.username.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900">{user.username}</p>
                              <p className="text-xs text-slate-400 font-mono">{user.macAddress}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-lg border border-blue-100 uppercase">
                            {profile?.name || 'Default'}
                          </span>
                        </td>
                        <td className="px-8 py-5 font-medium text-slate-600">
                          {profile?.sessionTimeout || '∞'}
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2 text-slate-900 font-mono text-sm font-bold">
                            <Clock size={14} className="text-slate-400" />
                            {user.uptime}
                          </div>
                        </td>
                        <td className="px-8 py-5 text-slate-500 font-mono text-xs">{user.ipAddress}</td>
                        <td className="px-8 py-5">
                          <span className={`flex items-center gap-1.5 text-xs font-bold px-2 py-1 rounded-md w-fit ${
                            user.status === 'ONLINE' ? 'bg-emerald-50 text-emerald-600' : 
                            user.status === 'EXPIRED' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-400'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'ONLINE' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                            {user.status}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors" title="Extend Session"><Clock size={18} /></button>
                            <button className="p-2 hover:bg-amber-50 text-amber-600 rounded-lg transition-colors" title="Change Profile"><Settings size={18} /></button>
                            <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors" title="Disconnect"><XCircle size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'MIKROTIK' && (
          <div className="space-y-10 animate-in slide-in-from-right-4 duration-500">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Router Core Connectivity</h3>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold flex items-center gap-1">
                  <Activity size={12} /> Linked
                </span>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-500 mb-1">Router IP</label>
                      <input type="text" defaultValue="192.168.88.1" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 transition" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-500 mb-1">API Port</label>
                      <input type="text" defaultValue="8729" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 transition" />
                    </div>
                  </div>
                  <button className="bg-slate-900 text-white w-full py-3 rounded-xl font-bold hover:bg-slate-800 transition">Sync Configuration</button>
                </div>
                <div className="bg-slate-900 rounded-2xl p-6 text-emerald-400 font-mono text-xs h-32 overflow-y-auto">
                    <p className="opacity-50">[2024-05-12 11:15:01] - Connection OK</p>
                    <p>[2024-05-12 11:15:10] - Updated 3 user profiles</p>
                    <p>[2024-05-12 11:16:22] - Radius heartbeat received</p>
                </div>
              </div>
            </div>

            <section>
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Radius Groups & Profiles</h3>
                  <p className="text-slate-500">Profiles define speed limits, data caps and termination logic</p>
                </div>
                {!isEditingProfile && (
                  <button 
                    onClick={() => setIsEditingProfile(true)}
                    className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-500 transition shadow-lg shadow-blue-600/20"
                  >
                    <Plus size={20} /> New Profile
                  </button>
                )}
              </div>

              {isEditingProfile && (
                <div className="bg-slate-100 p-8 rounded-[2rem] border-2 border-dashed border-slate-300 mb-10 animate-in zoom-in duration-300 shadow-inner">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="bg-blue-600 p-2 rounded-xl text-white">
                      {currentEditId ? <Edit2 size={20} /> : <Plus size={20} />}
                    </div>
                    <h3 className="text-xl font-bold">{currentEditId ? 'Edit Profile' : 'Create New Radius Profile'}</h3>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">Profile Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Basic_Hotspot" 
                        value={profileForm.name} 
                        onChange={e => setProfileForm({...profileForm, name: e.target.value})} 
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 shadow-sm transition" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">Download Limit (Mbps)</label>
                      <div className="relative">
                        <Gauge className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          type="text" 
                          value={profileForm.downloadLimit} 
                          onChange={e => setProfileForm({...profileForm, downloadLimit: e.target.value})} 
                          className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-blue-500 shadow-sm transition" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">Upload Limit (Mbps)</label>
                      <div className="relative">
                        <Gauge className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          type="text" 
                          value={profileForm.uploadLimit} 
                          onChange={e => setProfileForm({...profileForm, uploadLimit: e.target.value})} 
                          className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-blue-500 shadow-sm transition" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">Data Cap (GB)</label>
                      <div className="relative">
                        <Database className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          type="text" 
                          placeholder="e.g. 50 or Unlimited" 
                          value={profileForm.dataCap} 
                          onChange={e => setProfileForm({...profileForm, dataCap: e.target.value})} 
                          className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-blue-500 shadow-sm transition" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">Session Timeout (Limit)</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          type="text" 
                          placeholder="e.g. 1h, 24h, 30d" 
                          value={profileForm.sessionTimeout} 
                          onChange={e => setProfileForm({...profileForm, sessionTimeout: e.target.value})} 
                          className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-blue-500 shadow-sm transition" 
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={handleSaveProfile} 
                      className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-500 transition shadow-lg shadow-blue-600/20"
                    >
                      <Save size={18} /> {currentEditId ? 'Update Profile' : 'Save to Radius'}
                    </button>
                    <button 
                      onClick={resetForm} 
                      className="text-slate-500 hover:text-slate-700 font-bold px-4"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {profiles.map((profile) => (
                  <div key={profile.id} className="bg-white p-6 rounded-[2rem] border border-slate-200 hover:shadow-xl hover:shadow-slate-200/40 transition-all group relative overflow-hidden">
                    <div className="flex justify-between items-start mb-6">
                      <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors"><Settings size={20} /></div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => startEdit(profile)}
                          className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => deleteProfile(profile.id)} 
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-4">{profile.name}</h4>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Rate Limit</span>
                        <span className="font-bold text-slate-900">{profile.uploadLimit}M / {profile.downloadLimit}M</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Data Cap</span>
                        <span className={`font-bold ${profile.dataCap === 'Unlimited' ? 'text-emerald-600' : 'text-slate-900'}`}>
                          {profile.dataCap}{profile.dataCap !== 'Unlimited' && ' GB'}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500 font-bold text-blue-600">Session Limit</span>
                        <span className="font-black text-blue-700">{profile.sessionTimeout}</span>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Enforced</span>
                      <div className="flex items-center gap-1 text-emerald-500">
                        <CheckCircle2 size={14} />
                        <span className="text-xs font-bold">Radius Active</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
