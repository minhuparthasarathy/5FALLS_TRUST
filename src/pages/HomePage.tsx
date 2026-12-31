import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import { PageId } from '../types';
import { PHOTOS, UPDATE_ITEMS } from '../data/trustData';
import { SmartImage } from '../components/SmartImage';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const HERO_SLIDE_IMAGES = [
  PHOTOS.learningCentre,
  PHOTOS.medicalCamp,
  PHOTOS.lakeRestoration,
  PHOTOS.tailoring,
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const tr = getTranslations(language);
  const t = tr.home;
  const tUpdates = tr.updates.items;

  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = HERO_SLIDE_IMAGES.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [totalSlides]);

  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % totalSlides);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#1E2238] text-white overflow-hidden min-h-[520px] sm:min-h-[560px] flex items-center">
        {/* Background Slides with Crossfade */}
        {HERO_SLIDE_IMAGES.map((imgSrc, idx) => (
          <SmartImage
            key={imgSrc}
            src={imgSrc}
            alt={t.heroSlides[idx]}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
              idx === activeSlide ? 'opacity-65' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E2238]/90 via-[#1E2238]/65 to-[#1E2238]/30" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          {/* Slide Category Pill */}
          <div className="inline-flex items-center gap-2 bg-white/95 text-[#1E2238] text-[11px] font-semibold px-3.5 py-1.5 rounded-full mb-5 shadow-xs transition-all duration-300">
            <span className="w-2 h-2 rounded-full bg-[#007B83] shrink-0" />
            <span>{t.heroSlides[activeSlide]}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.12] tracking-tight max-w-2xl">
            {t.heroTitleLine1}
            <br />
            {t.heroTitleLine2}
            <br />
            {t.heroTitleLine3}
            <br />
            {t.heroTitleLine4}
          </h1>

          <p className="mt-5 text-sm sm:text-[15px] text-gray-200 max-w-xl leading-relaxed">
            {t.heroDesc}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('our-work')}
              className="bg-white hover:bg-gray-100 text-[#1E2238] text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-lg inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <span>{t.exploreCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('crowdfunding')}
              className="bg-[#C8282D] hover:bg-[#A81F23] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-lg inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>{t.supportMissionCta}</span>
            </button>
          </div>

          {/* Bottom Carousel Controls */}
          <div className="mt-10 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {HERO_SLIDE_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeSlide
                      ? 'w-6 bg-[#C8282D]'
                      : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-[11px] font-bold tracking-wider uppercase text-[#C8282D] mb-1.5">
                {t.eyebrowInitiatives}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2238]">
                {t.headingInitiatives}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('our-work')}
              className="text-xs font-semibold text-[#2D3250] hover:text-[#C8282D] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t.viewAllProgrammes}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <button
              type="button"
              onClick={() => onNavigate('our-work')}
              className="bg-[#FDECEF] rounded-2xl p-6 border border-red-100/80 text-left hover:shadow-sm transition-shadow cursor-pointer"
            >
              <Users className="w-5 h-5 text-[#C8282D] mb-4" />
              <h3 className="font-sans font-bold text-sm text-[#1E2238] mb-1.5">
                {t.pillars[0].title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{t.pillars[0].desc}</p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('our-work')}
              className="bg-[#FFF2E6] rounded-2xl p-6 border border-orange-100/80 text-left hover:shadow-sm transition-shadow cursor-pointer"
            >
              <ShieldCheck className="w-5 h-5 text-[#C85A17] mb-4" />
              <h3 className="font-sans font-bold text-sm text-[#1E2238] mb-1.5">
                {t.pillars[1].title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{t.pillars[1].desc}</p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('our-work')}
              className="bg-[#E6F5F3] rounded-2xl p-6 border border-teal-100/80 text-left hover:shadow-sm transition-shadow cursor-pointer"
            >
              <Stethoscope className="w-5 h-5 text-[#007B83] mb-4" />
              <h3 className="font-sans font-bold text-sm text-[#1E2238] mb-1.5">
                {t.pillars[2].title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{t.pillars[2].desc}</p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('our-work')}
              className="bg-[#F3F0FA] rounded-2xl p-6 border border-indigo-100/80 text-left hover:shadow-sm transition-shadow cursor-pointer"
            >
              <Leaf className="w-5 h-5 text-[#2D3250] mb-4" />
              <h3 className="font-sans font-bold text-sm text-[#1E2238] mb-1.5">
                {t.pillars[3].title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{t.pillars[3].desc}</p>
            </button>
          </div>
        </div>
      </section>

      {/* Recent Updates Preview */}
      <section className="py-14 bg-[#F7F8FA] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-[11px] font-bold tracking-wider uppercase text-[#007B83] mb-1.5">
                {t.eyebrowUpdates}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2238]">
                {t.headingUpdates}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('updates')}
              className="text-xs font-semibold text-[#2D3250] hover:text-[#007B83] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t.allUpdates}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UPDATE_ITEMS.slice(0, 3).map((item, idx) => {
              const loc = tUpdates[idx];
              return (
                <article
                  key={item.id}
                  className={`${item.tintBg} rounded-2xl overflow-hidden border border-gray-200/70 shadow-xs flex flex-col`}
                >
                  <SmartImage
                    src={item.image}
                    alt={loc.title}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span
                        className={`inline-block ${item.badgeBg} text-[10px] font-semibold px-2.5 py-1 rounded-full mb-2.5`}
                      >
                        {loc.category}
                      </span>
                      <h3 className="text-base font-bold text-[#1E2238] mb-2">{loc.title}</h3>
                      <p className="text-xs text-gray-600 leading-relaxed mb-4">{loc.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('updates')}
                      className={`${item.linkColor} text-xs font-semibold inline-flex items-center gap-1.5 hover:underline cursor-pointer`}
                    >
                      <span>{t.readUpdate}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#C8282D] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">{t.ctaTitle}</h2>
              <p className="text-xs sm:text-sm text-red-50 leading-relaxed">{t.ctaDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('crowdfunding')}
              className="bg-white hover:bg-gray-100 text-[#C8282D] text-xs sm:text-sm font-semibold px-5 py-3 rounded-lg inline-flex items-center gap-2 shrink-0 transition-colors cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>{t.ctaButton}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
