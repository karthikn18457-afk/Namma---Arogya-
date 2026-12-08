/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { QuickServicesGrid } from './components/QuickServicesGrid';
import { HospitalsSection } from './components/HospitalsSection';
import { DoctorDirectorySection } from './components/DoctorDirectorySection';
import { BloodBankSection } from './components/BloodBankSection';
import { ComplaintSection } from './components/ComplaintSection';
import { ComplaintTrackerSection } from './components/ComplaintTrackerSection';
import { RegistrationStatusSection } from './components/RegistrationStatusSection';
import { AnalyticsShowcaseSection } from './components/AnalyticsShowcaseSection';
import { OfficialGovResourcesSection } from './components/OfficialGovResourcesSection';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { SafeImage } from './components/SafeImage';

import { Hospital, Complaint, Language, UserProfile } from './types';
import { INITIAL_COMPLAINTS, GUEST_USER, HOSPITALS_DATA } from './data/mockData';
import { TRANSLATIONS } from './data/translations';
import { 
  FileText, 
  ArrowRight, 
  PhoneCall, 
  MapPin, 
  Phone,
  AlertCircle
} from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [user, setUser] = useState<UserProfile | null>(GUEST_USER);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [activeTrackingId, setActiveTrackingId] = useState<string>('#SC20251024');
  const [preselectedHospital, setPreselectedHospital] = useState<Hospital | null>(null);
  const [globalSearchTerm, setGlobalSearchTerm] = useState<string>('');
  const [quickTrackInput, setQuickTrackInput] = useState<string>('');

  const t = TRANSLATIONS[language];

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'kn' : 'en'));
  };

  const handleComplaintSubmitted = (newComplaint: Complaint) => {
    setComplaints((prev) => [newComplaint, ...prev]);
    setActiveTrackingId(newComplaint.id);
  };

  const handleFileComplaintForHospital = (hospital: Hospital) => {
    setPreselectedHospital(hospital);
    setCurrentTab('complaints');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTrackComplaint = (id?: string) => {
    if (id) {
      setActiveTrackingId(id);
    }
    setCurrentTab('track');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchGlobal = (query: string) => {
    setGlobalSearchTerm(query);
    setCurrentTab('hospitals');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickTrackInput.trim()) {
      setActiveTrackingId(quickTrackInput.trim().toUpperCase());
      setCurrentTab('track');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const featuredHospitals = HOSPITALS_DATA.slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F6F9] text-[#102A43] overflow-x-hidden">
      {/* Header & Mobile Bottom Tab Bar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          setPreselectedHospital(null);
        }}
        language={language}
        onToggleLanguage={handleToggleLanguage}
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenComplaintModal={() => {
          setPreselectedHospital(null);
          setCurrentTab('complaints');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Content */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <div>
            {/* 1. Hero Section */}
            <HeroSection
              language={language}
              onExploreHospitals={() => {
                setCurrentTab('hospitals');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onReportComplaint={() => {
                setPreselectedHospital(null);
                setCurrentTab('complaints');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTrackComplaint={handleTrackComplaint}
              onSearchGlobal={handleSearchGlobal}
            />

            {/* 2. Five Main Services Photo Cards */}
            <QuickServicesGrid
              language={language}
              onSelectService={(serviceId) => {
                setCurrentTab(serviceId);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 3. Featured Hospitals & Quick Grievance Lookup */}
            <section className="py-10 sm:py-12 bg-white border-b border-slate-200">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                    <div>
                      <div className="text-xs font-semibold text-[#087E83] tracking-wide mb-1">
                        {t.highlightsKicker}
                      </div>
                      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102A43]">
                        {t.highlightsTitle}
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        {t.highlightsSubtitle}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setCurrentTab('hospitals');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] bg-[#F2F6F9] hover:bg-[#DCEFE8] text-[#102A43] font-semibold text-xs sm:text-sm rounded-[12px] border border-slate-200 transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
                    >
                      <span>{t.highlightsViewAll}</span>
                      <ArrowRight className="w-4 h-4 text-[#087E83]" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {featuredHospitals.map((hospital) => (
                      <div
                        key={hospital.id}
                        className="rounded-[12px] border border-slate-200 bg-[#F2F6F9] overflow-hidden flex flex-col justify-between hover:border-[#087E83] transition-colors"
                      >
                        <div>
                          <div className="h-44 w-full bg-[#102A43] overflow-hidden">
                            <SafeImage
                              src={hospital.image}
                              alt={hospital.imageAlt}
                              fallbackKind="hospital"
                              fallbackLabel={hospital.name}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="p-5 space-y-3">
                            <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                              <span className="font-semibold text-[#087E83]">
                                {hospital.type} · {hospital.district}
                              </span>
                              <span className="inline-flex items-center gap-1 text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-[8px] text-[11px] font-medium">
                                <AlertCircle className="w-3 h-3 shrink-0" />
                                <span>{t.notVerifiedTag}</span>
                              </span>
                            </div>

                            <h3 className="font-heading text-lg font-bold text-[#102A43]">
                              {language === 'kn' ? hospital.kannadaName : hospital.name}
                            </h3>

                            <p className="text-xs sm:text-sm text-slate-600 flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                              <span>{hospital.address}</span>
                            </p>
                          </div>
                        </div>

                        <div className="px-5 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                          <a
                            href={`tel:${hospital.phone}`}
                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#102A43] hover:text-[#087E83] min-h-[44px] tabular-nums"
                          >
                            <Phone className="w-4 h-4 text-[#087E83]" />
                            <span>{hospital.phone}</span>
                          </a>

                          <button
                            onClick={() => handleFileComplaintForHospital(hospital)}
                            className="px-4 min-h-[44px] bg-[#DCEFE8] hover:bg-[#087E83] text-[#102A43] hover:text-white rounded-[12px] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                          >
                            {t.reportIssueLink}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Grievance Reference Lookup Box */}
                <div className="bg-[#102A43] text-white rounded-[12px] p-6 sm:p-8">
                  <div className="max-w-2xl mx-auto text-center space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DCEFE8]">
                      <FileText className="w-4 h-4 text-[#D4AF37]" />
                      <span>{t.service4Title}</span>
                    </div>

                    <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
                      {t.trackCardTitle}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {t.trackCardDesc}
                    </p>

                    <form onSubmit={handleQuickTrackSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto pt-1">
                      <input
                        type="text"
                        value={quickTrackInput}
                        onChange={(e) => setQuickTrackInput(e.target.value)}
                        placeholder={t.trackPlaceholder}
                        aria-label={t.trackPlaceholder}
                        className="w-full sm:flex-1 min-h-[44px] px-4 rounded-[12px] bg-white text-[#102A43] placeholder-slate-500 text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#087E83] font-mono"
                      />
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-6 min-h-[44px] bg-[#087E83] hover:bg-[#066569] text-white font-semibold text-sm rounded-[12px] transition-colors cursor-pointer shrink-0"
                      >
                        {t.trackBtn}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Karnataka Health Emergency Helplines Strip */}
            <section className="py-10 bg-[#F2F6F9]">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                <div className="text-center max-w-xl mx-auto mb-6">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E83] mb-1">
                    <PhoneCall className="w-4 h-4" />
                    <span>{t.helplinesBadge}</span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#102A43]">
                    {t.helplinesTitle}
                  </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                  <a href="tel:108" className="bg-white p-4 rounded-[12px] border border-slate-200 hover:border-[#087E83] transition-colors flex flex-col justify-center min-h-[104px]">
                    <span className="font-heading text-2xl font-bold text-[#102A43] tabular-nums">108</span>
                    <div className="text-sm font-semibold text-[#087E83] mt-1">{t.helpline108Title}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{t.helpline108Desc}</div>
                  </a>

                  <a href="tel:104" className="bg-white p-4 rounded-[12px] border border-slate-200 hover:border-[#087E83] transition-colors flex flex-col justify-center min-h-[104px]">
                    <span className="font-heading text-2xl font-bold text-[#102A43] tabular-nums">104</span>
                    <div className="text-sm font-semibold text-[#087E83] mt-1">{t.helpline104Title}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{t.helpline104Desc}</div>
                  </a>

                  <a href="tel:102" className="bg-white p-4 rounded-[12px] border border-slate-200 hover:border-[#087E83] transition-colors flex flex-col justify-center min-h-[104px]">
                    <span className="font-heading text-2xl font-bold text-[#102A43] tabular-nums">102</span>
                    <div className="text-sm font-semibold text-[#087E83] mt-1">{t.helpline102Title}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{t.helpline102Desc}</div>
                  </a>

                  <a href="tel:112" className="bg-white p-4 rounded-[12px] border border-slate-200 hover:border-[#087E83] transition-colors flex flex-col justify-center min-h-[104px]">
                    <span className="font-heading text-2xl font-bold text-[#102A43] tabular-nums">112</span>
                    <div className="text-sm font-semibold text-[#087E83] mt-1">{t.helpline112Title}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{t.helpline112Desc}</div>
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* 1. Nearby Government Hospitals Full Tab */}
        {currentTab === 'hospitals' && (
          <div className="py-4">
            <HospitalsSection
              language={language}
              onFileComplaintForHospital={handleFileComplaintForHospital}
              initialSearchQuery={globalSearchTerm}
            />
          </div>
        )}

        {/* 2. Doctor Availability Directory Full Tab */}
        {currentTab === 'doctors' && (
          <div className="py-4">
            <DoctorDirectorySection language={language} />
          </div>
        )}

        {/* 3. Blood Bank Tracker Full Tab */}
        {currentTab === 'blood-banks' && (
          <div className="py-4">
            <BloodBankSection language={language} />
          </div>
        )}

        {/* 4. Raise a Complaint Full Tab */}
        {currentTab === 'complaints' && (
          <div className="py-4">
            <ComplaintSection
              language={language}
              user={user}
              onComplaintSubmitted={handleComplaintSubmitted}
              onTrackComplaintId={handleTrackComplaint}
              preselectedHospital={preselectedHospital}
            />
          </div>
        )}

        {/* 5. Track Complaint by Reference ID Full Tab */}
        {currentTab === 'track' && (
          <div className="py-4">
            <ComplaintTrackerSection
              language={language}
              complaints={complaints}
              activeTrackingId={activeTrackingId}
              onSelectComplaintId={(id) => setActiveTrackingId(id)}
            />
          </div>
        )}

        {/* 6. Registration & Status (Health Schemes) Full Tab */}
        {currentTab === 'applications' && (
          <div className="py-4">
            <RegistrationStatusSection
              language={language}
              user={user}
              onOpenAuth={() => setAuthModalOpen(true)}
            />
          </div>
        )}

        {/* Secondary Tab: Project Info & Healthcare Rights */}
        {currentTab === 'analytics' && (
          <div className="py-4 space-y-6">
            <AnalyticsShowcaseSection
              language={language}
              user={user}
              onOpenReportComplaint={() => {
                setCurrentTab('complaints');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenExploreHospitals={() => {
                setCurrentTab('hospitals');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenTrackComplaint={() => {
                setCurrentTab('track');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <OfficialGovResourcesSection language={language} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        language={language}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenReportComplaint={() => {
          setCurrentTab('complaints');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Session Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        user={user}
        onLogin={(profile) => setUser(profile)}
        onLogout={() => setUser(GUEST_USER)}
        language={language}
      />
    </div>
  );
}
