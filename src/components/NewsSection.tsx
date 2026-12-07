import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  formatDisplayDate,
  NEWS_ITEMS,
  UI_COPY,
} from '../data/institutionalData';
import { Language, NewsCategory, NewsItem } from '../types/institution';
import { ResilientImage } from './ResilientImage';

interface NewsSectionProps {
  lang: Language;
  selectedNews: NewsItem | null;
  onSelectNews: (item: NewsItem | null) => void;
}

export function NewsSection({
  lang,
  selectedNews,
  onSelectNews,
}: NewsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('all');

  const categories: NewsCategory[] = [
    'all',
    'latest',
    'announcement',
    'press',
    'notification',
  ];

  const filteredNews =
    activeCategory === 'all'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === activeCategory);

  const featuredItem =
    activeCategory === 'all'
      ? filteredNews.find((item) => item.featured) || filteredNews[0]
      : filteredNews[0];

  const remainingItems = filteredNews.filter(
    (item) => item.id !== featuredItem?.id
  );

  return (
    <section id="news" className="py-16 lg:py-24 bg-[#F5F7FA] border-y border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Heading & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#c71511] mb-2">
              {UI_COPY.newsSection.kicker[lang]}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409b] leading-tight">
              {UI_COPY.newsSection.heading[lang]}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'km' ? 'ប្រភេទព័ត៌មាន' : 'News category filter'}
            className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-lg border border-slate-200"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#03409b] text-white'
                    : 'text-[#667085] hover:text-[#202B3C] hover:bg-[#F5F7FA]'
                }`}
              >
                {UI_COPY.newsSection.categories[cat][lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Lead Story */}
        {featuredItem && (
          <article className="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-lg border border-slate-200 overflow-hidden mb-8 transition-shadow hover:shadow-md">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-slate-100">
              <ResilientImage
                src={featuredItem.image}
                alt={featuredItem.title[lang]}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085] mb-3">
                  <span className="font-semibold text-[#c71511]">
                    {UI_COPY.newsSection.featuredLabel[lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {UI_COPY.newsSection.categories[featuredItem.category][lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={featuredItem.date} className="tabular-nums">
                    {formatDisplayDate(featuredItem.date, lang)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{featuredItem.readTime[lang]}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#202B3C] leading-snug mb-3">
                  {featuredItem.title[lang]}
                </h3>

                <p className="text-sm sm:text-base text-[#667085] leading-relaxed mb-6">
                  {featuredItem.summary[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-[#667085]">
                  {featuredItem.referenceCode}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectNews(featuredItem)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#03409b] hover:text-[#c71511] transition-colors cursor-pointer"
                >
                  <span>{UI_COPY.newsSection.readMore[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Secondary News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {remainingItems.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <ResilientImage
                  src={item.image}
                  alt={item.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#667085] mb-2">
                    <span className="font-semibold text-[#03409b]">
                      {UI_COPY.newsSection.categories[item.category][lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={item.date} className="tabular-nums">
                      {formatDisplayDate(item.date, lang)}
                    </time>
                  </div>

                  <h3 className="text-base font-bold text-[#202B3C] leading-snug mb-2 line-clamp-2">
                    {item.title[lang]}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#667085] leading-relaxed line-clamp-3 mb-4">
                    {item.summary[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#667085]">
                    {item.referenceCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectNews(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#03409b] hover:text-[#c71511] transition-colors cursor-pointer"
                  >
                    <span>{UI_COPY.newsSection.readMore[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedNews && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202B3C]/65 backdrop-blur-xs"
          onClick={() => onSelectNews(null)}
        >
          <div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4 z-10">
              <div className="text-xs text-[#667085] flex items-center gap-2">
                <span className="font-mono font-semibold text-[#03409b]">
                  {selectedNews.referenceCode}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={selectedNews.date} className="tabular-nums">
                  {formatDisplayDate(selectedNews.date, lang)}
                </time>
              </div>
              <button
                type="button"
                onClick={() => onSelectNews(null)}
                aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                className="h-8 w-8 inline-flex items-center justify-center rounded-md text-[#667085] hover:bg-[#F5F7FA] hover:text-[#202B3C] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="aspect-[16/9] rounded-md overflow-hidden mb-6 border border-slate-200">
                <ResilientImage
                  src={selectedNews.image}
                  alt={selectedNews.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-xs font-semibold text-[#c71511] mb-2">
                {UI_COPY.newsSection.categories[selectedNews.category][lang]}
              </div>
              <h3
                id="news-modal-title"
                className="text-xl sm:text-2xl font-bold text-[#202B3C] leading-snug mb-5"
              >
                {selectedNews.title[lang]}
              </h3>

              <div className="space-y-4 text-sm sm:text-base text-[#202B3C] leading-relaxed">
                {selectedNews.body[lang].map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
