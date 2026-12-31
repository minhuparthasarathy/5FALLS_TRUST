import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { UPDATE_ITEMS } from '../data/trustData';
import { SmartImage } from '../components/SmartImage';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface UpdatesPageProps {
  onNavigate: (page: PageId) => void;
}

const FILTER_KEYS = [
  'All Updates',
  "Women's Empowerment",
  'Youth & Education',
  'Healthcare',
  'Water & Environment',
] as const;

export const UpdatesPage: React.FC<UpdatesPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const tr = getTranslations(language);
  const t = tr.updates;

  const [activeFilterIndex, setActiveFilterIndex] = useState<number>(0);
  const activeKey = FILTER_KEYS[activeFilterIndex];

  const indexedItems = UPDATE_ITEMS.map((item, idx) => ({ item, loc: t.items[idx] }));
  const filtered =
    activeKey === 'All Updates'
      ? indexedItems
      : indexedItems.filter(
          ({ item }) =>
            item.category === activeKey ||
            (activeKey === "Women's Empowerment" && item.category === "Women's Health")
        );

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#E6F5F3] py-12 md:py-16">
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
            <span className="text-[#1E2238] font-medium">{tr.common.updates}</span>
          </div>

          <span className="inline-block bg-[#007B83] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-4">
            {t.badge}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1E2238] leading-[1.15] max-w-2xl">
            {t.heroTitle}
          </h1>
          <p className="mt-4 text-sm text-gray-600 max-w-xl leading-relaxed">{t.heroDesc}</p>

          {/* Filter Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {t.filters.map((label, idx) => {
              const isActive = activeFilterIndex === idx;
              return (
                <button
                  key={FILTER_KEYS[idx]}
                  type="button"
                  onClick={() => setActiveFilterIndex(idx)}
                  className={`text-[11px] font-semibold px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#2D3250] text-white'
                      : 'bg-white text-[#374151] border border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map(({ item, loc }) => (
              <article
                key={item.id}
                className={`${item.tintBg} rounded-2xl overflow-hidden border border-gray-200/70 shadow-xs flex flex-col`}
              >
                <SmartImage
                  src={item.image}
                  alt={loc.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`${item.badgeBg} text-[10px] font-semibold px-2.5 py-1 rounded-full`}
                      >
                        {loc.category}
                      </span>
                      <span className="text-[11px] text-gray-500">{loc.date}</span>
                    </div>
                    <h2 className="text-lg font-bold text-[#1E2238] leading-snug mb-2">
                      {loc.title}
                    </h2>
                    <p className="text-xs text-gray-600 leading-relaxed mb-5">{loc.summary}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(item.targetPage)}
                    className={`${item.linkColor} text-xs font-semibold inline-flex items-center gap-1.5 hover:underline cursor-pointer`}
                  >
                    <span>{loc.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
