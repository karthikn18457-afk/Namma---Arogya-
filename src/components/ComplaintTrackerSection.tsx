import React, { useState } from 'react';
import { 
  Search, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Building2, 
  FileText, 
  ExternalLink,
  Info,
  ShieldCheck
} from 'lucide-react';
import { Complaint, Language, ComplaintStatus } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface ComplaintTrackerSectionProps {
  language: Language;
  complaints: Complaint[];
  activeTrackingId?: string;
  onSelectComplaintId?: (id: string) => void;
}

export const ComplaintTrackerSection: React.FC<ComplaintTrackerSectionProps> = ({
  language,
  complaints,
  activeTrackingId = '',
  onSelectComplaintId
}) => {
  const [searchInput, setSearchInput] = useState<string>(activeTrackingId || '#SC20251024');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(() => {
    if (activeTrackingId) {
      const match = complaints.find(
        (c) => c.id.toLowerCase() === activeTrackingId.toLowerCase()
      );
      if (match) return match;
    }
    return complaints[0] || null;
  });

  const t = TRANSLATIONS[language];

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim().toUpperCase();
    const match = complaints.find((c) => c.id.toUpperCase() === query || c.id.toUpperCase().replace('#', '') === query.replace('#', ''));
    if (match) {
      setSelectedComplaint(match);
      if (onSelectComplaintId) onSelectComplaintId(match.id);
    } else {
      setSelectedComplaint(null);
    }
  };

  const handleQuickSelect = (id: string) => {
    setSearchInput(id);
    const match = complaints.find((c) => c.id === id);
    if (match) {
      setSelectedComplaint(match);
      if (onSelectComplaintId) onSelectComplaintId(match.id);
    }
  };

  const getStatusBadge = (status: ComplaintStatus) => {
    switch (status) {
      case 'Submitted':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Under Review':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Action in Progress':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Resolved':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Rejected':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <section id="track-section" className="py-8 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <div className="text-xs font-semibold text-[#087E83] tracking-wide mb-1">
            {t.navTrack}
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102A43]">
            {language === 'kn' ? 'ರೆಫರೆನ್ಸ್ ಐಡಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ' : 'Track Complaint Status'}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Demonstration tracking interface for Namma Arogya reference IDs.
          </p>
        </div>

        {/* Prototype Transparency Notice */}
        <div className="mb-6 p-4 rounded-[12px] bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-semibold text-amber-900">Prototype Disclosure:</span> Records and milestone timelines shown below are demonstration records maintained in local state. To lodge an official complaint with Karnataka state officials, submit through{' '}
            <a
              href="https://ipgrs.karnataka.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline text-[#087E83]"
            >
              Karnataka Janaspandana (iPGRS)
            </a>.
          </p>
        </div>

        {/* Search Input Box */}
        <div className="max-w-xl mx-auto mb-6">
          <form onSubmit={handleTrackSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Enter Reference ID (e.g. #SC20251024)..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-3 bg-[#F2F6F9] border border-slate-200 rounded-[12px] text-sm font-mono focus:ring-2 focus:ring-[#087E83] text-[#102A43] uppercase"
              />
            </div>
            <button
              type="submit"
              className="px-5 min-h-[44px] bg-[#102A43] hover:bg-[#087E83] text-white font-semibold text-xs sm:text-sm rounded-[12px] transition-colors cursor-pointer shrink-0"
            >
              Track ID
            </button>
          </form>

          {/* Quick Demo Samples */}
          <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
            <span className="text-slate-500">Demo records:</span>
            {complaints.slice(0, 3).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleQuickSelect(c.id)}
                className="font-mono text-xs px-3 min-h-[36px] rounded-[10px] bg-[#F2F6F9] hover:bg-[#DCEFE8] text-[#102A43] border border-slate-200 cursor-pointer"
              >
                {c.id}
              </button>
            ))}
          </div>
        </div>

        {/* Tracking Details View */}
        {selectedComplaint ? (
          <div className="bg-[#F8FAFC] rounded-xl p-5 sm:p-6 border border-slate-200">
            {/* Demo Record Banner */}
            <div className="mb-4 flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase">Reference:</span>
                <span className="text-sm font-bold text-[#102A43] font-mono">{selectedComplaint.id}</span>
                <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-medium">
                  DEMO RECORD
                </span>
              </div>

              <span className={`px-2.5 py-0.5 rounded text-xs font-semibold border ${getStatusBadge(selectedComplaint.status)}`}>
                {selectedComplaint.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              {/* Left Column: Stepper Timeline (7 cols) */}
              <div className="md:col-span-7 bg-white rounded-lg p-4 border border-slate-200 space-y-4">
                <h3 className="text-xs font-bold text-[#102A43] uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#087E83]" />
                  <span>Demonstration Progress Milestones</span>
                </h3>

                <div className="space-y-4 text-xs">
                  {selectedComplaint.timeline.map((event, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 pb-2 border-b border-slate-100 last:border-none">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-800">{event.status}</span>
                          <span className="text-[10px] text-slate-400">{event.timestamp}</span>
                        </div>
                        <p className="text-slate-600 mt-0.5 text-[11px] leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Resolution Notes Box */}
                {selectedComplaint.resolutionNotes && (
                  <div className="mt-4 p-3 bg-slate-50 rounded border border-slate-200 text-xs text-slate-700">
                    <span className="font-semibold text-slate-900 block mb-0.5">Simulated Redressal Note:</span>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {selectedComplaint.resolutionNotes}
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column: Summary Card (5 cols) */}
              <div className="md:col-span-5 bg-white rounded-lg p-4 border border-slate-200 space-y-3 text-xs">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Hospital</div>
                  <div className="font-semibold text-slate-900 mt-0.5 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-[#087E83]" />
                    <span>{selectedComplaint.hospitalName}</span>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Category</div>
                  <div className="font-medium text-[#087E83] mt-0.5">{selectedComplaint.category}</div>
                </div>

                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Logged Details</div>
                  <p className="text-slate-700 mt-0.5 p-2 bg-slate-50 rounded border border-slate-200 text-[11px] leading-relaxed">
                    {selectedComplaint.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <div className="text-[10px] text-slate-400">
                    Logged: {selectedComplaint.submittedAt}
                  </div>
                  <a
                    href="https://ipgrs.karnataka.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-1.5 bg-[#087E83] hover:bg-[#066569] text-white font-semibold text-xs rounded flex items-center justify-center gap-1 transition-colors"
                  >
                    <span>Lodge on Official Janaspandana</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#F8FAFC] rounded-xl p-8 text-center border border-slate-200">
            <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-slate-800">No Record Found for "{searchInput}"</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Please enter a valid prototype ID generated in this session or select one of the demonstration IDs above.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
