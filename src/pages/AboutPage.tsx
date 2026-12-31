import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Eye,
  GraduationCap,
  Heart,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PageId } from '../types';
import { PHOTOS } from '../data/trustData';
import { SmartImage } from '../components/SmartImage';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const tr = getTranslations(language);
  const t = tr.about;

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#2D3250] text-white overflow-hidden">
        <SmartImage
          src={PHOTOS.heroCommunity}
          alt="5FALLS community gathering"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E2238]/95 via-[#2D3250]/85 to-[#1E2238]/75" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="text-xs text-gray-300 mb-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-white cursor-pointer"
            >
              {tr.common.home}
            </button>
            <span className="mx-1.5">/</span>
            <span className="text-white font-medium">{tr.common.about}</span>
          </div>

          <span className="inline-block bg-[#C8282D] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-4">
            {t.badge}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.15] max-w-2xl">
            {t.heroTitleLine1}
            <br />
            {t.heroTitleLine2}
          </h1>

          <p className="mt-4 text-sm sm:text-[15px] text-gray-200 max-w-xl leading-relaxed">
            {t.heroDesc}
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="text-[11px] font-bold tracking-wider uppercase text-[#C8282D] mb-2">
                {t.whoEyebrow}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2238] leading-snug mb-4">
                {t.whoTitle}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{t.whoP1}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-7">{t.whoP2}</p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('our-work')}
                  className="bg-[#2D3250] hover:bg-[#2D3250] text-white text-xs font-semibold px-5 py-2.5 rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{t.exploreWork}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('our-journey')}
                  className="bg-white hover:bg-gray-50 text-[#1E2238] border border-gray-300 text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  {t.readJourney}
                </button>
              </div>
            </div>

            {/* Right Image Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FDECEF] rounded-2xl overflow-hidden border border-red-100/80 shadow-xs">
                <SmartImage
                  src={PHOTOS.tailoring}
                  alt={t.card1Title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-sans font-bold text-sm text-[#1E2238]">{t.card1Title}</h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{t.card1Desc}</p>
                </div>
              </div>

              <div className="bg-[#E6F5F3] rounded-2xl overflow-hidden border border-teal-100/80 shadow-xs">
                <SmartImage
                  src={PHOTOS.medicalCamp}
                  alt={t.card2Title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-sans font-bold text-sm text-[#1E2238]">{t.card2Title}</h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{t.card2Desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-6 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mission */}
            <div className="bg-[#2D3250] text-white rounded-2xl p-8 shadow-sm">
              <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center mb-5">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.missionTitle}</h3>
              <p className="text-sm text-gray-200 leading-relaxed">{t.missionDesc}</p>
            </div>

            {/* Vision */}
            <div className="bg-[#007B83] text-white rounded-2xl p-8 shadow-sm">
              <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center mb-5">
                <Eye className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.visionTitle}</h3>
              <p className="text-sm text-teal-50 leading-relaxed">{t.visionDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-[11px] font-bold tracking-wider uppercase text-[#007B83] mb-1.5">
            {t.valuesEyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2238] mb-7">{t.valuesTitle}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-[#FDECEF] rounded-2xl p-6 border border-red-100/70">
              <Heart className="w-5 h-5 text-[#C8282D] mb-4" />
              <h3 className="font-sans font-bold text-sm text-[#1E2238] mb-2">
                {t.values[0].title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{t.values[0].desc}</p>
            </div>

            <div className="bg-[#FFF2E6] rounded-2xl p-6 border border-orange-100/70">
              <GraduationCap className="w-5 h-5 text-[#C85A17] mb-4" />
              <h3 className="font-sans font-bold text-sm text-[#1E2238] mb-2">
                {t.values[1].title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{t.values[1].desc}</p>
            </div>

            <div className="bg-[#E6F5F3] rounded-2xl p-6 border border-teal-100/70">
              <ShieldCheck className="w-5 h-5 text-[#007B83] mb-4" />
              <h3 className="font-sans font-bold text-sm text-[#1E2238] mb-2">
                {t.values[2].title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{t.values[2].desc}</p>
            </div>

            <div className="bg-[#F3F0FA] rounded-2xl p-6 border border-indigo-100/70">
              <Users className="w-5 h-5 text-[#2D3250] mb-4" />
              <h3 className="font-sans font-bold text-sm text-[#1E2238] mb-2">
                {t.values[3].title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{t.values[3].desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Accountability & Walk With Us */}
      <section className="py-14 bg-[#F7F8FA] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#1E2238] mb-3">{t.accountabilityTitle}</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-2xl">
                {t.accountabilityDesc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 border border-gray-200/80 shadow-xs">
                  <div className="text-[11px] text-gray-500 font-medium">{t.regLabel}</div>
                  <div className="text-xs font-semibold text-[#1E2238] mt-1">{t.regValue}</div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-200/80 shadow-xs">
                  <div className="text-[11px] text-gray-500 font-medium">{t.taxLabel}</div>
                  <div className="text-xs font-semibold text-[#1E2238] mt-1">{t.taxValue}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#C8282D] text-white rounded-2xl p-7 shadow-sm">
                <h3 className="text-lg font-bold mb-2">{t.walkTitle}</h3>
                <p className="text-xs sm:text-sm text-red-50 leading-relaxed mb-5">{t.walkDesc}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('leadership')}
                    className="bg-white hover:bg-gray-100 text-[#C8282D] text-xs font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.meetLeadership}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('crowdfunding')}
                    className="bg-[#2D3250] hover:bg-[#1E2238] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.supportCause}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
