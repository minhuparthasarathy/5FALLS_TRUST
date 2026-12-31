import React from 'react';
import { ArrowRight, CheckCircle2, Fuel, Package, QrCode } from 'lucide-react';
import { PageId } from '../types';
import { PHOTOS } from '../data/trustData';
import { SmartImage } from '../components/SmartImage';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface CrowdfundingPageProps {
  onNavigate: (page: PageId) => void;
}

export const CrowdfundingPage: React.FC<CrowdfundingPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const tr = getTranslations(language);
  const t = tr.crowdfunding;

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#C8282D] text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs text-red-100 mb-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-white cursor-pointer"
            >
              {tr.common.home}
            </button>
            <span className="mx-1.5">/</span>
            <span className="text-white font-medium">{tr.common.crowdfunding}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block bg-white text-[#C8282D] text-[11px] font-semibold px-3 py-1 rounded-full mb-4">
                {t.badge}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15]">
                {t.heroTitleLine1}
                <br />
                {t.heroTitleLine2}
              </h1>
              <p className="mt-4 text-sm sm:text-[15px] text-red-50 max-w-xl leading-relaxed">
                {t.heroDesc}
              </p>
            </div>

            <div className="lg:col-span-5">
              <SmartImage
                src={PHOTOS.reliefBoxes}
                alt={t.badge}
                className="w-full h-56 sm:h-64 object-cover rounded-2xl shadow-md border border-white/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Support Grid */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left: Monetary Contribution */}
            <div className="lg:col-span-5">
              <div className="bg-[#2D3250] text-white rounded-2xl p-7 h-full flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <QrCode className="w-5 h-5 text-white" />
                    <h2 className="text-xl font-bold">{t.monetaryTitle}</h2>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed mb-6">
                    {t.monetaryDesc}
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 text-center text-[#1E2238]">
                  <div className="bg-[#F3F0FA] rounded-xl w-44 h-44 mx-auto flex flex-col items-center justify-center p-4 mb-4 border border-indigo-100">
                    <QrCode className="w-10 h-10 text-[#2D3250] mb-2" />
                    <span className="text-[11px] font-medium text-gray-600 leading-snug">
                      {t.qrPlaceholder}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[#C8282D]">{t.scanText}</div>
                  <div className="text-[11px] text-gray-500 mt-1">{t.upiPlaceholder}</div>
                </div>
              </div>
            </div>

            {/* Right: Fuel Support + Goods & In-Kind */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Petrol & Field Mobility */}
              <div className="bg-[#FFF2E6] rounded-2xl p-7 border border-orange-100 shadow-xs">
                <div className="flex items-center gap-2.5 mb-3">
                  <Fuel className="w-5 h-5 text-[#C85A17]" />
                  <h2 className="text-xl font-bold text-[#1E2238]">{t.fuelTitle}</h2>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">{t.fuelDesc}</p>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="bg-[#C85A17] hover:bg-[#B04E12] text-white text-xs font-semibold px-4 py-2.5 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>{t.fuelBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Goods & In-Kind Donations */}
              <div className="bg-[#E6F5F3] rounded-2xl p-7 border border-teal-100 shadow-xs flex-1">
                <div className="flex items-center gap-2.5 mb-3">
                  <Package className="w-5 h-5 text-[#007B83]" />
                  <h2 className="text-xl font-bold text-[#1E2238]">{t.goodsTitle}</h2>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                  {t.goodsDesc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-xs text-gray-700">
                  {t.goodsList.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#007B83] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="bg-[#007B83] hover:bg-[#00656B] text-white text-xs font-semibold px-4 py-2.5 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>{t.goodsBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Receipts Strip */}
      <section className="bg-[#F3F0FA] py-8 border-t border-indigo-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-[#1E2238]">{t.receiptsTitle}</h3>
            <p className="text-xs text-gray-600 mt-1">{t.receiptsDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="bg-[#2D3250] hover:bg-[#2D3250] text-white text-xs font-semibold px-5 py-2.5 rounded-lg shrink-0 transition-colors cursor-pointer"
          >
            {t.receiptsBtn}
          </button>
        </div>
      </section>
    </div>
  );
};
