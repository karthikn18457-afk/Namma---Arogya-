import React, { useState, useMemo } from 'react';
import { 
  MapPin, 
  Phone, 
  Search, 
  ExternalLink,
  Navigation,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Language } from '../types';
import { BLOOD_BANKS_DATA } from '../data/mockData';
import { TRANSLATIONS } from '../data/translations';
import { APP_IMAGES } from '../data/images';
import { SafeImage } from './SafeImage';

interface BloodBankSectionProps {
  language: Language;
}

export const BloodBankSection: React.FC<BloodBankSectionProps> = ({
  language
}) => {
  const [districtFilter, setDistrictFilter] = useState<string>('All');
  const [searchLocation, setSearchLocation] = useState<string>('');

  const t = TRANSLATIONS[language];
  const districts = ['All', 'Bengaluru Urban', 'Mysuru', 'Dakshina Kannada'];

  const filteredBloodBanks = useMemo(() => {
    return BLOOD_BANKS_DATA.filter((bank) => {
      const matchesDistrict = districtFilter === 'All' || bank.district === districtFilter;
      const matchesSearch =
        searchLocation === '' ||
        bank.name.toLowerCase().includes(searchLocation.toLowerCase()) ||
        bank.hospitalName.toLowerCase().includes(searchLocation.toLowerCase()) ||
        bank.address.toLowerCase().includes(searchLocation.toLowerCase());
      return matchesDistrict && matchesSearch;
    });
  }, [districtFilter, searchLocation]);

  return (
    <section id="blood-banks-section" className="py-8 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#087E83] tracking-wide mb-1">
              {t.service3Title}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102A43]">
              {language === 'kn' ? 'ಸರಕಾರಿ ರಕ್ತನಿಧಿ ಕೇಂದ್ರಗಳು' : 'Government Blood Bank Directory'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Licensed regional blood centres in Karnataka with direct contact numbers and e-RaktKosh links.
            </p>
          </div>

          <div className="text-xs text-slate-600 font-medium tabular-nums">
            Showing <span className="font-bold text-[#102A43]">{filteredBloodBanks.length}</span> listed centres
          </div>
        </div>

        {/* Banner Image + Live Stock Disclosure */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <div className="md:col-span-4 rounded-[12px] overflow-hidden bg-[#102A43] min-h-[140px]">
            <SafeImage
              src={APP_IMAGES.bloodBank}
              alt="Licensed hospital blood bank storage and screening laboratory"
              fallbackKind="blood"
              fallbackLabel="Blood Bank Directory"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-8 p-4 rounded-[12px] bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <span className="font-semibold text-amber-900">Mandatory Live Stock Disclosure:</span> Real-time blood unit availability changes continuously and is not connected to a live laboratory feed here. Namma Arogya never displays invented blood stock counts. Always call the blood bank directly or check the official e-RaktKosh portal.
            </p>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#F2F6F9] rounded-[12px] p-4 border border-slate-200 mb-6 flex flex-col sm:flex-row gap-3 items-center">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search blood centre by name or location..."
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              className="w-full min-h-[44px] pl-10 pr-3 text-sm bg-white border border-slate-200 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#087E83]"
            />
          </div>
          <div className="w-full sm:w-64">
            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              aria-label="Filter blood banks by district"
              className="w-full min-h-[44px] px-3 text-sm bg-white border border-slate-200 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#087E83] text-[#102A43]"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Districts' : d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Blood Bank Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBloodBanks.map((bank) => (
            <div
              key={bank.id}
              className="bg-white rounded-[12px] p-5 border border-slate-200 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <div className="text-xs font-semibold text-[#087E83]">
                      {bank.district} · {bank.hospitalName}
                    </div>
                    <h3 className="font-heading text-base font-bold text-[#102A43] mt-0.5">
                      {bank.name}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#087E83] bg-[#DCEFE8] px-2.5 py-1 rounded-[8px] shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Licensed</span>
                  </span>
                </div>

                {/* Honest Stock Status Notice */}
                <div className="my-3 px-3 py-2 rounded-[10px] bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between gap-2">
                  <span className="font-semibold">{bank.stockStatus}</span>
                  <span className="text-[11px] text-amber-800">Call to confirm units</span>
                </div>

                {/* Address & Contact */}
                <div className="space-y-2 text-xs sm:text-sm text-slate-600 mt-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{bank.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#102A43] font-bold tabular-nums">
                    <Phone className="w-4 h-4 text-[#087E83] shrink-0" />
                    <span>{bank.contactNumber}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Actions (>= 44px height) */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                <a
                  href={`tel:${bank.contactNumber.split('(')[0].replace(/[^0-9+]/g, '')}`}
                  className="px-4 min-h-[44px] bg-[#087E83] hover:bg-[#066569] text-white font-semibold text-xs sm:text-sm rounded-[12px] transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Blood Bank</span>
                </a>

                <a
                  href={bank.eRaktKoshUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 min-h-[44px] bg-[#F2F6F9] hover:bg-[#DCEFE8] text-[#102A43] font-semibold text-xs sm:text-sm rounded-[12px] border border-slate-200 transition-colors flex items-center gap-1.5"
                >
                  <span>e-RaktKosh</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#087E83]" />
                </a>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${bank.name}, ${bank.address}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 min-h-[44px] text-[#102A43] hover:text-[#087E83] text-xs sm:text-sm font-medium flex items-center gap-1.5 ml-auto"
                >
                  <Navigation className="w-4 h-4 text-[#087E83]" />
                  <span>Map</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
