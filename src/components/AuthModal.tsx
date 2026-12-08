import React, { useState } from 'react';
import { 
  X, 
  User, 
  MapPin, 
  ShieldCheck, 
  Info,
  LogOut,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { UserProfile, Language } from '../types';
import { GUEST_USER } from '../data/mockData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onLogin: (profile: UserProfile) => void;
  onLogout: () => void;
  language: Language;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  user,
  onLogin,
  onLogout,
  language
}) => {
  const [customName, setCustomName] = useState('');
  const [district, setDistrict] = useState('Bengaluru Urban');

  if (!isOpen) return null;

  const handleSetCustomProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const profile: UserProfile = {
      name: customName.trim() || 'Citizen Guest',
      phone: 'Not stored (local session)',
      email: 'session@nammaarogya.local',
      district: district,
      savedHospitals: ['hosp-victoria-blr'],
      notificationCount: 0,
      isGuestSession: false
    };
    onLogin(profile);
    onClose();
  };

  const handleContinueAsGuest = () => {
    onLogin(GUEST_USER);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {user && !user.isGuestSession ? (
          /* Active Local Session View */
          <div className="space-y-5">
            <div className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#087E83] text-white flex items-center justify-center mx-auto text-xl font-bold shadow-sm">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <h3 className="text-lg font-bold text-[#102A43] mt-3">{user.name}</h3>
              <p className="text-xs text-slate-500 flex items-center justify-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#087E83]" />
                <span>{user.district} · Temporary Local Session</span>
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong>Local Session Notice:</strong> This prototype runs client-side in your browser. No sensitive personal data, Aadhaar, or phone credentials are stored or sent to remote servers.
              </div>
            </div>

            <div className="space-y-2 bg-[#F2F6F9] p-3.5 rounded-xl border border-slate-200 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200/80">
                <span className="text-slate-500">Session Mode:</span>
                <span className="font-semibold text-slate-800">Local Demonstration</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/80">
                <span className="text-slate-500">Selected District:</span>
                <span className="font-bold text-[#087E83]">{user.district}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">State:</span>
                <span className="text-slate-800">Karnataka, India</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-1/2 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Reset Session</span>
              </button>

              <button
                onClick={onClose}
                className="w-1/2 py-2.5 bg-[#087E83] hover:bg-[#066569] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Session Setup Form */
          <div className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#DCEFE8] text-[#087E83] text-[11px] font-bold uppercase tracking-wider mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Prototype Session</span>
              </div>
              <h3 className="text-lg font-bold text-[#102A43]">
                Citizen Session Settings
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Namma Arogya is a student civic technology demonstration. You can browse freely as a guest or configure your preferred district.
              </p>
            </div>

            {/* Quick Guest Session */}
            <div className="p-3.5 bg-teal-50/70 border border-teal-200 rounded-xl flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-teal-900">Standard Guest Session</div>
                <div className="text-[11px] text-teal-700">Explore Karnataka hospital & doctor directories</div>
              </div>
              <button
                type="button"
                onClick={handleContinueAsGuest}
                className="px-3 py-1.5 bg-[#087E83] text-white text-xs font-bold rounded-lg hover:bg-[#066569] transition-colors cursor-pointer shrink-0"
              >
                Continue as Guest
              </button>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-3 text-slate-400 text-[11px] uppercase tracking-wider font-semibold">Or set display name</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <form onSubmit={handleSetCustomProfile} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Display Name (Optional)
                </label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Karnataka Citizen"
                  className="w-full py-2 px-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-[#087E83]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Preferred Karnataka District
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full py-2 px-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-[#087E83]"
                >
                  <option value="Bengaluru Urban">Bengaluru Urban</option>
                  <option value="Bengaluru Rural">Bengaluru Rural</option>
                  <option value="Mysuru">Mysuru</option>
                  <option value="Dakshina Kannada">Dakshina Kannada</option>
                  <option value="Dharwad">Dharwad</option>
                  <option value="Belagavi">Belagavi</option>
                  <option value="Kalaburagi">Kalaburagi</option>
                  <option value="Shivamogga">Shivamogga</option>
                </select>
              </div>

              <div className="p-2.5 bg-slate-50 rounded-xl text-[11px] text-slate-600 flex items-start gap-2 border border-slate-200">
                <Info className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                <span>Notice: No passwords or OTP verification required. All data is kept strictly in temporary React state.</span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#102A43] hover:bg-[#1A365D] text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Save Session Preferences</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
