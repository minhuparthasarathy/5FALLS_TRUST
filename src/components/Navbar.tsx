import React, { useState } from 'react';
import { HeartHandshake, Menu, X } from 'lucide-react';
import { Language, PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const NAV_ITEMS: { id: PageId; label: string; taLabel: string }[] = [
  { id: 'home', label: 'Home', taLabel: 'முகப்பு' },
  { id: 'about', label: 'About', taLabel: 'எங்களைப் பற்றி' },
  { id: 'our-work', label: 'Our Work', taLabel: 'எங்கள் பணிகள்' },
  { id: 'our-journey', label: 'Our Journey', taLabel: 'எங்கள் பயணம்' },
  { id: 'leadership', label: 'Leadership', taLabel: 'தலைமை' },
  { id: 'updates', label: 'Updates', taLabel: 'செய்திகள்' },
  { id: 'gallery', label: 'Gallery', taLabel: 'படத்தொகுப்பு' },
  { id: 'crowdfunding', label: 'Crowdfunding', taLabel: 'நிதி உதவி' },
  { id: 'contact', label: 'Contact', taLabel: 'தொடர்பு' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  language,
  onLanguageChange,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center text-left shrink-0 cursor-pointer"
        >
          <img
            src="/logo.png"
            alt="5FALLS — Five Falls Women's Welfare Trust"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-[#C8282D] font-semibold'
                    : 'text-[#374151] hover:text-[#C8282D]'
                }`}
              >
                {language === 'ta' ? item.taLabel : item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C8282D] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {/* Language Switcher */}
          <div className="flex items-center bg-[#F3F4F6] rounded-full p-0.5 border border-gray-200/80 text-xs">
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1 rounded-full font-medium transition-all cursor-pointer ${
                language === 'en'
                  ? 'bg-[#2D3250] text-white shadow-xs'
                  : 'text-gray-600 hover:text-[#1E2238]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ta')}
              className={`px-2.5 py-1 rounded-full font-medium transition-all cursor-pointer ${
                language === 'ta'
                  ? 'bg-[#2D3250] text-white shadow-xs'
                  : 'text-gray-600 hover:text-[#1E2238]'
              }`}
            >
              தமிழ்
            </button>
          </div>

          {/* Donate CTA */}
          <button
            type="button"
            onClick={() => handleNav('crowdfunding')}
            className="bg-[#C8282D] hover:bg-[#A82024] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>{language === 'ta' ? 'நன்கொடை' : 'Donate'}</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-left px-3 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                    isActive
                      ? 'bg-[#FDECEF] text-[#C8282D] font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {language === 'ta' ? item.taLabel : item.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center bg-[#F3F4F6] rounded-full p-0.5 border border-gray-200 text-xs">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1 rounded-full font-medium cursor-pointer ${
                  language === 'en' ? 'bg-[#2D3250] text-white' : 'text-gray-600'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('ta')}
                className={`px-2.5 py-1 rounded-full font-medium cursor-pointer ${
                  language === 'ta' ? 'bg-[#2D3250] text-white' : 'text-gray-600'
                }`}
              >
                தமிழ்
              </button>
            </div>
            <button
              type="button"
              onClick={() => handleNav('crowdfunding')}
              className="bg-[#C8282D] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Donate</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
