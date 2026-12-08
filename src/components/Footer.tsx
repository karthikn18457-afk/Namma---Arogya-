import React from 'react';
import { ShieldCheck, ExternalLink, AlertCircle } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  language: Language;
  onSelectTab: (tab: string) => void;
  onOpenReportComplaint: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onSelectTab,
  onOpenReportComplaint
}) => {
  const t = TRANSLATIONS[language];

  return (
    <footer className="bg-[#102A43] text-white pt-12 pb-24 md:pb-10 border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          {/* Col 1: Brand & Full Disclaimer */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[12px] bg-[#087E83] flex items-center justify-center text-white shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                {t.brandName}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.footerAbout}
            </p>

            {/* Full Civic Disclaimer moved from Hero */}
            <div className="p-4 bg-white/5 border border-white/15 rounded-[12px] text-xs text-slate-200 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-[#D4AF37]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{t.footerDisclaimerTitle}</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {t.footerDisclaimerText}
              </p>
            </div>
          </div>

          {/* Col 2: Five Main Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-semibold text-white">
              {t.footerServicesHeading}
            </h4>
            <ul className="space-y-1 text-sm text-slate-300">
              <li>
                <button
                  onClick={() => onSelectTab('hospitals')}
                  className="hover:text-[#DCEFE8] transition-colors cursor-pointer text-left min-h-[44px] flex items-center"
                >
                  {t.service1Title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('doctors')}
                  className="hover:text-[#DCEFE8] transition-colors cursor-pointer text-left min-h-[44px] flex items-center"
                >
                  {t.service2Title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('blood-banks')}
                  className="hover:text-[#DCEFE8] transition-colors cursor-pointer text-left min-h-[44px] flex items-center"
                >
                  {t.service3Title}
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenReportComplaint}
                  className="hover:text-[#DCEFE8] transition-colors cursor-pointer text-left min-h-[44px] flex items-center"
                >
                  {t.service4Title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('applications')}
                  className="hover:text-[#DCEFE8] transition-colors cursor-pointer text-left min-h-[44px] flex items-center"
                >
                  {t.service5Title}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Government Portals */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-heading text-sm font-semibold text-white">
              {t.footerPortalsHeading}
            </h4>
            <div className="space-y-2 text-xs sm:text-sm">
              <a
                href="https://ipgrs.karnataka.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 min-h-[44px] rounded-[12px] bg-white/5 hover:bg-white/10 text-slate-200 transition-colors"
              >
                <span>Karnataka Janaspandana (iPGRS)</span>
                <ExternalLink className="w-4 h-4 text-[#DCEFE8] shrink-0" />
              </a>

              <a
                href="https://ors.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 min-h-[44px] rounded-[12px] bg-white/5 hover:bg-white/10 text-slate-200 transition-colors"
              >
                <span>Online Registration System (ORS.gov.in)</span>
                <ExternalLink className="w-4 h-4 text-[#DCEFE8] shrink-0" />
              </a>

              <a
                href="https://pgportal.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 min-h-[44px] rounded-[12px] bg-white/5 hover:bg-white/10 text-slate-200 transition-colors"
              >
                <span>CPGRAMS National Grievance Portal</span>
                <ExternalLink className="w-4 h-4 text-[#DCEFE8] shrink-0" />
              </a>

              <a
                href="https://eraktkosh.mohfw.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 min-h-[44px] rounded-[12px] bg-white/5 hover:bg-white/10 text-slate-200 transition-colors"
              >
                <span>e-RaktKosh National Blood Portal</span>
                <ExternalLink className="w-4 h-4 text-[#DCEFE8] shrink-0" />
              </a>

              <a
                href="https://karunadu.karnataka.gov.in/hfw/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 min-h-[44px] rounded-[12px] bg-white/5 hover:bg-white/10 text-slate-200 transition-colors"
              >
                <span>Dept. of Health & Family Welfare, Karnataka</span>
                <ExternalLink className="w-4 h-4 text-[#DCEFE8] shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {t.footerCopyright}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-300 tabular-nums">
            <span>{t.emergencyBar}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
