import React, { useState } from 'react';
import { CheckCircle2, Mail, Map, MapPin, MessageSquare, Phone } from 'lucide-react';
import { PageId } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const tr = getTranslations(language);
  const t = tr.contact;

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedTopic = t.helpOptions[topicIndex] ?? t.helpOptions[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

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
            <span className="text-white font-medium">{tr.common.contact}</span>
          </div>

          <span className="inline-block bg-[#007B83] text-white text-[11px] font-semibold px-3 py-1 rounded-full mb-4">
            {t.badge}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] max-w-2xl">
            {t.heroTitle}
          </h1>
          <p className="mt-4 text-sm text-gray-200 max-w-xl leading-relaxed">{t.heroDesc}</p>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#E6F5F3] rounded-2xl p-7 border border-teal-100">
                <h2 className="text-lg font-bold text-[#1E2238] mb-5">{t.officeTitle}</h2>
                <ul className="space-y-4 text-xs sm:text-sm text-gray-700">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#007B83] mt-0.5 shrink-0" />
                    <span>{t.address}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#007B83] mt-0.5 shrink-0" />
                    <span>{t.phone}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#007B83] mt-0.5 shrink-0" />
                    <span>{t.email}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageSquare className="w-4 h-4 text-[#007B83] mt-0.5 shrink-0" />
                    <span>{t.whatsapp}</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#F3F0FA] rounded-2xl p-7 border border-indigo-100 text-center">
                <Map className="w-7 h-7 text-[#2D3250] mx-auto mb-2.5" />
                <h3 className="font-sans font-bold text-sm text-[#1E2238]">{t.mapTitle}</h3>
                <p className="text-xs text-gray-500 mt-1">{t.mapPlaceholder}</p>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-7 sm:p-8 border border-gray-200 shadow-xs">
                <h2 className="text-xl font-bold text-[#1E2238] mb-6">{t.formTitle}</h2>

                {submitted ? (
                  <div className="bg-[#E6F5F3] border border-teal-200 rounded-xl p-6 text-center">
                    <CheckCircle2 className="w-8 h-8 text-[#007B83] mx-auto mb-2" />
                    <h3 className="font-sans font-bold text-base text-[#1E2238]">
                      {t.thankYouTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-md mx-auto">
                      {t.thankYouPrefix}{' '}
                      <span className="font-semibold">{selectedTopic}</span>. {t.thankYouSuffix}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setContact('');
                        setMessage('');
                      }}
                      className="mt-4 text-xs font-semibold text-[#007B83] hover:underline cursor-pointer"
                    >
                      {t.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#1E2238] mb-1.5">
                          {t.fullNameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t.fullNamePlaceholder}
                          className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2D3250]/30 focus:border-[#2D3250]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#1E2238] mb-1.5">
                          {t.contactLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder={t.contactPlaceholder}
                          className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2D3250]/30 focus:border-[#2D3250]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E2238] mb-1.5">
                        {t.helpLabel}
                      </label>
                      <select
                        value={topicIndex}
                        onChange={(e) => setTopicIndex(Number(e.target.value))}
                        className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2D3250]/30 focus:border-[#2D3250]"
                      >
                        {t.helpOptions.map((option, idx) => (
                          <option key={option} value={idx}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E2238] mb-1.5">
                        {t.messageLabel}
                      </label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.messagePlaceholder}
                        className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2D3250]/30 focus:border-[#2D3250]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-[#C8282D] hover:bg-[#A81F23] text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                    >
                      {t.submitBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Member & Volunteer Portal Strip */}
      <section className="bg-[#FFF2E6] py-8 border-t border-orange-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-[#1E2238]">{t.portalTitle}</h3>
            <p className="text-xs text-gray-600 mt-1">{t.portalDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="bg-white hover:bg-gray-50 border border-gray-300 text-[#1E2238] text-xs font-semibold px-4 py-2 rounded-lg shrink-0 transition-colors cursor-pointer"
          >
            {t.portalBtn}
          </button>
        </div>
      </section>
    </div>
  );
};
