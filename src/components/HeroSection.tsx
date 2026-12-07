import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileCheck2,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import { HERO_SLIDES, UI_COPY } from '../data/institutionalData';
import { Language } from '../types/institution';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const utilityMetrics = [
    {
      icon: Landmark,
      label: { km: 'ចុះបញ្ជីឯកសារផ្លូវការ', en: 'Open Public Registry' },
      value: { km: '៤៥០+ ច្បាប់ និងគោលនយោបាយ', en: '450+ Verified Statutes' },
    },
    {
      icon: Clock,
      label: { km: 'រយៈពេលឆ្លើយតបសំណើ', en: 'Service Commitment' },
      value: { km: 'មិនលើសពី ៥ ថ្ងៃធ្វើការ', en: 'Max 5 Working Days' },
    },
    {
      icon: FileCheck2,
      label: { km: 'ការអនុវត្តថវិកាតម្លាភាព', en: 'Audited Stewardship' },
      value: { km: 'របាយការណ៍សវនកម្មប្រចាំឆ្នាំ', en: 'Annual Public Audit' },
    },
    {
      icon: ShieldCheck,
      label: { km: 'សេវាកម្មប្រឹក្សាសាធារណៈ', en: 'Citizen Guidance Desk' },
      value: { km: 'ច័ន្ទ – សុក្រ · ០៧:៣០–១៧:០០', en: 'Mon – Fri · 07:30–17:00' },
    },
  ];

  return (
    <section id="home" className="relative bg-white">
      <div className="relative min-h-[540px] lg:min-h-[610px] flex items-center overflow-hidden">
        {/* Background Slide Photography */}
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === activeSlide ? 'opacity-100 z-0' : 'opacity-0 -z-10'
            }`}
            aria-hidden={index !== activeSlide}
          >
            <ResilientImage
              src={slide.image}
              alt={slide.title[lang]}
              fallbackTitle={UI_COPY.institutionFull[lang]}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}

        {/* Institutional Blue-to-Red Measured Scrim Overlay */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(110deg, rgba(3, 64, 155, 0.92) 0%, rgba(3, 64, 155, 0.78) 54%, rgba(199, 21, 17, 0.56) 100%)',
          }}
        />

        {/* Hero Foreground Content */}
        <div className="relative z-20 max-w-[1280px] mx-auto w-full px-4 sm:px-6 py-16 lg:py-24">
          <div className="max-w-3xl text-white">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-white/85 mb-4">
              {currentSlide.kicker[lang]}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.2] tracking-tight text-white mb-4">
              {currentSlide.title[lang]}
            </h1>

            <p className="text-base sm:text-lg font-medium text-white/95 mb-4 leading-relaxed">
              {currentSlide.subtitle[lang]}
            </p>

            <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed mb-8">
              {currentSlide.description[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#c71511] hover:bg-[#a6110e] text-white text-sm font-semibold transition-colors shadow-sm whitespace-nowrap"
              >
                <span>{UI_COPY.hero.learnMore[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white/12 hover:bg-white/20 border border-white/40 text-white text-sm font-semibold transition-colors backdrop-blur-xs whitespace-nowrap"
              >
                <span>{UI_COPY.hero.contactUs[lang]}</span>
              </a>
            </div>
          </div>

          {/* Slider Navigation Controls */}
          <div className="mt-10 lg:mt-12 flex items-center justify-between border-t border-white/20 pt-5">
            <div className="flex items-center gap-3">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Slide ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    index === activeSlide
                      ? 'w-10 bg-white'
                      : 'w-4 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
              <span className="ml-2 text-xs font-mono tabular-nums text-white/80">
                0{activeSlide + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={UI_COPY.hero.previousSlide[lang]}
                className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-white/30 text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={UI_COPY.hero.nextSlide[lang]}
                className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-white/30 text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Operational Utility Strip directly below Hero */}
      <div className="bg-[#F5F7FA] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
            {utilityMetrics.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label.en} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#EAF2FC] text-[#03409b] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#667085]">
                      {item.label[lang]}
                    </div>
                    <div className="text-sm font-semibold text-[#202B3C] mt-0.5">
                      {item.value[lang]}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
