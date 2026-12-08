import React, { useState } from 'react';
import { 
  PhoneCall, 
  ExternalLink, 
  ShieldCheck, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  AlertOctagon,
  HeartHandshake,
  FileCheck,
  Scale
} from 'lucide-react';
import { Language } from '../types';

interface OfficialGovResourcesSectionProps {
  language: Language;
}

export const OfficialGovResourcesSection: React.FC<OfficialGovResourcesSectionProps> = ({
  language
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const emergencyContacts = [
    { number: '108', title: 'Arogya Kavacha 24x7 Ambulance', desc: 'Free emergency medical response across Karnataka', color: 'bg-rose-600 text-white' },
    { number: '104', title: 'Karnataka Health Info Helpline', desc: 'Free medical advice, hospital enquiry & mental health support', color: 'bg-[#087E83] text-white' },
    { number: '102', title: 'Janani Shishu Suraksha (JSSK)', desc: 'Free transport for pregnant mothers & sick newborns', color: 'bg-amber-600 text-white' },
    { number: '112', title: 'All-in-One National Emergency', desc: 'Integrated emergency police, fire & medical dispatch', color: 'bg-[#102A43] text-white' }
  ];

  const officialPortals = [
    {
      name: 'Department of Health & Family Welfare Karnataka',
      url: 'https://karunadu.karnataka.gov.in/hfw/',
      desc: 'Official state healthcare administrative notifications, schemes & hospital circulars.'
    },
    {
      name: 'Janaspandana / iPGRS Karnataka',
      url: 'https://ipgrs.karnataka.gov.in/',
      desc: 'Integrated Public Grievance Redressal System of Karnataka for official departmental escalations.'
    },
    {
      name: 'Online Registration System (ORS.gov.in)',
      url: 'https://ors.gov.in/',
      desc: 'Book OPD appointment slots online across government medical colleges & teaching hospitals.'
    },
    {
      name: 'CPGRAMS Central Public Grievances',
      url: 'https://pgportal.gov.in/',
      desc: 'National citizen grievance mechanism for centrally supported healthcare schemes.'
    }
  ];

  const faqs = [
    {
      q: 'Is Namma Arogya an official government portal?',
      a: 'Namma Arogya is an independent civic technology student project designed to help citizens find government hospital directories, OPD guidance, blood bank contacts, and official grievance links in Karnataka. It is not affiliated with the Government of Karnataka.'
    },
    {
      q: 'Are government hospital consultations and emergency care free in Karnataka?',
      a: 'Emergency care, primary OPD consultations, and generic medicines under Jan Aushadhi are provided free or at nominal fees in Karnataka PHCs, CHCs, and District Hospitals. Eligible Ayushman Bharat - Arogya Karnataka (AB-ArK) cardholders receive cashless secondary and tertiary treatment per state rules.'
    },
    {
      q: 'How does complaint tracking work with reference IDs?',
      a: 'Submitting a grievance on Namma Arogya generates a local prototype reference ID (e.g. #SC20251024) stored in your browser session for demonstration. For official, enforceable complaints monitored by state authorities, submit directly via Karnataka Janaspandana (ipgrs.karnataka.gov.in).'
    },
    {
      q: 'How can I verify live blood availability before visiting a hospital?',
      a: 'Namma Arogya does not display fabricated blood stock numbers. Use the direct hospital blood bank telephone numbers listed in our directory or visit the official Government of India e-RaktKosh portal (eraktkosh.mohfw.gov.in).'
    }
  ];

  return (
    <section className="py-12 bg-white border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Emergency Helplines Strip */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider mb-2">
              <PhoneCall className="w-3.5 h-3.5" />
              <span>24x7 Government Emergency Helplines</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-[#102A43]">
              Karnataka Health Emergency Contacts
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Toll-free emergency numbers accessible 24 hours from any mobile or landline across Karnataka.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {emergencyContacts.map((contact, idx) => (
              <a
                key={idx}
                href={`tel:${contact.number}`}
                className="bg-[#F2F6F9] hover:bg-[#DCEFE8] rounded-2xl p-5 border border-slate-200/80 transition-all hover:-translate-y-0.5 group block"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xl font-black px-3 py-1 rounded-xl tabular-nums ${contact.color}`}>
                    {contact.number}
                  </span>
                  <PhoneCall className="w-4 h-4 text-slate-400 group-hover:text-[#087E83]" />
                </div>
                <h4 className="text-xs font-bold text-[#102A43] group-hover:text-[#087E83] mt-2">
                  {contact.title}
                </h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                  {contact.desc}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Citizen Healthcare Rights in Karnataka */}
        <div className="bg-[#102A43] text-white rounded-3xl p-6 sm:p-8 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#00D2A0] text-xs font-semibold">
                <Scale className="w-3.5 h-3.5" />
                <span>Citizen Health Charter</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight">
                Your Healthcare Rights in Karnataka Public Hospitals
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                As a citizen visiting a government healthcare facility in Karnataka, you are protected by the State Health Charter.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10">
                <div className="text-xs font-bold text-[#00D2A0] flex items-center gap-1.5 mb-1">
                  <HeartHandshake className="w-4 h-4" />
                  <span>Right to Emergency Care</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  No government hospital may deny immediate stabilization or emergency triage care to any individual.
                </p>
              </div>

              <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10">
                <div className="text-xs font-bold text-[#00D2A0] flex items-center gap-1.5 mb-1">
                  <FileCheck className="w-4 h-4" />
                  <span>Right to Generic Medicines</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Jan Aushadhi generic stores in hospital premises must dispense quality generic medicines at controlled, low costs.
                </p>
              </div>

              <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10">
                <div className="text-xs font-bold text-[#00D2A0] flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Right to Grievance Redressal</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Every citizen has the legal right to file complaints regarding sanitation, delays, or misconduct without fear of reprisal.
                </p>
              </div>

              <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10">
                <div className="text-xs font-bold text-[#00D2A0] flex items-center gap-1.5 mb-1">
                  <AlertOctagon className="w-4 h-4" />
                  <span>Right to Information</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Duty rosters, doctor availability, and fee exemptions under Ayushman Bharat must be visibly displayed at registration.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Official Karnataka Government Integrations & Portals */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#102A43]">
                Official Government Health Resources & Links
              </h3>
              <p className="text-xs text-slate-500">
                Direct external access to verified portals operated by the Government of Karnataka and National Health Authority.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {officialPortals.map((portal, idx) => (
              <a
                key={idx}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-[#F2F6F9] hover:bg-slate-100 border border-slate-200/90 transition-all flex items-start justify-between gap-3 group"
              >
                <div>
                  <h4 className="text-xs font-bold text-[#102A43] group-hover:text-[#087E83] flex items-center gap-1.5">
                    <span>{portal.name}</span>
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {portal.desc}
                  </p>
                  <span className="text-[10px] text-slate-400 font-mono mt-1.5 block">
                    {portal.url.replace('https://', '')}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#087E83] shrink-0 mt-0.5" />
              </a>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-[#F2F6F9] rounded-3xl p-6 sm:p-8 border border-slate-200">
          <div className="max-w-2xl mx-auto text-center mb-6">
            <h3 className="text-xl font-bold text-[#102A43]">Frequently Asked Questions</h3>
            <p className="text-xs text-slate-500 mt-1">Common questions about Namma Arogya and Karnataka public health services</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-[#102A43] hover:text-[#087E83] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#087E83] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
