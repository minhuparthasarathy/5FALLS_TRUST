import { useEffect, useState } from 'react';
import { Language, PageId } from './types';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { OurWorkPage } from './pages/OurWorkPage';
import { OurJourneyPage } from './pages/OurJourneyPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { UpdatesPage } from './pages/UpdatesPage';
import { GalleryPage } from './pages/GalleryPage';
import { CrowdfundingPage } from './pages/CrowdfundingPage';
import { ContactPage } from './pages/ContactPage';

const LANGUAGE_STORAGE_KEY = '5falls_language';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'ta') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('about');
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = language;
  }, [language]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage onNavigate={setCurrentPage} />;
      case 'our-work':
        return <OurWorkPage onNavigate={setCurrentPage} />;
      case 'our-journey':
        return <OurJourneyPage onNavigate={setCurrentPage} />;
      case 'leadership':
        return <LeadershipPage onNavigate={setCurrentPage} />;
      case 'updates':
        return <UpdatesPage onNavigate={setCurrentPage} />;
      case 'gallery':
        return <GalleryPage onNavigate={setCurrentPage} />;
      case 'crowdfunding':
        return <CrowdfundingPage onNavigate={setCurrentPage} />;
      case 'contact':
        return <ContactPage onNavigate={setCurrentPage} />;
      default:
        return <AboutPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <LanguageProvider language={language} setLanguage={setLanguage}>
      <div className="min-h-screen flex flex-col bg-white text-[#1E2238]">
        <Navbar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          language={language}
          onLanguageChange={setLanguage}
        />
        <main className="flex-1">{renderPage()}</main>
        <Footer onNavigate={setCurrentPage} />
      </div>
    </LanguageProvider>
  );
}

export default App;
