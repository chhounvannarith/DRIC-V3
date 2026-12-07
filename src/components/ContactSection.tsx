import { useState, FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Facebook,
  Globe,
  Mail,
  MapPin,
  Minus,
  Navigation,
  Phone,
  Plus,
  Send,
  Youtube,
} from 'lucide-react';
import { DEPARTMENTS, UI_COPY } from '../data/institutionalData';
import { Language } from '../types/institution';

interface ContactSectionProps {
  lang: Language;
}

interface LandmarkPin {
  id: string;
  x: number;
  y: number;
  label: { km: string; en: string };
  detail: { km: string; en: string };
  primary?: boolean;
}

const CAMPUS_PINS: LandmarkPin[] = [
  {
    id: 'hq',
    x: 50,
    y: 48,
    primary: true,
    label: {
      km: 'ទីស្នាក់ការកណ្តាល ស្ថាប័ន ម.ស.ក',
      en: 'M.S.K Institution Headquarters',
    },
    detail: {
      km: 'អគារលេខ ១៦៨ មហាវិថីព្រះនរោត្តម · ច្រកចូលសាធារណៈ',
      en: 'Building 168, Preah Norodom Blvd · Main Public Entrance',
    },
  },
  {
    id: 'desk',
    x: 34,
    y: 62,
    label: {
      km: 'ការិយាល័យច្រកចេញចូលតែមួយ',
      en: 'Citizen Public Filing Desk',
    },
    detail: {
      km: 'ជាន់ផ្ទាល់ដី អគារខាងត្បូង · ទទួលឯកសារផ្លូវការ',
      en: 'Ground Floor South Wing · Document Submissions & Inquiries',
    },
  },
  {
    id: 'auditorium',
    x: 68,
    y: 36,
    label: {
      km: 'សាលសន្និសីទជាតិ ម.ស.ក',
      en: 'M.S.K National Auditorium',
    },
    detail: {
      km: 'សាលប្រជុំ និងវេទិកាសាធារណៈ · ចំណុះ ៤៥០ កៅអី',
      en: 'Conferences & Public Hearings · 450-Seat Hall',
    },
  },
];

export function ContactSection({ lang }: ContactSectionProps) {
  const [zoom, setZoom] = useState(1);
  const [activePinId, setActivePinId] = useState('hq');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0].id);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activePin =
    CAMPUS_PINS.find((p) => p.id === activePinId) || CAMPUS_PINS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setErrorMsg(
        lang === 'km'
          ? 'សូមបំពេញព័ត៌មានចាំបាច់ទាំងអស់មុនពេលបញ្ជូន។'
          : 'Please complete all required inquiry fields before submitting.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(
        lang === 'km'
          ? 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ។'
          : 'Please enter a valid email address.'
      );
      return;
    }

    const ticketNum = String(Math.floor(1000 + Math.random() * 9000));
    setSubmittedRef(`MSK-INQ-2026-${ticketNum}`);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#c71511] mb-2">
            {UI_COPY.contactSection.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409b] leading-tight mb-3">
            {UI_COPY.contactSection.heading[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#667085] leading-relaxed">
            {UI_COPY.contactSection.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Official Contact Details & Interactive District Map */}
          <div className="lg:col-span-6 space-y-6">
            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-lg bg-[#F5F7FA] border border-slate-200">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#03409b] mb-2">
                  <MapPin className="w-4 h-4 text-[#c71511]" />
                  <span>{UI_COPY.contactSection.addressLabel[lang]}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#202B3C] leading-relaxed">
                  {UI_COPY.contactSection.addressValue[lang]}
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#F5F7FA] border border-slate-200">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#03409b] mb-2">
                  <Clock className="w-4 h-4 text-[#c71511]" />
                  <span>{UI_COPY.contactSection.hoursLabel[lang]}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#202B3C] leading-relaxed">
                  {UI_COPY.contactSection.hoursValue[lang]}
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#F5F7FA] border border-slate-200">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#03409b] mb-2">
                  <Phone className="w-4 h-4 text-[#c71511]" />
                  <span>{UI_COPY.contactSection.phoneLabel[lang]}</span>
                </div>
                <a
                  href={`tel:${UI_COPY.topBar.hotline.replace(/\s+/g, '')}`}
                  className="text-sm font-semibold text-[#202B3C] hover:text-[#03409b] tabular-nums block"
                >
                  {UI_COPY.topBar.hotline}
                </a>
                <span className="text-xs text-[#667085] tabular-nums">
                  +855 23 900 451 (Fax)
                </span>
              </div>

              <div className="p-5 rounded-lg bg-[#F5F7FA] border border-slate-200">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#03409b] mb-2">
                  <Mail className="w-4 h-4 text-[#c71511]" />
                  <span>{UI_COPY.contactSection.emailLabel[lang]}</span>
                </div>
                <a
                  href={`mailto:${UI_COPY.topBar.email}`}
                  className="text-xs sm:text-sm font-semibold text-[#202B3C] hover:text-[#03409b] break-all block"
                >
                  {UI_COPY.topBar.email}
                </a>
                <div className="flex items-center gap-3 mt-3">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="h-8 w-8 rounded bg-white border border-slate-200 inline-flex items-center justify-center text-[#03409b] hover:bg-[#03409b] hover:text-white transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="h-8 w-8 rounded bg-white border border-slate-200 inline-flex items-center justify-center text-[#c71511] hover:bg-[#c71511] hover:text-white transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                  <a
                    href="#home"
                    aria-label="Official Portal"
                    className="h-8 w-8 rounded bg-white border border-slate-200 inline-flex items-center justify-center text-[#03409b] hover:bg-[#03409b] hover:text-white transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Institutional Location & Google Maps Integration */}
            <div className="rounded-lg border border-slate-200 overflow-hidden bg-[#EAF2FC]/50">
              <div className="px-4 py-3 bg-white border-b border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#202B3C]">
                  <Navigation className="w-4 h-4 text-[#03409b]" />
                  <span>
                    {lang === 'km'
                      ? 'ផែនទីទីតាំង · រាជធានីភ្នំពេញ'
                      : 'Headquarters Locator · Phnom Penh'}
                  </span>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=11.5564,104.9282"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#03409b] hover:text-[#c71511] transition-colors whitespace-nowrap"
                >
                  <span>
                    {lang === 'km' ? 'បើកក្នុង Google Maps' : 'Open in Google Maps'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Interactive Campus Vector Map */}
              <div className="relative h-72 overflow-hidden bg-[#E5EEF9]">
                <div
                  className="w-full h-full transition-transform duration-300 relative"
                  style={{ transform: `scale(${zoom})` }}
                >
                  {/* District Road Grid */}
                  <svg
                    viewBox="0 0 600 320"
                    className="w-full h-full"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <rect width="600" height="320" fill="#EDF3FA" />
                    {/* Parkland & Mekong Riverfront */}
                    <path d="M510 0 H600 V320 H480 Q495 160 510 0 Z" fill="#CFE2F7" />
                    <rect x="380" y="95" width="90" height="110" rx="6" fill="#DCEBD9" />
                    {/* Primary Boulevards */}
                    <line x1="0" y1="155" x2="600" y2="155" stroke="#FFFFFF" strokeWidth="14" />
                    <line x1="295" y1="0" x2="295" y2="320" stroke="#FFFFFF" strokeWidth="16" />
                    <line x1="0" y1="72" x2="500" y2="72" stroke="#FFFFFF" strokeWidth="8" />
                    <line x1="0" y1="245" x2="485" y2="245" stroke="#FFFFFF" strokeWidth="8" />
                    <line x1="145" y1="0" x2="145" y2="320" stroke="#FFFFFF" strokeWidth="8" />
                    {/* M.S.K Campus Footprint */}
                    <rect
                      x="220"
                      y="98"
                      width="150"
                      height="112"
                      rx="6"
                      fill="#FFFFFF"
                      stroke="#03409b"
                      strokeOpacity="0.3"
                      strokeWidth="2"
                    />
                    <text
                      x="295"
                      y="160"
                      textAnchor="middle"
                      fill="#03409b"
                      fillOpacity="0.28"
                      fontSize="12"
                      fontWeight="700"
                    >
                      PREAH NORODOM BLVD
                    </text>
                  </svg>

                  {/* Interactive Campus Markers */}
                  {CAMPUS_PINS.map((pin) => {
                    const isActive = pin.id === activePinId;
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() => setActivePinId(pin.id)}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        aria-label={pin.label[lang]}
                        className={`-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center rounded-full shadow-md transition-transform cursor-pointer ${
                          pin.primary
                            ? 'w-9 h-9 bg-[#c71511] text-white ring-4 ring-white'
                            : isActive
                            ? 'w-8 h-8 bg-[#03409b] text-white ring-3 ring-white'
                            : 'w-7 h-7 bg-white text-[#03409b] border-2 border-[#03409b] hover:scale-110'
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                      </button>
                    );
                  })}
                </div>

                {/* Map Zoom Controls */}
                <div className="absolute top-3 right-3 flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
                    aria-label="Zoom in"
                    className="h-8 w-8 rounded bg-white border border-slate-200 text-[#202B3C] hover:bg-[#F5F7FA] inline-flex items-center justify-center shadow-xs cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
                    aria-label="Zoom out"
                    className="h-8 w-8 rounded bg-white border border-slate-200 text-[#202B3C] hover:bg-[#F5F7FA] inline-flex items-center justify-center shadow-xs cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>

                {/* Selected Pin Info Overlay */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-md px-3.5 py-2.5 shadow-sm flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#03409b] truncate">
                      {activePin.label[lang]}
                    </div>
                    <div className="text-[11px] text-[#667085] truncate">
                      {activePin.detail[lang]}
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-[#667085] tabular-nums shrink-0">
                    11.5564°N, 104.9282°E
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Official Contact Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#F5F7FA] rounded-lg border border-slate-200 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#03409b] mb-2">
                {UI_COPY.contactSection.formTitle[lang]}
              </h3>
              <p className="text-xs sm:text-sm text-[#667085] mb-6">
                {lang === 'km'
                  ? 'រាល់សារទាំងអស់ត្រូវបានកត់ត្រា និងឆ្លើយតបក្នុងរយៈពេល ៥ ថ្ងៃធ្វើការ។'
                  : 'All correspondence is logged with a tracking reference and answered within 5 business days.'}
              </p>

              {submittedRef ? (
                <div className="p-6 rounded-lg bg-white border border-[#03409b]/25 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#03409b] mx-auto" />
                  <h4 className="text-base font-bold text-[#202B3C]">
                    {lang === 'km'
                      ? 'សំណើរបស់អ្នកត្រូវបានបញ្ជូនដោយជោគជ័យ'
                      : 'Official Inquiry Submitted Successfully'}
                  </h4>
                  <p className="text-sm text-[#667085]">
                    {lang === 'km'
                      ? 'លេខសម្គាល់តាមដានសំណើរបស់អ្នក៖'
                      : 'Your institutional reference number:'}{' '}
                    <span className="font-mono font-semibold text-[#c71511]">
                      {submittedRef}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="inline-flex items-center px-4 py-2 rounded-md bg-[#03409b] text-white text-xs font-semibold hover:bg-[#022b6b] cursor-pointer"
                  >
                    {lang === 'km' ? 'ផ្ញើសារថ្មីមួយទៀត' : 'Submit Another Inquiry'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3 rounded-md bg-[#FCEEEE] border border-[#c71511]/30 text-xs font-medium text-[#c71511]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                      >
                        {UI_COPY.contactSection.fields.name[lang]} *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-10 px-3.5 text-sm rounded-md border border-slate-200 bg-white focus:border-[#03409b] outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                      >
                        {UI_COPY.contactSection.fields.email[lang]} *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-10 px-3.5 text-sm rounded-md border border-slate-200 bg-white focus:border-[#03409b] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-department"
                      className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                    >
                      {UI_COPY.contactSection.fields.department[lang]}
                    </label>
                    <select
                      id="contact-department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full h-10 px-3.5 text-sm rounded-md border border-slate-200 bg-white focus:border-[#03409b] outline-none"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                    >
                      {UI_COPY.contactSection.fields.subject[lang]} *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full h-10 px-3.5 text-sm rounded-md border border-slate-200 bg-white focus:border-[#03409b] outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#202B3C] mb-1.5"
                    >
                      {UI_COPY.contactSection.fields.message[lang]} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3.5 text-sm rounded-md border border-slate-200 bg-white focus:border-[#03409b] outline-none resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md brand-gradient text-white text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{UI_COPY.contactSection.fields.submit[lang]}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
