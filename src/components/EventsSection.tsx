import { useState } from 'react';
import { Calendar, Clock, MapPin, ArrowUpRight, X } from 'lucide-react';
import { EVENTS_LIST, formatDisplayDate, UI_COPY } from '../data/institutionalData';
import { EventCategory, EventItem, Language } from '../types/institution';
import { ResilientImage } from './ResilientImage';

interface EventsSectionProps {
  lang: Language;
  selectedEvent: EventItem | null;
  onSelectEvent: (item: EventItem | null) => void;
}

export function EventsSection({
  lang,
  selectedEvent,
  onSelectEvent,
}: EventsSectionProps) {
  const [filter, setFilter] = useState<EventCategory>('all');

  const filterKeys: EventCategory[] = [
    'all',
    'upcoming',
    'past',
    'conference',
    'meeting',
    'ceremony',
    'community',
  ];

  const filteredEvents = EVENTS_LIST.filter((evt) => {
    if (filter === 'all') return true;
    if (filter === 'upcoming' || filter === 'past') return evt.status === filter;
    return evt.type === filter;
  });

  return (
    <section id="events" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#c71511] mb-2">
              {UI_COPY.eventsSection.kicker[lang]}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409b] leading-tight">
              {UI_COPY.eventsSection.heading[lang]}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'km' ? 'តម្រងព្រឹត្តិការណ៍' : 'Event filter'}
            className="flex flex-wrap gap-1.5 bg-[#F5F7FA] p-1.5 rounded-lg border border-slate-200"
          >
            {filterKeys.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === key
                    ? 'bg-[#03409b] text-white'
                    : 'text-[#667085] hover:text-[#202B3C] hover:bg-white'
                }`}
              >
                {UI_COPY.eventsSection.filters[key][lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map((evt) => (
            <article
              key={evt.id}
              className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col sm:flex-row transition-all duration-200 hover:shadow-md"
            >
              {/* Thumbnail & Date Block */}
              <div className="sm:w-48 shrink-0 relative aspect-[4/3] sm:aspect-auto bg-slate-100 overflow-hidden">
                <ResilientImage
                  src={evt.image}
                  alt={evt.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-md px-2.5 py-1.5 text-center shadow-xs">
                  <div className="text-lg font-bold text-[#03409b] leading-none tabular-nums">
                    {evt.dayNumber}
                  </div>
                  <div className="text-[11px] font-semibold uppercase text-[#c71511] mt-0.5">
                    {evt.monthShort[lang]}
                  </div>
                </div>
              </div>

              {/* Event Content */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085] mb-2">
                    <span
                      className={`font-semibold ${
                        evt.status === 'upcoming'
                          ? 'text-[#c71511]'
                          : 'text-[#667085]'
                      }`}
                    >
                      {UI_COPY.eventsSection.filters[evt.status][lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{UI_COPY.eventsSection.filters[evt.type][lang]}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#202B3C] leading-snug mb-2">
                    {evt.title[lang]}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#667085] leading-relaxed mb-4 line-clamp-2">
                    {evt.description[lang]}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-[#667085]">
                    <Clock className="w-3.5 h-3.5 text-[#03409b] shrink-0" />
                    <span className="tabular-nums">{evt.time[lang]}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-[#667085] min-w-0">
                      <MapPin className="w-3.5 h-3.5 text-[#03409b] shrink-0" />
                      <span className="truncate">{evt.location[lang]}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectEvent(evt)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#03409b] hover:text-[#c71511] transition-colors shrink-0 cursor-pointer"
                    >
                      <span>{UI_COPY.eventsSection.viewDetails[lang]}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Event Agenda Modal */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202B3C]/65 backdrop-blur-xs"
          onClick={() => onSelectEvent(null)}
        >
          <div
            className="bg-white rounded-lg max-w-xl w-full max-h-[88vh] overflow-y-auto shadow-xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#667085]">
                <Calendar className="w-3.5 h-3.5 text-[#03409b]" />
                <span className="tabular-nums">
                  {formatDisplayDate(selectedEvent.date, lang)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedEvent.time[lang]}</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectEvent(null)}
                aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                className="h-8 w-8 inline-flex items-center justify-center rounded-md text-[#667085] hover:bg-[#F5F7FA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="aspect-[16/9] rounded-md overflow-hidden mb-5 border border-slate-200">
                <ResilientImage
                  src={selectedEvent.image}
                  alt={selectedEvent.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-xs font-semibold text-[#c71511] mb-1.5">
                {UI_COPY.eventsSection.filters[selectedEvent.status][lang]} ·{' '}
                {UI_COPY.eventsSection.filters[selectedEvent.type][lang]}
              </div>
              <h3
                id="event-modal-title"
                className="text-xl font-bold text-[#202B3C] leading-snug mb-3"
              >
                {selectedEvent.title[lang]}
              </h3>
              <p className="text-sm text-[#667085] leading-relaxed mb-5">
                {selectedEvent.description[lang]}
              </p>

              <div className="p-4 rounded-md bg-[#F5F7FA] border border-slate-200 mb-5 text-xs text-[#202B3C] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#03409b] shrink-0" />
                <span>{selectedEvent.location[lang]}</span>
              </div>

              <h4 className="text-sm font-bold text-[#03409b] mb-3">
                {lang === 'km' ? 'របៀបវារៈផ្លូវការ' : 'Official Program Agenda'}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#202B3C]">
                {selectedEvent.agenda[lang].map((line, i) => (
                  <li
                    key={i}
                    className="p-3 rounded-md border border-slate-200 bg-white"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
