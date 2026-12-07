import { Facebook, Globe, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { UI_COPY } from '../data/institutionalData';
import { Language } from '../types/institution';
import { InstitutionCrest } from './InstitutionCrest';

interface FooterProps {
  lang: Language;
  onOpenLegalModal: (type: 'privacy' | 'terms') => void;
}

export function Footer({ lang, onOpenLegalModal }: FooterProps) {
  return (
    <footer className="bg-[#022458] text-white relative">
      {/* Subtle Blue-to-Red Institutional Top Border Accent */}
      <div className="h-1 w-full brand-gradient" aria-hidden="true" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <InstitutionCrest variant="light" className="w-10 h-10 shrink-0" />
              <div>
                <div className="text-lg font-bold tracking-tight text-white">
                  {UI_COPY.institutionFull[lang]}
                </div>
                <div className="text-xs text-white/75">
                  {lang === 'km' ? 'M.S.K Institution' : 'ស្ថាប័ន ម.ស.ក'}
                </div>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              {UI_COPY.footer.description[lang]}
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-9 w-9 rounded-md bg-white/10 hover:bg-[#c71511] inline-flex items-center justify-center text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="h-9 w-9 rounded-md bg-white/10 hover:bg-[#c71511] inline-flex items-center justify-center text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#home"
                aria-label="Website"
                className="h-9 w-9 rounded-md bg-white/10 hover:bg-[#c71511] inline-flex items-center justify-center text-white transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-4">
              {UI_COPY.footer.quickLinks[lang]}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  {UI_COPY.nav.home[lang]}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {UI_COPY.nav.about[lang]}
                </a>
              </li>
              <li>
                <a href="#structure" className="hover:text-white transition-colors">
                  {UI_COPY.nav.structure[lang]}
                </a>
              </li>
              <li>
                <a href="#departments" className="hover:text-white transition-colors">
                  {UI_COPY.nav.departments[lang]}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {UI_COPY.nav.contact[lang]}
                </a>
              </li>
            </ul>
          </div>

          {/* Important Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">
              {UI_COPY.footer.importantLinks[lang]}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#documents" className="hover:text-white transition-colors">
                  {UI_COPY.nav.laws[lang]}
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-white transition-colors">
                  {UI_COPY.nav.news[lang]}
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-white transition-colors">
                  {UI_COPY.nav.events[lang]}
                </a>
              </li>
              <li>
                <a href="#documents" className="hover:text-white transition-colors">
                  {UI_COPY.nav.publications[lang]}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  {UI_COPY.nav.gallery[lang]}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">
              {UI_COPY.footer.contactInfo[lang]}
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c71511] shrink-0 mt-0.5" />
                <span>{UI_COPY.contactSection.addressValue[lang]}</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#c71511] shrink-0" />
                <a
                  href={`tel:${UI_COPY.topBar.hotline.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {UI_COPY.topBar.hotline}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#c71511] shrink-0" />
                <a
                  href={`mailto:${UI_COPY.topBar.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {UI_COPY.topBar.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>{UI_COPY.footer.copyright[lang]}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {UI_COPY.footer.privacy[lang]}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {UI_COPY.footer.terms[lang]}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
