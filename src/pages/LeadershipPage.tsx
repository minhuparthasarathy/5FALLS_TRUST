import React from 'react';
import { PageId } from '../types';
import { PHOTOS, TRUSTEES } from '../data/trustData';
import { SmartImage } from '../components/SmartImage';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface LeadershipPageProps {
  onNavigate: (page: PageId) => void;
}

export const LeadershipPage: React.FC<LeadershipPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const tr = getTranslations(language);
  const t = tr.leadership;

  return (
    <div>
      {/* Hero */}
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
            <span className="text-white font-medium">{tr.common.leadership}</span>
          </div>

          <span className="inline-block bg-[#C8282D] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-4">
            {t.badge}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15]">
            {t.heroTitle}
          </h1>
          <p className="mt-4 text-sm text-gray-200 max-w-2xl leading-relaxed">{t.heroDesc}</p>
        </div>
      </section>

      {/* Trustees Grid */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TRUSTEES.map((trustee, idx) => {
              const loc = t.trustees[idx];
              return (
                <div
                  key={trustee.id}
                  className={`${trustee.cardBg} rounded-2xl overflow-hidden border border-gray-200/60 shadow-xs flex flex-col`}
                >
                  <SmartImage
                    src={trustee.image}
                    alt={loc.name}
                    className="w-full h-72 object-cover object-top"
                  />
                  <div className="p-6 flex-1">
                    <span
                      className={`inline-block ${trustee.badgeBg} ${trustee.badgeText} text-[11px] font-semibold px-3 py-1 rounded-full mb-3`}
                    >
                      {loc.role}
                    </span>
                    <h2 className="text-lg font-bold text-[#1E2238] mb-2">{loc.name}</h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{loc.bio}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grassroots Strength */}
      <section className="py-14 bg-[#FFF2E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="inline-block bg-[#C85A17] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-3">
                {t.grassrootsBadge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2238] mb-3">
                {t.grassrootsTitle}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">{t.grassrootsDesc}</p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="bg-[#2D3250] hover:bg-[#2D3250] text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  {t.volunteerBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="bg-white hover:bg-gray-50 text-[#1E2238] border border-gray-300 text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  {t.aboutBtn}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SmartImage
                src={PHOTOS.shgCircle}
                alt={t.grassrootsTitle}
                className="w-full h-64 sm:h-72 object-cover rounded-2xl shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
