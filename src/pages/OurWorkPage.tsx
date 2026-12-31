import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PageId } from '../types';
import { PHOTOS } from '../data/trustData';
import { SmartImage } from '../components/SmartImage';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface OurWorkPageProps {
  onNavigate: (page: PageId) => void;
}

export const OurWorkPage: React.FC<OurWorkPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const tr = getTranslations(language);
  const t = tr.ourWork;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* Hero Header */}
      <section className="bg-[#2D3250] text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs text-gray-300 mb-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-white cursor-pointer"
            >
              {tr.common.home}
            </button>
            <span className="mx-1.5">/</span>
            <span className="text-white font-medium">{tr.common.ourWork}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] max-w-2xl">
            {t.heroTitle}
          </h1>
          <p className="mt-4 text-sm text-gray-200 max-w-xl leading-relaxed">{t.heroDesc}</p>

          {/* Anchor Pills */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => scrollTo('pillar-women')}
              className="bg-white text-[#1E2238] text-[11px] font-semibold px-3.5 py-1.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {t.pills.women}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('pillar-health')}
              className="bg-[#C8282D] text-white text-[11px] font-semibold px-3.5 py-1.5 rounded-full hover:bg-[#A81F23] transition-colors cursor-pointer"
            >
              {t.pills.health}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('pillar-youth')}
              className="bg-white text-[#1E2238] text-[11px] font-semibold px-3.5 py-1.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {t.pills.youth}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('pillar-medical')}
              className="bg-white text-[#1E2238] text-[11px] font-semibold px-3.5 py-1.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {t.pills.medical}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('pillar-water')}
              className="bg-white text-[#1E2238] text-[11px] font-semibold px-3.5 py-1.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {t.pills.water}
            </button>
          </div>
        </div>
      </section>

      {/* Pillar 01: Women's Empowerment */}
      <section id="pillar-women" className="bg-[#FDECEF] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="inline-block bg-[#C8282D] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-3">
                {t.p1Badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2238] mb-3">{t.p1Title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">{t.p1Desc}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 border border-red-100 shadow-xs">
                  <h3 className="font-sans font-bold text-xs text-[#1E2238] mb-1">
                    {t.p1Card1Title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{t.p1Card1Desc}</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-red-100 shadow-xs">
                  <h3 className="font-sans font-bold text-xs text-[#1E2238] mb-1">
                    {t.p1Card2Title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{t.p1Card2Desc}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <SmartImage
                src={PHOTOS.tailoring}
                alt={t.p1Card1Title}
                className="w-full h-56 sm:h-64 object-cover rounded-2xl shadow-sm"
              />
              <SmartImage
                src={PHOTOS.shgCircle}
                alt={t.p1Card2Title}
                className="w-full h-56 sm:h-64 object-cover rounded-2xl shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 02: Women's Health & Survivor Care */}
      <section id="pillar-health" className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <SmartImage
                src={PHOTOS.womensHealth}
                alt={t.p2Title}
                className="w-full h-64 sm:h-72 object-cover rounded-2xl shadow-sm"
              />
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#C8282D] text-white rounded-2xl p-8 shadow-sm">
                <span className="inline-block bg-white text-[#C8282D] text-[11px] font-semibold px-3 py-1 rounded-full mb-4">
                  {t.p2Badge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">{t.p2Title}</h2>
                <p className="text-sm text-red-50 leading-relaxed mb-6">{t.p2Desc}</p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('crowdfunding')}
                    className="bg-white hover:bg-gray-100 text-[#C8282D] text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.p2Btn1}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="bg-[#2D3250] hover:bg-[#1E2238] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.p2Btn2}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 03: Youth Development */}
      <section id="pillar-youth" className="bg-[#FFF2E6] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="inline-block bg-[#C85A17] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-3">
                {t.p3Badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2238] mb-3">{t.p3Title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">{t.p3Desc}</p>
              <ul className="space-y-2.5 text-xs text-gray-700">
                {t.p3Bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C85A17] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <SmartImage
                src={PHOTOS.learningCentre}
                alt={t.p3Title}
                className="w-full h-56 sm:h-64 object-cover rounded-2xl shadow-sm"
              />
              <SmartImage
                src={PHOTOS.youthStudent}
                alt={t.p3Badge}
                className="w-full h-56 sm:h-64 object-cover rounded-2xl shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 04: Free Medical Camps */}
      <section id="pillar-medical" className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <SmartImage
                src={PHOTOS.medicalCamp}
                alt={t.p4Title}
                className="w-full h-64 sm:h-72 object-cover rounded-2xl shadow-sm"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block bg-[#007B83] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-3">
                {t.p4Badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2238] mb-3">{t.p4Title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">{t.p4Desc}</p>
              <div className="bg-[#007B83] text-white rounded-xl p-5 shadow-xs">
                <h3 className="font-sans font-bold text-sm mb-1">{t.p4BoxTitle}</h3>
                <p className="text-xs text-teal-50 leading-relaxed">{t.p4BoxDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 05: Water Bodies Restoration */}
      <section id="pillar-water" className="bg-[#F7F8FA] py-14 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="inline-block bg-white border border-gray-200 text-[#1E2238] text-[11px] font-semibold px-3 py-1 rounded-full mb-3">
                {t.p5Badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2238] mb-3">{t.p5Title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">{t.p5Desc}</p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="bg-[#2D3250] hover:bg-[#2D3250] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  {t.p5Btn1}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('crowdfunding')}
                  className="bg-white hover:bg-gray-50 text-[#1E2238] border border-gray-300 text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  {t.p5Btn2}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SmartImage
                src={PHOTOS.lakeRestoration}
                alt={t.p5Title}
                className="w-full h-64 sm:h-72 object-cover rounded-2xl shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
