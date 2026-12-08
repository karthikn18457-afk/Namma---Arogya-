import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  ExternalLink, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  CreditCard,
  UserCheck,
  Building2,
  FileText
} from 'lucide-react';
import { Language, UserProfile } from '../types';
import { SCHEME_GUIDES } from '../data/mockData';
import { TRANSLATIONS } from '../data/translations';

interface RegistrationStatusSectionProps {
  language: Language;
  user: UserProfile | null;
  onOpenAuth: () => void;
}

export const RegistrationStatusSection: React.FC<RegistrationStatusSectionProps> = ({
  language,
  user,
  onOpenAuth
}) => {
  const [selectedScheme, setSelectedScheme] = useState<string>(SCHEME_GUIDES[0].id);
  const t = TRANSLATIONS[language];

  const activeGuide = SCHEME_GUIDES.find((s) => s.id === selectedScheme) || SCHEME_GUIDES[0];

  return (
    <section id="applications-section" className="py-8 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <div className="text-xs font-semibold text-[#087E83] tracking-wide mb-1">
            {t.service5Title}
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102A43]">
            {language === 'kn' ? 'ಯೋಜನೆಗಳ ನೋಂದಣಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶಿ' : 'Government Health Scheme Registration Guides'}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Official enrollment instructions, eligibility requirements, and direct government portal links.
          </p>
        </div>

        {/* Security & Non-Collection Notice */}
        <div className="mb-6 p-4 rounded-[12px] bg-[#DCEFE8]/60 border border-[#087E83]/30 text-xs sm:text-sm text-[#102A43] flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#087E83] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-semibold">Privacy & Security Guarantee:</span> To protect citizen privacy, Namma Arogya does not collect Aadhaar numbers, ration card identifiers, or biometric data on this website. Official registrations and card downloads are processed exclusively on Government of Karnataka Seva Sindhu or National Health Authority portals.
          </p>
        </div>

        {/* 2 Main Official External Portals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {/* Card 1: Seva Sindhu */}
          <div className="bg-[#F2F6F9] rounded-[12px] p-5 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-[12px] bg-[#087E83] text-white flex items-center justify-center mb-3">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#102A43]">
                Ayushman Bharat - Arogya Karnataka (AB-ArK)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                Eligible BPL and APL cardholders can check scheme eligibility and enroll via Aadhaar e-KYC on official state portals.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200">
              <a
                href="https://sevasindhu.karnataka.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 bg-[#087E83] hover:bg-[#066569] text-white text-xs sm:text-sm font-semibold rounded-[12px] flex items-center justify-center gap-2 transition-colors"
              >
                <span>Official Seva Sindhu Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 2: ABHA National Health ID */}
          <div className="bg-[#F2F6F9] rounded-[12px] p-5 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-[12px] bg-[#102A43] text-white flex items-center justify-center mb-3">
                <UserCheck className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#102A43]">
                ABHA Digital Health Account
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                National digital health ID linking your OPD receipts, lab diagnostics, and hospital records across India.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200">
              <a
                href="https://healthid.ndhm.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 bg-[#102A43] hover:bg-[#087E83] text-white text-xs sm:text-sm font-semibold rounded-[12px] flex items-center justify-center gap-2 transition-colors"
              >
                <span>Create ABHA on Official Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Scheme Details Selector Tabs */}
        <div className="bg-[#F2F6F9] rounded-[12px] p-5 border border-slate-200">
          <div className="flex flex-wrap gap-2 pb-4 mb-4 border-b border-slate-200">
            {SCHEME_GUIDES.map((scheme) => {
              const isSelected = selectedScheme === scheme.id;
              return (
                <button
                  key={scheme.id}
                  onClick={() => setSelectedScheme(scheme.id)}
                  className={`px-4 min-h-[44px] rounded-[12px] text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-[#087E83] text-white border-[#087E83]'
                      : 'bg-white text-[#102A43] border-slate-200 hover:bg-[#DCEFE8]'
                  }`}
                >
                  {scheme.schemeName.split('(')[0]}
                </button>
              );
            })}
          </div>

          {/* Active Guide Content */}
          <div className="space-y-4 text-xs text-slate-700">
            <div>
              <h3 className="text-base font-bold text-[#102A43]">
                {activeGuide.schemeName}
              </h3>
              <p className="text-xs text-[#087E83] font-medium mt-0.5">
                {activeGuide.kannadaName}
              </p>
              <p className="mt-1.5 text-slate-600 leading-relaxed">
                {activeGuide.description}
              </p>
            </div>

            {/* Eligibility */}
            <div className="bg-white p-3.5 rounded-lg border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-1.5 uppercase text-[11px] tracking-wider">
                Eligibility Guidelines
              </h4>
              <ul className="space-y-1">
                {activeGuide.eligibility.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#087E83] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Documents */}
            <div className="bg-white p-3.5 rounded-lg border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-1.5 uppercase text-[11px] tracking-wider">
                Required Documents Checklist
              </h4>
              <ul className="space-y-1">
                {activeGuide.documentsRequired.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Offline Helpdesk */}
            <div className="p-3 bg-slate-100 rounded-lg text-slate-700 flex items-start gap-2">
              <Building2 className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block text-slate-800">In-Person Facilitation Center:</span>
                <span className="text-[11px]">{activeGuide.offlineHelpdesk}</span>
              </div>
            </div>

            {/* Official Link */}
            <div className="pt-2 flex items-center justify-between border-t border-slate-200">
              <span className="text-slate-500 text-[11px]">Authorized Government Service:</span>
              <a
                href={activeGuide.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-[#087E83] hover:bg-[#066569] text-white font-semibold text-xs rounded flex items-center gap-1"
              >
                <span>Visit {activeGuide.officialPortalName}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
