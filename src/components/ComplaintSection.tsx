import React, { useState } from 'react';
import { 
  AlertCircle, 
  Upload, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Building2, 
  FileText, 
  X,
  Copy,
  ExternalLink,
  Info,
  ShieldAlert
} from 'lucide-react';
import { Hospital, ComplaintCategory, Complaint, Language, UserProfile } from '../types';
import { HOSPITALS_DATA } from '../data/mockData';
import { TRANSLATIONS } from '../data/translations';

interface ComplaintSectionProps {
  language: Language;
  user: UserProfile | null;
  onComplaintSubmitted: (newComplaint: Complaint) => void;
  onTrackComplaintId: (id: string) => void;
  preselectedHospital?: Hospital | null;
}

export const ComplaintSection: React.FC<ComplaintSectionProps> = ({
  language,
  user,
  onComplaintSubmitted,
  onTrackComplaintId,
  preselectedHospital
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedHospitalId, setSelectedHospitalId] = useState<string>(
    preselectedHospital ? preselectedHospital.id : HOSPITALS_DATA[0].id
  );
  const [category, setCategory] = useState<ComplaintCategory>('Hospital Cleanliness');
  const [description, setDescription] = useState<string>('');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [citizenName, setCitizenName] = useState<string>('');
  const [citizenPhone, setCitizenPhone] = useState<string>('');
  const [consentAccepted, setConsentAccepted] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submittedComplaint, setSubmittedComplaint] = useState<Complaint | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const t = TRANSLATIONS[language];

  const categories: ComplaintCategory[] = [
    'Hospital Cleanliness',
    'Drinking Water & Sanitation',
    'Staff Behavior',
    'Doctor Availability',
    'Medicine Availability',
    'Medical Equipment',
    'Infrastructure',
    'Long Waiting Times',
    'Patient Facilities',
    'Other Hospital Problems'
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNextStep = () => {
    setErrorMsg('');
    if (currentStep === 1) {
      if (!selectedHospitalId) {
        setErrorMsg('Please select a government hospital.');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!description.trim() || description.trim().length < 15) {
        setErrorMsg('Please describe the issue in detail (at least 15 characters).');
        return;
      }
      setCurrentStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!citizenName.trim()) {
      setErrorMsg('Please enter a citizen name or identifier.');
      return;
    }
    if (!consentAccepted) {
      setErrorMsg('Please accept the demonstration declaration.');
      return;
    }

    const matchedHospital = HOSPITALS_DATA.find((h) => h.id === selectedHospitalId) || HOSPITALS_DATA[0];
    const generatedId = `#SC${new Date().getFullYear()}${Math.floor(1000 + Math.random() * 9000)}`;

    const now = new Date();
    const formattedTimestamp = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }) + ' • ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    const newComplaint: Complaint = {
      id: generatedId,
      citizenName: citizenName.trim(),
      citizenPhone: citizenPhone.trim() ? citizenPhone.trim() : 'Not provided',
      hospitalId: matchedHospital.id,
      hospitalName: matchedHospital.name,
      category,
      description: description.trim(),
      photoUrl: photoPreview || undefined,
      status: 'Submitted',
      submittedAt: formattedTimestamp,
      lastUpdatedAt: formattedTimestamp,
      timeline: [
        {
          status: 'Submitted',
          timestamp: formattedTimestamp,
          description: 'Grievance recorded in Namma Arogya demonstration interface.',
          actor: 'Local Prototype Record'
        }
      ],
      resolutionNotes: 'DEMONSTRATION RECORD: This entry is stored in local prototype state for evaluation purposes. It has not been forwarded to the Government of Karnataka. For official lodging, visit https://ipgrs.karnataka.gov.in/',
      isDemoRecord: true,
      isOfficialGovernmentComplaint: false
    };

    onComplaintSubmitted(newComplaint);
    setSubmittedComplaint(newComplaint);
  };

  const copyIdToClipboard = () => {
    if (submittedComplaint) {
      navigator.clipboard.writeText(submittedComplaint.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleResetForm = () => {
    setSubmittedComplaint(null);
    setCurrentStep(1);
    setDescription('');
    setPhotoPreview(null);
    setCitizenName('');
    setCitizenPhone('');
    setErrorMsg('');
  };

  return (
    <section id="complaints-section" className="py-8 bg-white border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-xs font-semibold text-[#087E83] tracking-wide mb-1">
            {t.service4Title}
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102A43]">
            {language === 'kn' ? 'ಆಸ್ಪತ್ರೆ ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ' : 'Report a Hospital Grievance'}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-xl mx-auto">
            Log facility observations, medicine shortages, or hygiene concerns in Karnataka public hospitals.
          </p>
        </div>

        {/* Clear Government Escalation Disclosure Banner */}
        <div className="mb-6 p-4 rounded-[12px] bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 space-y-2">
          <div className="flex items-center gap-2 font-bold text-amber-900">
            <Info className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Official Government Grievance Notice</span>
          </div>
          <p className="leading-relaxed">
            Namma Arogya generates a prototype tracking reference (<span className="font-mono font-semibold">#SC...</span>) for civic tracking within this application. It is <span className="font-semibold underline">not</span> an official government complaint number and is not directly monitored by hospital staff.
          </p>
          <div>
            <a
              href="https://ipgrs.karnataka.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#087E83] hover:underline min-h-[44px]"
            >
              <span>File Official Grievance on Karnataka Janaspandana (iPGRS) Portal</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-[#F2F6F9] rounded-[12px] p-5 sm:p-6 border border-slate-200">
          {submittedComplaint ? (
            /* Submission Confirmation Screen with Demo Notice */
            <div className="text-center py-4 space-y-5">
              <div className="w-12 h-12 rounded-full bg-[#DCEFE8] text-[#087E83] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-600">
                  Demonstration Reference ID
                </span>
                <h3 className="font-heading text-xl font-bold text-[#102A43] mt-1">
                  Reference: <span className="text-[#087E83] font-mono">{submittedComplaint.id}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-1">
                  Your entry has been recorded in the demonstration tracker. You can inspect its simulated timeline in the Track section.
                </p>
              </div>

              {/* Reference ID card */}
              <div className="max-w-md mx-auto bg-white rounded-[12px] p-4 border border-slate-200 flex items-center justify-between gap-3 text-left">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">Prototype ID</div>
                  <div className="text-base font-bold text-[#102A43] font-mono">{submittedComplaint.id}</div>
                  <div className="text-xs text-slate-600">{submittedComplaint.hospitalName}</div>
                </div>

                <button
                  onClick={copyIdToClipboard}
                  className="px-4 min-h-[44px] bg-[#F2F6F9] hover:bg-[#DCEFE8] text-[#102A43] border border-slate-200 rounded-[12px] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => onTrackComplaintId(submittedComplaint.id)}
                  className="px-5 min-h-[44px] bg-[#087E83] hover:bg-[#066569] text-white font-semibold text-sm rounded-[12px] transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>View in Status Tracker</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleResetForm}
                  className="px-4 min-h-[44px] bg-white hover:bg-slate-50 text-[#102A43] border border-slate-200 text-sm font-medium rounded-[12px] transition-colors cursor-pointer"
                >
                  Log Another Issue
                </button>
              </div>

              {/* Direct Government Janaspandana link */}
              <div className="pt-4 border-t border-slate-200 text-left bg-white p-4 rounded-[12px] text-xs space-y-1">
                <span className="font-semibold text-[#102A43]">Need official government resolution?</span>
                <p className="text-slate-600 leading-relaxed">
                  To ensure hospital administration and District Health Officers take official departmental action, register directly with the Karnataka State Janaspandana portal.
                </p>
                <a
                  href="https://ipgrs.karnataka.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#087E83] font-bold hover:underline inline-flex items-center gap-1 min-h-[44px]"
                >
                  <span>Go to Karnataka Janaspandana (ipgrs.karnataka.gov.in)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
            /* Multi-step form */
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Stepper Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-semibold">
                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    currentStep >= 1 ? 'bg-[#087E83] text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    1
                  </span>
                  <span className={currentStep === 1 ? 'text-[#087E83]' : 'text-slate-600'}>
                    Facility & Category
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    currentStep >= 2 ? 'bg-[#087E83] text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    2
                  </span>
                  <span className={currentStep === 2 ? 'text-[#087E83]' : 'text-slate-600'}>
                    Description & Media
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    currentStep >= 3 ? 'bg-[#087E83] text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    3
                  </span>
                  <span className={currentStep === 3 ? 'text-[#087E83]' : 'text-slate-600'}>
                    Review & Log
                  </span>
                </div>
              </div>

              {/* Error banner */}
              {errorMsg && (
                <div className="p-2.5 rounded-lg bg-rose-50 text-rose-800 border border-rose-200 text-xs font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Step 1: Issue Details */}
              {currentStep === 1 && (
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Government Hospital Facility *
                    </label>
                    <select
                      value={selectedHospitalId}
                      onChange={(e) => setSelectedHospitalId(e.target.value)}
                      className="w-full py-2 px-3 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm focus:ring-2 focus:ring-[#087E83] text-slate-800"
                    >
                      {HOSPITALS_DATA.map((hosp) => (
                        <option key={hosp.id} value={hosp.id}>
                          {hosp.name} ({hosp.district})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Complaint Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ComplaintCategory)}
                      className="w-full py-2 px-3 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm focus:ring-2 focus:ring-[#087E83] text-slate-800"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Step 2: Description & Media Upload */}
              {currentStep === 2 && (
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Describe the Observed Issue *
                    </label>
                    <textarea
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Specify ward, floor, equipment, or facility problem..."
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm focus:ring-2 focus:ring-[#087E83] text-slate-800"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                      <span>Minimum 15 characters</span>
                      <span>{description.length} chars</span>
                    </div>
                  </div>

                  {/* Photo Upload Zone */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Supporting Photo / Document (Optional)
                    </label>
                    {photoPreview ? (
                      <div className="relative rounded-lg overflow-hidden border border-slate-200 max-h-40 w-full bg-slate-100 flex items-center justify-center">
                        <img
                          src={photoPreview}
                          alt="Issue Preview"
                          className="w-full h-40 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setPhotoPreview(null)}
                          className="absolute top-2 right-2 p-1 rounded-full bg-black/60 text-white hover:bg-black"
                          aria-label="Remove image"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="border border-dashed border-slate-300 rounded-lg p-4 text-center bg-white">
                        <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                        <div className="text-xs font-semibold text-slate-700">
                          Upload image of issue or prescription (Optional)
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="complaint-file-input"
                        />
                        <div className="mt-2">
                          <label
                            htmlFor="complaint-file-input"
                            className="px-3 py-1 bg-slate-100 border border-slate-200 rounded text-xs font-medium text-slate-700 hover:bg-slate-200 cursor-pointer"
                          >
                            Browse Files
                          </label>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 3: Review & Confirmation */}
              {currentStep === 3 && (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Citizen Name or Initials *
                      </label>
                      <input
                        type="text"
                        value={citizenName}
                        onChange={(e) => setCitizenName(e.target.value)}
                        placeholder="e.g. Citizen User"
                        className="w-full py-2 px-3 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Contact Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        value={citizenPhone}
                        onChange={(e) => setCitizenPhone(e.target.value)}
                        placeholder="Optional contact"
                        className="w-full py-2 px-3 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Summary preview */}
                  <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Hospital:</span>
                      <span className="font-semibold text-slate-800">
                        {HOSPITALS_DATA.find((h) => h.id === selectedHospitalId)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Category:</span>
                      <span className="font-semibold text-[#087E83]">{category}</span>
                    </div>
                  </div>

                  {/* Declaration Checkbox */}
                  <div className="flex items-start gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="consent-check"
                      checked={consentAccepted}
                      onChange={(e) => setConsentAccepted(e.target.checked)}
                      className="mt-0.5 rounded text-[#087E83] focus:ring-[#087E83]"
                    />
                    <label htmlFor="consent-check" className="text-xs text-slate-600 leading-snug">
                      I understand that this is an independent civic project demonstration form and does not replace the official Karnataka Janaspandana / iPGRS portal.
                    </label>
                  </div>
                </div>
              )}

              {/* Form Navigation Buttons */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="px-4 min-h-[44px] bg-white border border-slate-200 text-[#102A43] text-xs sm:text-sm font-semibold rounded-[12px] hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="px-5 min-h-[44px] bg-[#087E83] hover:bg-[#066569] text-white text-xs sm:text-sm font-semibold rounded-[12px] flex items-center gap-1.5 cursor-pointer ml-auto"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-5 min-h-[44px] bg-[#087E83] hover:bg-[#066569] text-white text-xs sm:text-sm font-bold rounded-[12px] shadow-xs flex items-center gap-2 cursor-pointer ml-auto"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Generate Demo Reference ID</span>
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
