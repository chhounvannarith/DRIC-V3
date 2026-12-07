import { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Clock,
  Globe,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { UI_COPY } from '../data/institutionalData';
import { Language } from '../types/institution';
import { InstitutionCrest } from './InstitutionCrest';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenSearch: () => void;
}

export function Header({ lang, onChangeLang, onOpenSearch }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'org' | 'updates' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* Top Institutional Info Bar - Desktop only to respect mobile sticky height budget */}
      <div className="hidden lg:block bg-[#03409b] text-white border-b border-white/15">
        <div className="max-w-[1280px] mx-auto px-6 h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-white/90 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-white/75" />
              {UI_COPY.topBar.addressShort[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/90 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-white/75" />
              {UI_COPY.topBar.hours[lang]}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${UI_COPY.topBar.hotline.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-white/75" />
              {UI_COPY.topBar.hotline}
            </a>
            <a
              href={`mailto:${UI_COPY.topBar.email}`}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-white/75" />
              {UI_COPY.topBar.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div
        ref={navRef}
        className={`border-b border-slate-200 transition-shadow duration-200 ${
          scrolled ? 'shadow-sm bg-white/98 backdrop-blur-sm' : 'bg-white'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Zone */}
          <a
            href="#home"
            onClick={handleNavClick}
            className="flex items-center gap-3 shrink-0 group"
          >
            <InstitutionCrest className="w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
            <span className="text-base sm:text-lg font-bold tracking-tight text-[#03409b] whitespace-nowrap">
              {lang === 'km' ? 'ស្ថាប័ន ម.ស.ក' : 'M.S.K Institution'}
            </span>
          </a>

          {/* Primary Navigation Links */}
          <nav
            aria-label={lang === 'km' ? 'ម៉ឺនុយចម្បង' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#202B3C]"
          >
            <a
              href="#home"
              onClick={handleNavClick}
              className="py-2 hover:text-[#03409b] transition-colors whitespace-nowrap shrink-0 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#c71511] hover:after:w-full after:transition-all"
            >
              {UI_COPY.nav.home[lang]}
            </a>

            <a
              href="#about"
              onClick={handleNavClick}
              className="py-2 hover:text-[#03409b] transition-colors whitespace-nowrap shrink-0 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#c71511] hover:after:w-full after:transition-all"
            >
              {UI_COPY.nav.about[lang]}
            </a>

            {/* Organization Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'org'}
                onClick={() =>
                  setOpenDropdown(openDropdown === 'org' ? null : 'org')
                }
                className="py-2 inline-flex items-center gap-1 hover:text-[#03409b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{UI_COPY.nav.organization[lang]}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'org' ? 'rotate-180 text-[#03409b]' : ''
                  }`}
                />
              </button>
              {openDropdown === 'org' && (
                <div className="absolute left-0 top-full mt-1.5 w-64 bg-white border border-slate-200 rounded-lg shadow-lg py-2 z-50">
                  <a
                    href="#structure"
                    onClick={handleNavClick}
                    className="block px-4 py-2.5 text-sm text-[#202B3C] hover:bg-[#EAF2FC] hover:text-[#03409b] transition-colors"
                  >
                    {UI_COPY.nav.structure[lang]}
                  </a>
                  <a
                    href="#departments"
                    onClick={handleNavClick}
                    className="block px-4 py-2.5 text-sm text-[#202B3C] hover:bg-[#EAF2FC] hover:text-[#03409b] transition-colors"
                  >
                    {UI_COPY.nav.departments[lang]}
                  </a>
                  <a
                    href="#documents"
                    onClick={handleNavClick}
                    className="block px-4 py-2.5 text-sm text-[#202B3C] hover:bg-[#EAF2FC] hover:text-[#03409b] transition-colors"
                  >
                    {UI_COPY.nav.laws[lang]}
                  </a>
                </div>
              )}
            </div>

            {/* Updates Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'updates'}
                onClick={() =>
                  setOpenDropdown(openDropdown === 'updates' ? null : 'updates')
                }
                className="py-2 inline-flex items-center gap-1 hover:text-[#03409b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{UI_COPY.nav.updates[lang]}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'updates' ? 'rotate-180 text-[#03409b]' : ''
                  }`}
                />
              </button>
              {openDropdown === 'updates' && (
                <div className="absolute left-0 top-full mt-1.5 w-64 bg-white border border-slate-200 rounded-lg shadow-lg py-2 z-50">
                  <a
                    href="#news"
                    onClick={handleNavClick}
                    className="block px-4 py-2.5 text-sm text-[#202B3C] hover:bg-[#EAF2FC] hover:text-[#03409b] transition-colors"
                  >
                    {UI_COPY.nav.news[lang]}
                  </a>
                  <a
                    href="#events"
                    onClick={handleNavClick}
                    className="block px-4 py-2.5 text-sm text-[#202B3C] hover:bg-[#EAF2FC] hover:text-[#03409b] transition-colors"
                  >
                    {UI_COPY.nav.events[lang]}
                  </a>
                  <a
                    href="#gallery"
                    onClick={handleNavClick}
                    className="block px-4 py-2.5 text-sm text-[#202B3C] hover:bg-[#EAF2FC] hover:text-[#03409b] transition-colors"
                  >
                    {UI_COPY.nav.gallery[lang]}
                  </a>
                </div>
              )}
            </div>

            <a
              href="#documents"
              onClick={handleNavClick}
              className="py-2 hover:text-[#03409b] transition-colors whitespace-nowrap shrink-0 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#c71511] hover:after:w-full after:transition-all"
            >
              {UI_COPY.nav.publications[lang]}
            </a>

            <a
              href="#contact"
              onClick={handleNavClick}
              className="py-2 hover:text-[#03409b] transition-colors whitespace-nowrap shrink-0 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#c71511] hover:after:w-full after:transition-all"
            >
              {UI_COPY.nav.contact[lang]}
            </a>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={lang === 'km' ? 'ស្វែងរក' : 'Search portal'}
              className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-slate-200 text-[#202B3C] hover:border-[#03409b] hover:text-[#03409b] hover:bg-[#EAF2FC] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <div
              role="group"
              aria-label={lang === 'km' ? 'ប្តូរភាសា' : 'Language switcher'}
              className="inline-flex items-center p-0.5 bg-[#F5F7FA] border border-slate-200 rounded-md"
            >
              <button
                type="button"
                onClick={() => onChangeLang('km')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'km'
                    ? 'bg-[#03409b] text-white'
                    : 'text-[#667085] hover:text-[#202B3C]'
                }`}
              >
                ខ្មែរ
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[#03409b] text-white'
                    : 'text-[#667085] hover:text-[#202B3C]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label={lang === 'km' ? 'បើកម៉ឺនុយ' : 'Toggle menu'}
              className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-md border border-slate-200 text-[#202B3C] hover:bg-[#F5F7FA] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <nav className="flex flex-col space-y-1 text-sm font-medium text-[#202B3C]">
              <a
                href="#home"
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] hover:text-[#03409b]"
              >
                {UI_COPY.nav.home[lang]}
              </a>
              <a
                href="#about"
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] hover:text-[#03409b]"
              >
                {UI_COPY.nav.about[lang]}
              </a>
              <a
                href="#structure"
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] hover:text-[#03409b]"
              >
                {UI_COPY.nav.structure[lang]}
              </a>
              <a
                href="#departments"
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] hover:text-[#03409b]"
              >
                {UI_COPY.nav.departments[lang]}
              </a>
              <a
                href="#documents"
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] hover:text-[#03409b]"
              >
                {UI_COPY.nav.laws[lang]}
              </a>
              <a
                href="#news"
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] hover:text-[#03409b]"
              >
                {UI_COPY.nav.news[lang]}
              </a>
              <a
                href="#events"
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] hover:text-[#03409b]"
              >
                {UI_COPY.nav.events[lang]}
              </a>
              <a
                href="#gallery"
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] hover:text-[#03409b]"
              >
                {UI_COPY.nav.gallery[lang]}
              </a>
              <a
                href="#documents"
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] hover:text-[#03409b]"
              >
                {UI_COPY.nav.publications[lang]}
              </a>
              <a
                href="#contact"
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] hover:text-[#03409b]"
              >
                {UI_COPY.nav.contact[lang]}
              </a>
            </nav>
            <div className="mt-4 pt-4 border-t border-slate-200 space-y-2 text-xs text-[#667085]">
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#03409b]" />
                <span>{UI_COPY.topBar.addressShort[lang]}</span>
              </div>
              <div className="flex items-center gap-2 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#03409b]" />
                <span>{UI_COPY.topBar.hotline}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
