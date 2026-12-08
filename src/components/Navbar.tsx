import React, { useState, useRef, useEffect } from 'react';
import { 
  Home,
  Building2, 
  Stethoscope, 
  Droplet, 
  FileText, 
  ChevronDown,
  Globe2,
  ShieldCheck,
  Search,
  BookOpen,
  Info,
  User
} from 'lucide-react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  language: Language;
  onToggleLanguage: () => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onOpenComplaintModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  language,
  onToggleLanguage,
  user,
  onOpenAuth,
  onOpenComplaintModal
}) => {
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const primaryNavItems = [
    { id: 'hospitals', label: t.navHospitals },
    { id: 'doctors', label: t.navDoctors },
    { id: 'blood-banks', label: t.navBloodBanks },
    { id: 'complaints', label: t.navComplaints },
    { id: 'track', label: t.navTrack }
  ];

  const mobileBottomItems = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'hospitals', label: t.navHospitals, icon: Building2 },
    { id: 'doctors', label: t.navDoctors, icon: Stethoscope },
    { id: 'blood-banks', label: t.navBloodShort, icon: Droplet },
    { id: 'complaints', label: t.navComplaints, icon: FileText }
  ];

  const handleNavClick = (id: string) => {
    onSelectTab(id);
    setMoreOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isMoreActive = currentTab === 'applications' || currentTab === 'analytics';

  return (
    <>
      {/* 1. Slim Emergency Bar (single row, no repeated text) */}
      <div className="bg-[#087E83] text-white text-xs py-1.5 px-4 font-medium tracking-wide">
        <div className="max-w-[1200px] mx-auto flex items-center justify-center sm:justify-between">
          <span className="tabular-nums whitespace-nowrap">{t.emergencyBar}</span>
          <span className="hidden sm:inline text-teal-100 text-[11px] whitespace-nowrap">
            {t.heroBadge}
          </span>
        </div>
      </div>

      {/* 2. Sticky Primary Header (3-zone contract, <= 6 nav items) */}
      <header className="sticky top-0 z-40 bg-[#102A43] text-white border-b border-slate-700/60 shadow-xs">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 shrink-0 cursor-pointer min-h-[44px]"
          >
            <div className="w-8 h-8 rounded-[10px] bg-[#087E83] flex items-center justify-center text-white shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="font-heading text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
              {t.brandName}
            </span>
          </button>

          {/* Zone 2: Max 6 Nav Items (Desktop) */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium">
            {primaryNavItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[44px] flex items-center focus-visible:outline-2 focus-visible:outline-teal-400 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-[#D4AF37] rounded-full" />
                  )}
                </button>
              );
            })}

            {/* 6th Item: More Dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-expanded={moreOpen}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[44px] flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-teal-400 ${
                  isMoreActive
                    ? 'text-white font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{t.navMore}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`} />
                {isMoreActive && (
                  <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-[#D4AF37] rounded-full" />
                )}
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-1 w-64 bg-white text-[#102A43] rounded-[12px] shadow-lg border border-slate-200 py-2 z-50 animate-fade-in">
                  <button
                    onClick={() => handleNavClick('applications')}
                    className={`w-full px-4 py-2.5 text-left text-xs font-medium flex items-center gap-2.5 hover:bg-[#F2F6F9] transition-colors cursor-pointer min-h-[44px] ${
                      currentTab === 'applications' ? 'text-[#087E83] font-semibold bg-[#DCEFE8]/40' : 'text-[#102A43]'
                    }`}
                  >
                    <BookOpen className="w-4 h-4 text-[#087E83] shrink-0" />
                    <span>{t.navSchemes}</span>
                  </button>

                  <button
                    onClick={() => handleNavClick('analytics')}
                    className={`w-full px-4 py-2.5 text-left text-xs font-medium flex items-center gap-2.5 hover:bg-[#F2F6F9] transition-colors cursor-pointer min-h-[44px] ${
                      currentTab === 'analytics' ? 'text-[#087E83] font-semibold bg-[#DCEFE8]/40' : 'text-[#102A43]'
                    }`}
                  >
                    <Info className="w-4 h-4 text-[#087E83] shrink-0" />
                    <span>{t.navProjectInfo}</span>
                  </button>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    onClick={() => {
                      setMoreOpen(false);
                      onOpenAuth();
                    }}
                    className="w-full px-4 py-2.5 text-left text-xs font-medium flex items-center gap-2.5 text-slate-600 hover:bg-[#F2F6F9] transition-colors cursor-pointer min-h-[44px]"
                  >
                    <User className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>{user ? `${user.name}` : t.citizenSession}</span>
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Actions (Language Toggle + Mobile Track/More access) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleNavClick('track')}
              className="md:hidden px-3 min-h-[44px] flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-white rounded-[12px] cursor-pointer"
              aria-label={t.navTrack}
            >
              <Search className="w-4 h-4" />
              <span>{t.navTrack}</span>
            </button>

            <button
              onClick={onToggleLanguage}
              className="flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-semibold rounded-[12px] bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer border border-white/15 whitespace-nowrap shrink-0"
              title="Toggle Kannada / English"
            >
              <Globe2 className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.languageToggle}</span>
            </button>

            <button
              onClick={onOpenComplaintModal}
              className="hidden sm:flex items-center px-4 min-h-[44px] text-xs font-semibold text-white bg-[#087E83] hover:bg-[#066569] rounded-[12px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.heroSecondaryCTA}
            </button>
          </div>
        </div>
      </header>

      {/* 3. Mobile Bottom Tab Bar with 5 Icons */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg"
      >
        <div className="grid grid-cols-5 items-center h-14">
          {mobileBottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative flex flex-col items-center justify-center min-h-[48px] px-1 transition-colors cursor-pointer ${
                  isActive ? 'text-[#087E83] font-semibold' : 'text-slate-500 hover:text-[#102A43]'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 left-3 right-3 h-0.5 bg-[#087E83] rounded-b-full" />
                )}
                <Icon className="w-5 h-5" />
                <span className="text-[10px] leading-tight mt-0.5 truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
