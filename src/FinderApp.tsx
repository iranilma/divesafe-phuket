import React, { useState } from 'react';
import { DataProvider, useData } from './context/DataContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { JourneysSection } from './components/JourneysSection';
import { CatalogueSection } from './components/CatalogueSection';
import { DestinationsSection } from './components/DestinationsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { MessageCircle, X } from 'lucide-react';
import { createWhatsAppUrl } from './utils/whatsapp';

const FinderContent: React.FC = () => {
  const { settings } = useData();
  const { isRtl } = useLanguage();

  const [preselectedJourney, setPreselectedJourney] = useState<'beginner' | 'certified' | 'courses'>('beginner');
  const [enquiryToast, setEnquiryToast] = useState<string | null>(null);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectJourney = (journey: 'beginner' | 'certified' | 'courses' = 'beginner') => {
    setPreselectedJourney(journey);
    scrollToSection('journeys');
  };

  const handleLeadEnquirySuccess = (leadId: string) => {
    setEnquiryToast(leadId);
  };

  const floatingWaUrl = createWhatsAppUrl(
    settings.whatsappNumber,
    "Hello DiveSafe Phuket! 🌊 I'm using the Dive Experience Finder and would like to ask about diving availability."
  );

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 ${isRtl ? 'rtl' : 'ltr'}`}>
      <Header
        onNavigateToJourneys={handleSelectJourney}
        onNavigateToCatalogue={() => scrollToSection('catalogue')}
        onNavigateToSection={scrollToSection}
      />

      <main>
        <Hero
          onFindExperienceClick={() => handleSelectJourney('beginner')}
          onExploreCoursesClick={() => scrollToSection('catalogue')}
          onSelectJourney={handleSelectJourney}
        />

        <JourneysSection
          initialJourney={preselectedJourney}
          onEnquirySuccess={handleLeadEnquirySuccess}
        />

        <CatalogueSection />

        <DestinationsSection />

        <WhyChooseSection />

        <FAQSection />
      </main>

      <Footer onNavigateToSection={scrollToSection} />

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <a
          href={floatingWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-sm rounded-full shadow-2xl flex items-center gap-2 hover:scale-105 transition-all group"
          title="Chat with DiveSafe Phuket on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-slate-950 text-slate-950 group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline">WhatsApp Roman Zack</span>
        </a>
      </div>

      {/* Customer Enquiry Confirmation Toast */}
      {enquiryToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-lg w-[90%] bg-emerald-950/95 border border-emerald-400 text-white p-4 rounded-2xl shadow-2xl backdrop-blur-xl animate-fadeIn flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              ✓
            </span>
            <div className="text-xs">
              <p className="font-bold text-emerald-300">Enquiry Ready ({enquiryToast})</p>
              <p className="text-slate-300">Your pre-filled WhatsApp message is ready below to send to DiveSafe Phuket.</p>
            </div>
          </div>
          <button
            onClick={() => setEnquiryToast(null)}
            className="p-1 text-slate-400 hover:text-white"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export const FinderApp: React.FC = () => {
  return (
    <DataProvider>
      <LanguageProvider>
        <FinderContent />
      </LanguageProvider>
    </DataProvider>
  );
};

export default FinderApp;
