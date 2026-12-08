import React from 'react';
import { 
  Building2, 
  Stethoscope, 
  Droplet, 
  FileText, 
  ClipboardCheck, 
  ArrowRight 
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { APP_IMAGES } from '../data/images';
import { SafeImage, ImageFallbackKind } from './SafeImage';

interface QuickServicesGridProps {
  language: Language;
  onSelectService: (serviceId: string) => void;
}

export const QuickServicesGrid: React.FC<QuickServicesGridProps> = ({
  language,
  onSelectService
}) => {
  const t = TRANSLATIONS[language];

  const services: Array<{
    id: string;
    title: string;
    desc: string;
    btnText: string;
    icon: React.ComponentType<{ className?: string }>;
    image: string;
    imageAlt: string;
    fallbackKind: ImageFallbackKind;
    spanClass: string;
  }> = [
    {
      id: 'hospitals',
      title: t.service1Title,
      desc: t.service1Desc,
      btnText: t.service1Btn,
      icon: Building2,
      image: APP_IMAGES.hospitalExterior,
      imageAlt: 'Karnataka government hospital building exterior',
      fallbackKind: 'hospital',
      spanClass: 'lg:col-span-2'
    },
    {
      id: 'doctors',
      title: t.service2Title,
      desc: t.service2Desc,
      btnText: t.service2Btn,
      icon: Stethoscope,
      image: APP_IMAGES.doctorConsultation,
      imageAlt: 'Government hospital doctor consultation room',
      fallbackKind: 'doctor',
      spanClass: 'lg:col-span-2'
    },
    {
      id: 'blood-banks',
      title: t.service3Title,
      desc: t.service3Desc,
      btnText: t.service3Btn,
      icon: Droplet,
      image: APP_IMAGES.bloodBank,
      imageAlt: 'Licensed hospital blood bank storage and testing unit',
      fallbackKind: 'blood',
      spanClass: 'lg:col-span-2'
    },
    {
      id: 'complaints',
      title: t.service4Title,
      desc: t.service4Desc,
      btnText: t.service4Btn,
      icon: FileText,
      image: APP_IMAGES.hospitalHelpdesk,
      imageAlt: 'Hospital citizen helpdesk and grievance assistance counter',
      fallbackKind: 'complaint',
      spanClass: 'lg:col-span-3'
    },
    {
      id: 'applications',
      title: t.service5Title,
      desc: t.service5Desc,
      btnText: t.service5Btn,
      icon: ClipboardCheck,
      image: APP_IMAGES.hospitalReception,
      imageAlt: 'Public hospital reception and patient registration desk',
      fallbackKind: 'registration',
      spanClass: 'md:col-span-2 lg:col-span-3'
    }
  ];

  return (
    <section className="py-8 sm:py-12 bg-[#F2F6F9] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8">
          <div className="text-xs font-semibold text-[#087E83] tracking-wide mb-1">
            {t.servicesSectionKicker}
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102A43]">
            {t.servicesTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {t.servicesSubtitle}
          </p>
        </div>

        {/* 5 Large Photo Cards — Balanced 3 + 2 desktop grid with zero empty gaps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className={`bg-white rounded-[12px] border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-[#087E83] transition-all duration-200 flex flex-col justify-between group animate-fade-in ${service.spanClass}`}
              >
                <div>
                  {/* Relevant Photo on Top */}
                  <div className="h-40 sm:h-44 w-full overflow-hidden bg-[#102A43]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackKind={service.fallbackKind}
                      fallbackLabel={service.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-[12px] bg-[#DCEFE8] text-[#087E83] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-[#102A43] truncate min-w-0 flex-1">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-sm text-slate-600 leading-snug line-clamp-2">
                      {service.desc}
                    </p>
                  </div>
                </div>

                {/* Card Action Button (>= 44px height) */}
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1">
                  <button
                    onClick={() => onSelectService(service.id)}
                    className="w-full min-h-[44px] px-4 bg-[#F2F6F9] hover:bg-[#087E83] text-[#102A43] hover:text-white border border-slate-200 hover:border-[#087E83] rounded-[12px] text-sm font-semibold transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>{service.btnText}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
