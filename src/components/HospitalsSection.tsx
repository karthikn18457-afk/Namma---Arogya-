import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Clock, 
  Search, 
  FileText, 
  ExternalLink, 
  Navigation,
  X,
  CheckCircle2,
  Info,
  AlertCircle
} from 'lucide-react';
import { Hospital, Language } from '../types';
import { HOSPITALS_DATA } from '../data/mockData';
import { TRANSLATIONS } from '../data/translations';
import { SafeImage } from './SafeImage';

interface HospitalsSectionProps {
  language: Language;
  onFileComplaintForHospital: (hospital: Hospital) => void;
  initialSearchQuery?: string;
}

export const HospitalsSection: React.FC<HospitalsSectionProps> = ({
  language,
  onFileComplaintForHospital,
  initialSearchQuery = ''
}) => {
  const [searchTerm, setSearchTerm] = useState(initialSearchQuery);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [emergencyOnly, setEmergencyOnly] = useState<boolean>(false);
  const [bloodBankOnly, setBloodBankOnly] = useState<boolean>(false);
  const [selectedHospital, setSelectedHospital] = useState<Hospital>(HOSPITALS_DATA[0]);
  const [modalHospital, setModalHospital] = useState<Hospital | null>(null);

  const t = TRANSLATIONS[language];

  const districts = ['All', 'Bengaluru Urban', 'Bengaluru Rural', 'Mysuru', 'Dakshina Kannada', 'Dharwad'];
  const hospitalTypes = ['All', 'Teaching Hospital', 'District Hospital', 'General Hospital', 'Community Health Centre'];

  const filteredHospitals = useMemo(() => {
    return HOSPITALS_DATA.filter((hospital) => {
      const matchesSearch =
        searchTerm === '' ||
        hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.kannadaName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.taluk.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.pincode.includes(searchTerm);

      const matchesDistrict = selectedDistrict === 'All' || hospital.district === selectedDistrict;
      const matchesType = selectedType === 'All' || hospital.type === selectedType;
      const matchesEmergency = !emergencyOnly || hospital.emergency24x7;
      const matchesBloodBank = !bloodBankOnly || hospital.bloodBankAvailable;

      return matchesSearch && matchesDistrict && matchesType && matchesEmergency && matchesBloodBank;
    });
  }, [searchTerm, selectedDistrict, selectedType, emergencyOnly, bloodBankOnly]);

  const getGoogleMapsUrl = (hospital: Hospital) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${hospital.name}, ${hospital.address}`
    )}`;

  return (
    <section id="hospitals-section" className="py-8 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#087E83] tracking-wide mb-1">
              {t.highlightsKicker}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102A43]">
              {language === 'kn' ? 'ಸರಕಾರಿ ಆಸ್ಪತ್ರೆಗಳ ಪಟ್ಟಿ' : 'Government Hospital Directory'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Sample directory of public healthcare centers, teaching hospitals, and community clinics in Karnataka.
            </p>
          </div>

          <div className="text-xs text-slate-600 font-medium tabular-nums">
            Showing <span className="font-bold text-[#102A43]">{filteredHospitals.length}</span> of {HOSPITALS_DATA.length} listed facilities
          </div>
        </div>

        {/* Directory Disclaimer */}
        <div className="mb-6 p-4 rounded-[12px] bg-[#F2F6F9] border border-slate-200 text-xs sm:text-sm text-slate-700 flex items-start gap-3">
          <Info className="w-4 h-4 text-[#087E83] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-semibold text-[#102A43]">Directory Notice:</span> Real-time bed availability, ambulance dispatch status, and ratings are intentionally omitted where live official feeds are unavailable. Please call the facility directly to confirm availability.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="bg-[#F2F6F9] rounded-[12px] p-4 border border-slate-200 mb-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search by hospital name, city, taluk, or PIN code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-9 text-sm bg-white border border-slate-200 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#087E83] text-[#102A43]"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2 top-1 min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                aria-label="Filter by district"
                className="w-full min-h-[44px] px-3 text-sm bg-white border border-slate-200 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#087E83] text-[#102A43]"
              >
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d === 'All' ? 'All Districts' : d}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                aria-label="Filter by hospital type"
                className="w-full min-h-[44px] px-3 text-sm bg-white border border-slate-200 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#087E83] text-[#102A43]"
              >
                {hospitalTypes.map((typeOption) => (
                  <option key={typeOption} value={typeOption}>
                    {typeOption === 'All' ? 'All Facility Types' : typeOption}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200 text-xs">
            <span className="text-slate-600 font-medium mr-1">Filters:</span>
            <button
              onClick={() => setEmergencyOnly(!emergencyOnly)}
              className={`px-3.5 min-h-[44px] rounded-[12px] font-medium transition-colors cursor-pointer border ${
                emergencyOnly
                  ? 'bg-[#DCEFE8] text-[#087E83] border-[#087E83] font-semibold'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Emergency Unit Listed
            </button>
            <button
              onClick={() => setBloodBankOnly(!bloodBankOnly)}
              className={`px-3.5 min-h-[44px] rounded-[12px] font-medium transition-colors cursor-pointer border ${
                bloodBankOnly
                  ? 'bg-[#DCEFE8] text-[#087E83] border-[#087E83] font-semibold'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Blood Bank Listed
            </button>
            {(searchTerm || selectedDistrict !== 'All' || selectedType !== 'All' || emergencyOnly || bloodBankOnly) && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedDistrict('All');
                  setSelectedType('All');
                  setEmergencyOnly(false);
                  setBloodBankOnly(false);
                }}
                className="text-xs text-[#087E83] hover:underline font-semibold ml-auto min-h-[44px] px-2 cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Hospital List */}
          <div className="lg:col-span-5 space-y-3 max-h-[650px] overflow-y-auto pr-1">
            {filteredHospitals.length === 0 ? (
              <div className="bg-white rounded-[12px] p-8 text-center border border-slate-200">
                <Building2 className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <h4 className="font-heading text-sm font-bold text-[#102A43]">No Hospitals Found</h4>
                <p className="text-xs text-slate-600 mt-1">Try adjusting your district or search keywords.</p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedDistrict('All');
                    setSelectedType('All');
                  }}
                  className="mt-3 px-4 min-h-[44px] text-xs text-[#087E83] font-semibold hover:underline cursor-pointer"
                >
                  Clear search filters
                </button>
              </div>
            ) : (
              filteredHospitals.map((hospital) => {
                const isSelected = selectedHospital?.id === hospital.id;
                return (
                  <button
                    key={hospital.id}
                    type="button"
                    onClick={() => setSelectedHospital(hospital)}
                    className={`w-full text-left bg-white rounded-[12px] p-3.5 border transition-colors cursor-pointer flex gap-3 items-center ${
                      isSelected
                        ? 'border-[#087E83] ring-1 ring-[#087E83] bg-[#DCEFE8]/25'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="w-16 h-16 rounded-[10px] overflow-hidden shrink-0 bg-[#102A43] border border-slate-200">
                      <SafeImage
                        src={hospital.image}
                        alt={hospital.imageAlt}
                        fallbackKind="hospital"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                        <span className="font-semibold text-[#087E83]">{hospital.district}</span>
                        <span>{hospital.type}</span>
                      </div>
                      <h4 className="font-heading text-sm font-bold text-[#102A43] truncate mt-0.5">
                        {language === 'kn' ? hospital.kannadaName : hospital.name}
                      </h4>
                      <p className="text-xs text-slate-600 truncate mt-0.5">
                        {hospital.address}
                      </p>
                      <div className="text-[11px] text-amber-800 font-medium mt-1">
                        {hospital.availabilityStatus}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right Column: Selected Hospital Spotlight Card */}
          <div className="lg:col-span-7">
            {selectedHospital && (
              <div className="bg-white rounded-[12px] border border-slate-200 shadow-xs overflow-hidden sticky top-20">
                {/* Hospital Photo Banner */}
                <div className="relative h-48 sm:h-56 w-full bg-[#102A43] overflow-hidden">
                  <SafeImage
                    src={selectedHospital.image}
                    alt={selectedHospital.imageAlt}
                    fallbackKind="hospital"
                    fallbackLabel={selectedHospital.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/85 via-[#102A43]/30 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <div className="text-xs text-slate-200 font-medium mb-1">
                      {selectedHospital.type} · PIN {selectedHospital.pincode} · Demo Record
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug">
                      {selectedHospital.name}
                    </h3>
                    <p className="text-xs text-slate-200 mt-0.5">
                      {selectedHospital.kannadaName}
                    </p>
                  </div>
                </div>

                {/* Hospital Details Body */}
                <div className="p-5 sm:p-6 space-y-4">
                  {/* Unverified Availability Notice */}
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-[10px] bg-amber-50 border border-amber-200 text-xs text-amber-900">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>{selectedHospital.availabilityStatus}</span>
                    </span>
                    <span className="text-[11px] text-amber-800 hidden sm:inline">Live bed/OPD counts not connected</span>
                  </div>

                  {/* Address & Contacts */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-100 text-xs sm:text-sm">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#087E83] shrink-0 mt-1" />
                      <div>
                        <div className="text-[11px] font-semibold text-slate-500">Address</div>
                        <p className="text-[#102A43] font-medium mt-0.5">{selectedHospital.address}</p>
                        <div className="text-xs text-slate-500 mt-0.5">Taluk: {selectedHospital.taluk} · {selectedHospital.district}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Phone className="w-4 h-4 text-[#087E83] shrink-0 mt-1" />
                      <div>
                        <div className="text-[11px] font-semibold text-slate-500">Hospital Contact</div>
                        <a href={`tel:${selectedHospital.phone}`} className="font-semibold text-[#102A43] hover:text-[#087E83] block mt-0.5 tabular-nums">
                          {selectedHospital.phone}
                        </a>
                        <p className="text-xs text-rose-700 font-semibold mt-0.5 tabular-nums">
                          Emergency: {selectedHospital.emergencyPhone}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex items-center gap-2.5 bg-[#F2F6F9] p-3 rounded-[10px] border border-slate-200 text-xs text-slate-700">
                    <Clock className="w-4 h-4 text-[#087E83] shrink-0" />
                    <span>{selectedHospital.operatingHours}</span>
                  </div>

                  {/* Facilities Grid */}
                  <div>
                    <h4 className="font-heading text-xs font-semibold text-slate-600 mb-2">
                      Listed Facilities (Directory Record)
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedHospital.facilities.map((fac, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] text-xs font-medium bg-[#F2F6F9] text-[#102A43] border border-slate-200"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#087E83]" />
                          <span>{fac}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Clinical Departments */}
                  <div>
                    <h4 className="font-heading text-xs font-semibold text-slate-600 mb-1">
                      Clinical Departments
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {selectedHospital.departments.join(' · ')}
                    </p>
                  </div>

                  {/* Action Buttons (>= 44px height) */}
                  <div className="pt-4 flex flex-wrap items-center gap-3 border-t border-slate-100">
                    <button
                      onClick={() => onFileComplaintForHospital(selectedHospital)}
                      className="px-4 min-h-[44px] bg-[#087E83] hover:bg-[#066569] text-white text-xs sm:text-sm font-semibold rounded-[12px] transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Raise a Complaint</span>
                    </button>

                    <a
                      href={getGoogleMapsUrl(selectedHospital)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 min-h-[44px] bg-[#F2F6F9] hover:bg-[#DCEFE8] text-[#102A43] text-xs sm:text-sm font-semibold rounded-[12px] border border-slate-200 transition-colors flex items-center gap-2"
                    >
                      <Navigation className="w-4 h-4 text-[#087E83]" />
                      <span>Google Maps</span>
                    </a>

                    {selectedHospital.orsLink && (
                      <a
                        href={selectedHospital.orsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 min-h-[44px] bg-[#F2F6F9] hover:bg-[#DCEFE8] text-[#102A43] text-xs sm:text-sm font-semibold rounded-[12px] border border-slate-200 transition-colors flex items-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4 text-[#087E83]" />
                        <span>ORS Portal</span>
                      </a>
                    )}

                    <button
                      onClick={() => setModalHospital(selectedHospital)}
                      className="px-3 min-h-[44px] text-xs sm:text-sm text-[#087E83] font-semibold hover:underline ml-auto cursor-pointer"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hospital Full Profile Modal */}
      {modalHospital && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[12px] max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-xl border border-slate-200">
            <div className="p-5 border-b border-slate-100 flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#087E83]">{modalHospital.type}</div>
                <h3 className="font-heading text-lg font-bold text-[#102A43] mt-0.5">{modalHospital.name}</h3>
                <p className="text-xs text-slate-500">{modalHospital.kannadaName}</p>
              </div>
              <button
                onClick={() => setModalHospital(null)}
                className="min-w-[44px] min-h-[44px] rounded-[12px] bg-[#F2F6F9] text-slate-600 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="p-3 bg-amber-50 rounded-[12px] border border-amber-200 text-amber-900">
                <span className="font-semibold">{modalHospital.availabilityStatus}</span> — Call the hospital desk to verify emergency and OPD status before traveling.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F2F6F9] p-4 rounded-[12px] border border-slate-200">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">District & Taluk</div>
                  <div className="font-semibold text-[#102A43]">{modalHospital.district} ({modalHospital.taluk})</div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">PIN Code</div>
                  <div className="font-semibold text-[#102A43] tabular-nums">{modalHospital.pincode}</div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">Emergency</div>
                  <div className="font-semibold text-rose-700 tabular-nums">{modalHospital.emergencyPhone}</div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">General Contact</div>
                  <div className="font-semibold text-[#102A43] tabular-nums">{modalHospital.phone}</div>
                </div>
              </div>

              <div>
                <h4 className="font-heading text-xs font-semibold text-slate-600 mb-2">Listed Facilities</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {modalHospital.facilities.map((fac, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#087E83] shrink-0" />
                      <span>{fac}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  onClick={() => {
                    setModalHospital(null);
                    onFileComplaintForHospital(modalHospital);
                  }}
                  className="px-4 min-h-[44px] bg-[#087E83] hover:bg-[#066569] text-white text-xs sm:text-sm font-semibold rounded-[12px] cursor-pointer"
                >
                  Raise a Complaint
                </button>
                <button
                  onClick={() => setModalHospital(null)}
                  className="px-4 min-h-[44px] bg-[#F2F6F9] text-[#102A43] text-xs sm:text-sm font-medium rounded-[12px] border border-slate-200 hover:bg-slate-200 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
