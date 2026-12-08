import React, { useState } from 'react';
import { Search, ArrowRight, Building2 } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { APP_IMAGES } from '../data/images';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  language: Language;
  onExploreHospitals: () => void;
  onReportComplaint: () => void;
  onTrackComplaint: (searchQuery?: string) => void;
  onSearchGlobal: (query: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onExploreHospitals,
  onReportComplaint,
  onTrackComplaint,
  onSearchGlobal
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const t = TRANSLATIONS[language];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const upper = searchQuery.toUpperCase();
      if (upper.startsWith('#SC') || upper.startsWith('SC') || upper.startsWith('#NA')) {
        onTrackComplaint(searchQuery.trim());
      } else {
        onSearchGlobal(searchQuery.trim());
      }
    }
  };

  return (
    <section className="relative bg-[#102A43] text-white overflow-hidden">
      {/* Background Hospital Exterior Image with Lighter Scrim */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={APP_IMAGES.hospitalExterior}
          alt="Government hospital exterior building in Karnataka"
          className="w-full h-full object-cover object-center"
          fallbackKind="hospital"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#102A43]/85 via-[#102A43]/60 to-[#102A43]/25"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="max-w-2xl space-y-6 animate-fade-in">
          {/* Small badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[12px] bg-[#102A43]/75 backdrop-blur-xs border border-[#D4AF37]/50 text-xs font-medium text-amber-100">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
            <span>{t.heroBadge}</span>
          </div>

          {/* Large Headline (~52px desktop, 32px mobile) */}
          <h1
            className="font-heading text-[32px] sm:text-[42px] lg:text-[52px] font-bold tracking-tight text-white leading-[1.14]"
            style={{ textWrap: 'balance' }}
          >
            {t.heroHeadline}
          </h1>

          {/* One Short Subline */}
          <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-xl">
            {t.heroSubline}
          </p>

          {/* Big Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-xl">
            <div className="flex items-center bg-white rounded-[12px] shadow-md p-1.5 border border-slate-200 focus-within:ring-2 focus-within:ring-[#087E83]">
              <div className="pl-3 pr-2 text-slate-400 shrink-0">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.heroSearchPlaceholder}
                aria-label={t.heroSearchPlaceholder}
                className="w-full min-w-0 min-h-[44px] px-2 text-sm text-[#102A43] placeholder-slate-500 focus:outline-none bg-transparent"
              />
              <button
                type="submit"
                className="px-5 min-h-[44px] bg-[#087E83] hover:bg-[#066569] text-white font-semibold text-sm rounded-[10px] transition-colors cursor-pointer shrink-0"
              >
                {t.heroSearchBtn}
              </button>
            </div>
          </form>

          {/* Max 2 Buttons (>= 44px height) */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={onExploreHospitals}
              className="px-6 min-h-[44px] bg-[#087E83] hover:bg-[#066569] text-white font-semibold text-sm rounded-[12px] shadow-sm flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <Building2 className="w-4 h-4" />
              <span>{t.heroPrimaryCTA}</span>
            </button>

            <button
              onClick={onReportComplaint}
              className="px-6 min-h-[44px] bg-white hover:bg-[#F2F6F9] text-[#102A43] font-semibold text-sm rounded-[12px] shadow-sm flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{t.heroSecondaryCTA}</span>
              <ArrowRight className="w-4 h-4 text-[#087E83]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
