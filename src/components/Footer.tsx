import React from 'react';
import { PageId } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const t = getTranslations(language).footer;

  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1E2238] text-gray-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Col 1: Brand */}
          <div>
            <div className="inline-flex items-center bg-white rounded-lg px-2.5 py-1.5">
              <img
                src="/logo.png"
                alt="5FALLS — Five Falls Women's Welfare Trust"
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-xs leading-relaxed text-gray-300/90 mt-4 max-w-[260px]">
              {t.description}
            </p>
            <div className="mt-4">
              <span className="inline-block bg-[#007B83] text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                {t.yearsBadge}
              </span>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{t.quickNavTitle}</h4>
            <ul className="space-y-2 text-xs text-gray-300/90">
              <li>
                <button
                  type="button"
                  onClick={() => go('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.quickNav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.quickNav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('our-journey')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.quickNav.journey}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('leadership')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.quickNav.leadership}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('updates')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.quickNav.updates}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('gallery')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.quickNav.gallery}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('crowdfunding')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.quickNav.crowdfunding}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Major Initiatives */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{t.initiativesTitle}</h4>
            <ul className="space-y-2 text-xs text-gray-300/90">
              {t.initiatives.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => go('our-work')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Member Access */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{t.contactTitle}</h4>
            <ul className="space-y-2 text-xs text-gray-300/90">
              <li>{t.address}</li>
              <li>{t.phone}</li>
              <li>{t.email}</li>
              <li>{t.whatsapp}</li>
            </ul>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-white">
              <button
                type="button"
                onClick={() => go('contact')}
                className="hover:underline cursor-pointer"
              >
                {t.contactUs}
              </button>
              <span className="text-gray-500">•</span>
              <button
                type="button"
                onClick={() => go('contact')}
                className="hover:underline cursor-pointer"
              >
                {t.memberPortal}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 gap-3">
          <p>{t.copyright}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => go('about')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.privacyPolicy}
            </button>
            <button
              type="button"
              onClick={() => go('updates')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.communityUpdates}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
