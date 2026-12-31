import React, { useState } from 'react';
import { X } from 'lucide-react';
import { GalleryItem, PageId } from '../types';
import { GALLERY_ITEMS } from '../data/trustData';
import { SmartImage } from '../components/SmartImage';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

const FILTER_KEYS = [
  'All Photos',
  "Women's Empowerment",
  'Youth & Learning',
  'Healthcare',
  'Community & Lakes',
] as const;

const CATEGORY_STYLES: Record<GalleryItem['category'], { bg: string; labelColor: string }> = {
  "Women's Empowerment": { bg: 'bg-[#FDECEF]', labelColor: 'text-[#C8282D]' },
  'Youth & Learning': { bg: 'bg-[#FFF2E6]', labelColor: 'text-[#C85A17]' },
  Healthcare: { bg: 'bg-[#E6F5F3]', labelColor: 'text-[#007B83]' },
  'Community & Lakes': { bg: 'bg-[#F3F0FA]', labelColor: 'text-[#2D3250]' },
};

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const tr = getTranslations(language);
  const t = tr.gallery;

  const [activeFilterIndex, setActiveFilterIndex] = useState<number>(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeKey = FILTER_KEYS[activeFilterIndex];
  const indexedItems = GALLERY_ITEMS.map((item, idx) => ({ item, idx, loc: t.items[idx] }));
  const filtered =
    activeKey === 'All Photos'
      ? indexedItems
      : indexedItems.filter(({ item }) => item.category === activeKey);

  const selectedEntry = selectedIndex !== null ? indexedItems[selectedIndex] : null;

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#FDECEF] py-12 md:py-16">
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
            <span className="text-[#1E2238] font-medium">{tr.common.gallery}</span>
          </div>

          <span className="inline-block bg-[#C8282D] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-4">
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

      {/* Photo Grid */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(({ item, idx, loc }) => {
              const style = CATEGORY_STYLES[item.category];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`${style.bg} rounded-2xl overflow-hidden border border-gray-200/70 shadow-xs hover:shadow-md transition-shadow text-left cursor-pointer group`}
                >
                  <div className="overflow-hidden">
                    <SmartImage
                      src={item.image}
                      alt={loc.title}
                      className="w-full h-52 object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div
                      className={`text-[10px] font-bold uppercase tracking-wider ${style.labelColor} mb-1`}
                    >
                      {loc.category}
                    </div>
                    <h2 className="text-sm font-bold text-[#1E2238]">{loc.title}</h2>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedEntry && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="bg-white rounded-2xl overflow-hidden max-w-3xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <SmartImage
                src={selectedEntry.item.image}
                alt={selectedEntry.loc.title}
                className="w-full max-h-[70vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                aria-label={tr.common.close}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#C8282D]">
                  {selectedEntry.loc.category}
                </div>
                <h3 className="text-lg font-bold text-[#1E2238] mt-0.5">
                  {selectedEntry.loc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="text-xs font-semibold text-gray-600 hover:text-[#1E2238] px-3 py-1.5 rounded-lg border border-gray-200 cursor-pointer"
              >
                {tr.common.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
