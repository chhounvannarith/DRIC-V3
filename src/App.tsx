import { useState, useEffect } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DocumentsSection } from './components/DocumentsSection';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NewsSection } from './components/NewsSection';
import { OrgStructureSection } from './components/OrgStructureSection';
import { SearchModal } from './components/SearchModal';
import { UI_COPY } from './data/institutionalData';
import {
  EventItem,
  InstitutionalDocument,
  Language,
  NewsItem,
} from './types/institution';

export default function App() {
  const [lang, setLang] = useState<Language>('km');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<InstitutionalDocument | null>(null);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setLegalModal(null);
        setSelectedNews(null);
        setSelectedEvent(null);
        setSelectedDoc(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#202B3C]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <HeroSection lang={lang} />
        <AboutSection lang={lang} />
        <NewsSection
          lang={lang}
          selectedNews={selectedNews}
          onSelectNews={setSelectedNews}
        />
        <EventsSection
          lang={lang}
          selectedEvent={selectedEvent}
          onSelectEvent={setSelectedEvent}
        />
        <OrgStructureSection lang={lang} />
        <DocumentsSection
          lang={lang}
          selectedDoc={selectedDoc}
          onSelectDoc={setSelectedDoc}
        />
        <GallerySection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} onOpenLegalModal={setLegalModal} />

      <SearchModal
        isOpen={searchOpen}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onSelectNews={setSelectedNews}
        onSelectEvent={setSelectedEvent}
        onSelectDoc={setSelectedDoc}
      />

      {/* Privacy Policy & Terms Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202B3C]/65 backdrop-blur-xs"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white rounded-lg max-w-lg w-full shadow-xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#03409b] text-white flex items-center justify-between">
              <h3 className="text-base font-bold">
                {legalModal === 'privacy'
                  ? UI_COPY.footer.privacy[lang]
                  : UI_COPY.footer.terms[lang]}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                className="h-8 w-8 inline-flex items-center justify-center rounded-md text-white/80 hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 text-sm text-[#202B3C] leading-relaxed space-y-3">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    {lang === 'km'
                      ? 'ស្ថាប័ន ម.ស.ក គោរព និងការពារឯកជនភាពទិន្នន័យផ្ទាល់ខ្លួនរបស់អ្នកប្រើប្រាស់វិបផតថល។ ព័ត៌មានដែលបានផ្ញើតាមរយៈទម្រង់ទំនាក់ទំនងត្រូវបានប្រើប្រាស់សម្រាប់តែការឆ្លើយតបផ្លូវការប៉ុណ្ណោះ។'
                      : 'M.S.K Institution safeguards personal data submitted through this official portal. Information provided in public inquiry forms is processed strictly for official correspondence and statutory service delivery.'}
                  </p>
                  <p>
                    {lang === 'km'
                      ? 'គ្មានទិន្នន័យណាមួយត្រូវបានលក់ ឬចែករំលែកទៅភាគីទីបីដោយគ្មានមូលដ្ឋានច្បាប់ឡើយ។'
                      : 'No personal contact records are sold, shared, or disclosed to unauthorized third parties.'}
                  </p>
                </>
              ) : (
                <>
                  <p>
                    {lang === 'km'
                      ? 'ឯកសារច្បាប់ បទប្បញ្ញត្តិ និងរបាយការណ៍សាធារណៈទាំងអស់នៅលើវិបផតថលនេះត្រូវបានផ្សព្វផ្សាយសម្រាប់ការប្រើប្រាស់ផ្លូវការ និងការស្រាវជ្រាវសាធារណៈដោយឥតគិតថ្លៃ។'
                      : 'All official laws, regulatory directives, and public reports published on this portal are provided free of charge for public reference, legal compliance, and academic research.'}
                  </p>
                  <p>
                    {lang === 'km'
                      ? 'ការដកស្រង់ខ្លឹមសារផ្លូវការត្រូវបញ្ជាក់ប្រភពពីស្ថាប័ន ម.ស.ក និងលេខសម្គាល់ឯកសារឱ្យបានត្រឹមត្រូវ។'
                      : 'External citations must accurately attribute M.S.K Institution and preserve original document reference codes.'}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'km' ? 'ត្រឡប់ទៅខាងលើ' : 'Back to top'}
          className="fixed bottom-6 right-6 z-40 h-11 w-11 rounded-md bg-[#03409b] hover:bg-[#c71511] text-white shadow-lg inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
