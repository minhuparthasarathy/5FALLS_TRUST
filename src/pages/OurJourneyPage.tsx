import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { PHOTOS } from '../data/trustData';
import { SmartImage } from '../components/SmartImage';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface OurJourneyPageProps {
  onNavigate: (page: PageId) => void;
}

export const OurJourneyPage: React.FC<OurJourneyPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const tr = getTranslations(language);
  const t = tr.ourJourney;

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#F3F0FA] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs text-gray-500 mb-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#1E2238] cursor-pointer"
            >
              {tr.common.home}
            </button>
            <span className="mx-1.5">/</span>
            <span className="text-[#1E2238] font-medium">{tr.common.ourJourney}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block bg-[#2D3250] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-4">
                {t.badge}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1E2238] leading-[1.15]">
                {t.heroTitle}
              </h1>
              <p className="mt-4 text-sm sm:text-[15px] text-gray-600 leading-relaxed max-w-xl">
                {t.heroDesc}
              </p>
            </div>

            <div className="lg:col-span-5">
              <SmartImage
                src={PHOTOS.saplingDrive}
                alt={t.heroTitle}
                className="w-full h-56 sm:h-64 object-cover rounded-2xl shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Vertical Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative space-y-10">
            {/* Center Vertical Line */}
            <div className="hidden md:block absolute left-1/2 top-2 bottom-2 w-px bg-gray-200 -translate-x-1/2" />

            {/* 1 - Left */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="bg-[#2D3250] text-white rounded-2xl p-6 shadow-sm md:mr-6">
                <span className="inline-block bg-white text-[#2D3250] text-[11px] font-bold px-3 py-1 rounded-full mb-3">
                  {t.milestones[0].badge}
                </span>
                <h3 className="text-lg font-bold mb-2">{t.milestones[0].title}</h3>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                  {t.milestones[0].desc}
                </p>
              </div>
              <div className="hidden md:block" />
            </div>

            {/* 2 - Right */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="hidden md:block" />
              <div className="bg-[#FDECEF] rounded-2xl p-6 border border-red-100 shadow-xs md:ml-6">
                <span className="inline-block bg-[#C8282D] text-white text-[11px] font-bold px-3 py-1 rounded-full mb-3">
                  {t.milestones[1].badge}
                </span>
                <h3 className="text-lg font-bold text-[#1E2238] mb-3">{t.milestones[1].title}</h3>
                <SmartImage
                  src={PHOTOS.shgCircle}
                  alt={t.milestones[1].title}
                  className="w-full h-40 object-cover rounded-xl mb-3"
                />
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {t.milestones[1].desc}
                </p>
              </div>
            </div>

            {/* 3 - Left */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="bg-[#FFF2E6] rounded-2xl p-6 border border-orange-100 shadow-xs md:mr-6">
                <span className="inline-block bg-[#C85A17] text-white text-[11px] font-bold px-3 py-1 rounded-full mb-3">
                  {t.milestones[2].badge}
                </span>
                <h3 className="text-lg font-bold text-[#1E2238] mb-2">{t.milestones[2].title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {t.milestones[2].desc}
                </p>
              </div>
              <div className="hidden md:block" />
            </div>

            {/* 4 - Right */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="hidden md:block" />
              <div className="bg-[#007B83] text-white rounded-2xl p-6 shadow-sm md:ml-6">
                <span className="inline-block bg-white text-[#007B83] text-[11px] font-bold px-3 py-1 rounded-full mb-3">
                  {t.milestones[3].badge}
                </span>
                <h3 className="text-lg font-bold mb-2">{t.milestones[3].title}</h3>
                <p className="text-xs sm:text-sm text-teal-50 leading-relaxed">
                  {t.milestones[3].desc}
                </p>
              </div>
            </div>

            {/* 5 - Left */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="bg-[#F3F0FA] rounded-2xl p-6 border border-blue-100 shadow-xs md:mr-6">
                <span className="inline-block bg-white border border-blue-200 text-[#1E2238] text-[11px] font-bold px-3 py-1 rounded-full mb-3">
                  {t.milestones[4].badge}
                </span>
                <h3 className="text-lg font-bold text-[#1E2238] mb-3">{t.milestones[4].title}</h3>
                <SmartImage
                  src={PHOTOS.lakeRestoration}
                  alt={t.milestones[4].title}
                  className="w-full h-40 object-cover rounded-xl mb-3"
                />
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {t.milestones[4].desc}
                </p>
              </div>
              <div className="hidden md:block" />
            </div>

            {/* 6 - Right */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="hidden md:block" />
              <div className="bg-[#C8282D] text-white rounded-2xl p-6 shadow-sm md:ml-6">
                <span className="inline-block bg-white text-[#C8282D] text-[11px] font-bold px-3 py-1 rounded-full mb-3">
                  {t.milestones[5].badge}
                </span>
                <h3 className="text-lg font-bold mb-2">{t.milestones[5].title}</h3>
                <p className="text-xs sm:text-sm text-red-50 leading-relaxed mb-5">
                  {t.milestones[5].desc}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('crowdfunding')}
                  className="bg-white hover:bg-gray-100 text-[#C8282D] text-xs font-semibold px-4 py-2 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>{t.milestones[5].cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
