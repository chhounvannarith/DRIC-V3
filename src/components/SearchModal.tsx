import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Calendar, FileText, Newspaper, Building2, Search, X } from 'lucide-react';
import {
  DEPARTMENTS,
  DOCUMENTS_LIST,
  EVENTS_LIST,
  NEWS_ITEMS,
  UI_COPY,
} from '../data/institutionalData';
import {
  EventItem,
  InstitutionalDocument,
  Language,
  NewsItem,
} from '../types/institution';

interface SearchModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
  onSelectNews: (item: NewsItem) => void;
  onSelectEvent: (item: EventItem) => void;
  onSelectDoc: (doc: InstitutionalDocument) => void;
}

export function SearchModal({
  isOpen,
  lang,
  onClose,
  onSelectNews,
  onSelectEvent,
  onSelectDoc,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchedNews = NEWS_ITEMS.filter(
    (n) =>
      !q ||
      n.title.km.toLowerCase().includes(q) ||
      n.title.en.toLowerCase().includes(q) ||
      n.referenceCode.toLowerCase().includes(q)
  ).slice(0, 3);

  const matchedDocs = DOCUMENTS_LIST.filter(
    (d) =>
      !q ||
      d.title.km.toLowerCase().includes(q) ||
      d.title.en.toLowerCase().includes(q) ||
      d.code.toLowerCase().includes(q)
  ).slice(0, 3);

  const matchedEvents = EVENTS_LIST.filter(
    (ev) =>
      !q ||
      ev.title.km.toLowerCase().includes(q) ||
      ev.title.en.toLowerCase().includes(q)
  ).slice(0, 2);

  const matchedDepts = DEPARTMENTS.filter(
    (dp) =>
      !q ||
      dp.name.km.toLowerCase().includes(q) ||
      dp.name.en.toLowerCase().includes(q)
  ).slice(0, 2);

  const hasResults =
    matchedNews.length > 0 ||
    matchedDocs.length > 0 ||
    matchedEvents.length > 0 ||
    matchedDepts.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'km' ? 'ស្វែងរកក្នុងវិបផតថល' : 'Search portal'}
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-[#202B3C]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b border-slate-200 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#03409b] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_COPY.nav.searchPlaceholder[lang]}
            className="w-full h-9 text-sm text-[#202B3C] outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'km' ? 'បិទ' : 'Close'}
            className="h-8 w-8 inline-flex items-center justify-center rounded-md text-[#667085] hover:bg-[#F5F7FA] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {!hasResults ? (
            <div className="py-10 text-center text-sm text-[#667085]">
              {lang === 'km'
                ? 'មិនមានលទ្ធផលដែលត្រូវនឹងការស្វែងរករបស់អ្នកទេ។'
                : 'No institutional records matched your search.'}
            </div>
          ) : (
            <>
              {matchedNews.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#667085] px-2 mb-1.5">
                    {UI_COPY.nav.news[lang]}
                  </div>
                  <div className="space-y-1">
                    {matchedNews.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' });
                          onSelectNews(item);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Newspaper className="w-4 h-4 text-[#03409b] shrink-0" />
                          <span className="text-sm font-medium text-[#202B3C] truncate">
                            {item.title[lang]}
                          </span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#667085] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedDocs.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#667085] px-2 mb-1.5">
                    {UI_COPY.nav.laws[lang]}
                  </div>
                  <div className="space-y-1">
                    {matchedDocs.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          document.getElementById('documents')?.scrollIntoView({ behavior: 'smooth' });
                          onSelectDoc(doc);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText className="w-4 h-4 text-[#c71511] shrink-0" />
                          <span className="text-sm font-medium text-[#202B3C] truncate">
                            {doc.title[lang]}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-[#667085] shrink-0">
                          {doc.code}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedEvents.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#667085] px-2 mb-1.5">
                    {UI_COPY.nav.events[lang]}
                  </div>
                  <div className="space-y-1">
                    {matchedEvents.map((evt) => (
                      <button
                        key={evt.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
                          onSelectEvent(evt);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Calendar className="w-4 h-4 text-[#03409b] shrink-0" />
                          <span className="text-sm font-medium text-[#202B3C] truncate">
                            {evt.title[lang]}
                          </span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#667085] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedDepts.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#667085] px-2 mb-1.5">
                    {UI_COPY.nav.departments[lang]}
                  </div>
                  <div className="space-y-1">
                    {matchedDepts.map((dept) => (
                      <a
                        key={dept.id}
                        href="#structure"
                        onClick={onClose}
                        className="w-full text-left px-3 py-2.5 rounded-md hover:bg-[#EAF2FC] flex items-center justify-between gap-3 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Building2 className="w-4 h-4 text-[#03409b] shrink-0" />
                          <span className="text-sm font-medium text-[#202B3C] truncate">
                            {dept.name[lang]}
                          </span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#667085] shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
