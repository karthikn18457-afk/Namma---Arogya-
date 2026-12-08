import React, { useState, useMemo } from 'react';
import { 
  Clock, 
  Building2, 
  Phone, 
  ExternalLink,
  Search,
  Languages,
  AlertCircle,
  Info
} from 'lucide-react';
import { Language } from '../types';
import { DOCTORS_DATA } from '../data/mockData';
import { TRANSLATIONS } from '../data/translations';
import { SafeImage } from './SafeImage';

interface DoctorDirectorySectionProps {
  language: Language;
}

export const DoctorDirectorySection: React.FC<DoctorDirectorySectionProps> = ({
  language
}) => {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');
  const [searchDoctor, setSearchDoctor] = useState<string>('');
  const t = TRANSLATIONS[language];

  const specialties = [
    'All',
    'General Medicine',
    'Cardiology',
    'Orthopedics',
    'Pediatrics',
    'General Surgery',
    'Obstetrics & Gynecology'
  ];

  const filteredDoctors = useMemo(() => {
    return DOCTORS_DATA.filter((doc) => {
      const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
      const matchesSearch =
        searchDoctor === '' ||
        doc.name.toLowerCase().includes(searchDoctor.toLowerCase()) ||
        doc.specialty.toLowerCase().includes(searchDoctor.toLowerCase()) ||
        doc.hospitalName.toLowerCase().includes(searchDoctor.toLowerCase());
      return matchesSpecialty && matchesSearch;
    });
  }, [selectedSpecialty, searchDoctor]);

  return (
    <section id="doctors-section" className="py-8 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-semibold text-[#087E83] tracking-wide mb-1">
              {t.service2Title}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102A43]">
              {language === 'kn' ? 'ವೈದ್ಯರ ಮಾಹಿತಿ ಮತ್ತು ಒಪಿಡಿ ವಿವರ' : 'Doctor Directory & Outpatient Guidance'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Sample specialty profiles with hospital confirmation numbers and official ORS appointment links.
            </p>
          </div>

          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search specialty or hospital..."
              value={searchDoctor}
              onChange={(e) => setSearchDoctor(e.target.value)}
              className="w-full min-h-[44px] pl-10 pr-3 text-sm bg-[#F2F6F9] border border-slate-200 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#087E83]"
            />
          </div>
        </div>

        {/* Schedule Verification Notice */}
        <div className="mb-6 p-4 rounded-[12px] bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-semibold">Schedule Verification Notice:</span> Live doctor duty rosters are not connected. Profiles below are sample directory entries. Always confirm current OPD availability directly via the hospital phone number or the official ORS portal.
          </p>
        </div>

        {/* Specialty Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
          {specialties.map((spec) => {
            const isSelected = selectedSpecialty === spec;
            return (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={`px-4 min-h-[44px] rounded-[12px] text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-[#087E83] text-white border-[#087E83] font-semibold'
                    : 'bg-[#F2F6F9] text-[#102A43] border-slate-200 hover:bg-[#DCEFE8]'
                }`}
              >
                {spec}
              </button>
            );
          })}
        </div>

        {/* Doctor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-[12px] p-5 border border-slate-200 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-14 h-14 rounded-[12px] overflow-hidden bg-[#102A43] border border-slate-200 shrink-0">
                    <SafeImage
                      src={doctor.image}
                      alt={`Consultation room for ${doctor.specialty}`}
                      fallbackKind="doctor"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-sm sm:text-base font-bold text-[#102A43] truncate">
                      {language === 'kn' ? doctor.kannadaName : doctor.name}
                    </h3>
                    <div className="text-xs font-semibold text-[#087E83]">
                      {doctor.specialty}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {doctor.qualification}
                    </div>
                  </div>
                </div>

                {/* Status Notice */}
                <div className="mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] text-xs font-medium bg-amber-50 text-amber-900 border border-amber-200">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>{doctor.scheduleStatus}</span>
                  </span>
                </div>

                {/* Hospital info & Contact */}
                <div className="space-y-2 text-xs text-slate-700 pb-3 border-b border-slate-100">
                  <div className="flex items-start gap-2">
                    <Building2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span className="font-medium text-[#102A43]">{doctor.hospitalName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{doctor.opdHours}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#102A43] font-semibold tabular-nums">
                    <Phone className="w-4 h-4 text-[#087E83] shrink-0" />
                    <a href={`tel:${doctor.phone}`} className="hover:text-[#087E83] hover:underline">
                      {doctor.phone}
                    </a>
                  </div>
                </div>

                {/* Languages */}
                <div className="pt-2.5 flex items-center gap-1.5 text-xs text-slate-500">
                  <Languages className="w-3.5 h-3.5 text-slate-400" />
                  <span>{doctor.languages.join(' · ')}</span>
                </div>
              </div>

              {/* Official ORS link */}
              <div className="pt-3 mt-4 border-t border-slate-100">
                <a
                  href={doctor.appointmentLink || 'https://ors.gov.in'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] bg-[#F2F6F9] hover:bg-[#087E83] text-[#102A43] hover:text-white border border-slate-200 hover:border-[#087E83] font-semibold text-xs sm:text-sm rounded-[12px] flex items-center justify-center gap-2 transition-colors"
                >
                  <span>ORS Appointment Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}

          {/* Official OPD Booking Help Card */}
          <div className="bg-[#F2F6F9] rounded-[12px] p-5 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-[12px] bg-[#087E83] text-white flex items-center justify-center mb-3">
                <Info className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#102A43]">
                Government OPD Registration (ORS)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                Citizens can check official department availability and book outpatient tokens in advance on the national ORS portal.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200">
              <a
                href="https://ors.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 bg-[#102A43] hover:bg-[#087E83] text-white text-xs sm:text-sm font-semibold rounded-[12px] flex items-center justify-center gap-2 transition-colors"
              >
                <span>Visit ORS Portal (ors.gov.in)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
