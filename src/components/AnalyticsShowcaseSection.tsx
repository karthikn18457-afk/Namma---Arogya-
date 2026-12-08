import React from 'react';
import { 
  CheckCircle2, 
  Info,
  ExternalLink
} from 'lucide-react';
import { Language, UserProfile } from '../types';
import { HOSPITALS_DATA, DOCTORS_DATA, BLOOD_BANKS_DATA } from '../data/mockData';

interface AnalyticsShowcaseSectionProps {
  language: Language;
  user: UserProfile | null;
  onOpenReportComplaint: () => void;
  onOpenExploreHospitals: () => void;
  onOpenTrackComplaint: () => void;
}

export const AnalyticsShowcaseSection: React.FC<AnalyticsShowcaseSectionProps> = ({
  onOpenExploreHospitals,
  onOpenReportComplaint,
  onOpenTrackComplaint
}) => {
  return (
    <section id="analytics-section" className="py-8 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        {/* Institutional Section Banner */}
        <div className="bg-[#102A43] rounded-[12px] p-6 sm:p-8 text-white space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DCEFE8]">
            <Info className="w-4 h-4 text-[#D4AF37]" />
            <span>Independent Student Project Overview</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            Namma Arogya Project & Civic Architecture
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-3xl">
            Designed as an accessible, mobile-first public health directory and grievance guidance prototype for Karnataka citizens.
          </p>
        </div>

        {/* Prototype Architecture Disclaimer */}
        <div className="p-4 rounded-[12px] bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-semibold text-amber-900">No Fabricated Metrics:</span> This page displays only real counts of the demonstration directory records bundled in this prototype. Official health department data and audits are published on{' '}
            <a
              href="https://karunadu.karnataka.gov.in/hfw/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold text-[#087E83]"
            >
              karunadu.karnataka.gov.in/hfw
            </a>.
          </p>
        </div>

        {/* Actual Directory Counts Strip (Factual only) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#F2F6F9] rounded-[12px] p-5 border border-slate-200">
            <div className="text-xs font-semibold text-slate-600">
              Sample Hospitals Listed
            </div>
            <div className="font-heading text-2xl font-bold text-[#102A43] mt-1 tabular-nums">
              {HOSPITALS_DATA.length} Facilities
            </div>
            <button
              onClick={onOpenExploreHospitals}
              className="text-xs font-semibold text-[#087E83] hover:underline mt-2 inline-block cursor-pointer"
            >
              Open Directory →
            </button>
          </div>

          <div className="bg-[#F2F6F9] rounded-[12px] p-5 border border-slate-200">
            <div className="text-xs font-semibold text-slate-600">
              Sample Doctor & Blood Entries
            </div>
            <div className="font-heading text-2xl font-bold text-[#102A43] mt-1 tabular-nums">
              {DOCTORS_DATA.length} Doctors · {BLOOD_BANKS_DATA.length} Blood Centres
            </div>
            <div className="text-xs text-slate-600 mt-2">
              Marked &quot;Not verified - contact hospital&quot;
            </div>
          </div>

          <div className="bg-[#F2F6F9] rounded-[12px] p-5 border border-slate-200">
            <div className="text-xs font-semibold text-slate-600">
              Official Grievance Channels
            </div>
            <div className="font-heading text-2xl font-bold text-[#087E83] mt-1">
              iPGRS · CPGRAMS
            </div>
            <button
              onClick={onOpenTrackComplaint}
              className="text-xs font-semibold text-[#087E83] hover:underline mt-2 inline-block cursor-pointer"
            >
              Open Tracker →
            </button>
          </div>
        </div>

        {/* Platform Principles */}
        <div className="bg-[#F2F6F9] rounded-[12px] p-5 sm:p-6 border border-slate-200 space-y-4">
          <h3 className="font-heading text-base font-bold text-[#102A43]">
            Platform Design & Civic Integrity Principles
          </h3>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-700">
            <li className="bg-white p-4 rounded-[12px] border border-slate-200 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#087E83] shrink-0 mt-0.5" />
              <span><strong>Zero Fake Data:</strong> No invented bed counts, ratings, blood stock numbers, or simulated government resolutions.</span>
            </li>
            <li className="bg-white p-4 rounded-[12px] border border-slate-200 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#087E83] shrink-0 mt-0.5" />
              <span><strong>Direct Official Portals:</strong> Direct links to Janaspandana (ipgrs.karnataka.gov.in), ORS (ors.gov.in), and CPGRAMS (pgportal.gov.in).</span>
            </li>
            <li className="bg-white p-4 rounded-[12px] border border-slate-200 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#087E83] shrink-0 mt-0.5" />
              <span><strong>Bilingual Accessibility:</strong> Full English and Kannada support with high contrast and mobile touch targets.</span>
            </li>
          </ul>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={onOpenReportComplaint}
              className="px-4 min-h-[44px] bg-[#087E83] hover:bg-[#066569] text-white text-xs sm:text-sm font-semibold rounded-[12px] cursor-pointer"
            >
              Raise a Complaint
            </button>
            <a
              href="https://ipgrs.karnataka.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 min-h-[44px] bg-white border border-slate-200 text-[#102A43] text-xs sm:text-sm font-semibold rounded-[12px] hover:border-[#087E83] inline-flex items-center gap-1.5"
            >
              <span>Karnataka Janaspandana (iPGRS)</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#087E83]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
