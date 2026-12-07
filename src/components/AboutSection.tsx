import { CheckCircle2, Compass, Eye, Target } from 'lucide-react';
import { IMAGES, UI_COPY } from '../data/institutionalData';
import { Language } from '../types/institution';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#c71511] mb-2">
            {UI_COPY.about.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409b] leading-tight mb-4">
            {UI_COPY.about.heading[lang]}
          </h2>
          <p className="text-base text-[#667085] leading-relaxed">
            {UI_COPY.about.intro[lang]}
          </p>
        </div>

        {/* Two-Column Institutional Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: History, Vision, Mission, Core Values, Goals */}
          <div className="lg:col-span-7 space-y-8">
            {/* History & Background */}
            <div className="pb-6 border-b border-slate-200">
              <h3 className="text-lg font-bold text-[#202B3C] mb-2.5">
                {UI_COPY.about.historyTitle[lang]}
              </h3>
              <p className="text-sm sm:text-base text-[#667085] leading-relaxed">
                {UI_COPY.about.historyBody[lang]}
              </p>
            </div>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-lg bg-[#EAF2FC] border border-[#03409b]/15">
                <div className="inline-flex items-center gap-2 text-[#03409b] font-bold text-base mb-2.5">
                  <Eye className="w-5 h-5" />
                  <h3>{UI_COPY.about.visionTitle[lang]}</h3>
                </div>
                <p className="text-sm text-[#202B3C] leading-relaxed">
                  {UI_COPY.about.visionBody[lang]}
                </p>
              </div>

              <div className="p-6 rounded-lg bg-[#FCEEEE] border border-[#c71511]/15">
                <div className="inline-flex items-center gap-2 text-[#c71511] font-bold text-base mb-2.5">
                  <Compass className="w-5 h-5" />
                  <h3>{UI_COPY.about.missionTitle[lang]}</h3>
                </div>
                <p className="text-sm text-[#202B3C] leading-relaxed">
                  {UI_COPY.about.missionBody[lang]}
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div>
              <h3 className="text-lg font-bold text-[#202B3C] mb-4">
                {UI_COPY.about.valuesTitle[lang]}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {UI_COPY.about.values.map((val, idx) => (
                  <div
                    key={val.title.en}
                    className="p-4 rounded-lg bg-[#F5F7FA] border border-slate-200"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-mono font-semibold text-[#03409b]">
                        0{idx + 1}.
                      </span>
                      <h4 className="text-sm font-bold text-[#202B3C]">
                        {val.title[lang]}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
                      {val.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Goals */}
            <div className="pt-2">
              <div className="flex items-center gap-2 text-[#03409b] font-bold text-lg mb-3">
                <Target className="w-5 h-5 text-[#c71511]" />
                <h3>{UI_COPY.about.goalsTitle[lang]}</h3>
              </div>
              <ul className="space-y-2.5">
                {UI_COPY.about.goals.map((goal) => (
                  <li
                    key={goal.en}
                    className="flex items-start gap-2.5 text-sm text-[#202B3C] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#03409b] shrink-0 mt-1" />
                    <span>{goal[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Institutional Photography & Leadership Message */}
          <div className="lg:col-span-5 space-y-6">
            <figure>
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#F5F7FA] aspect-[4/3]">
                <ResilientImage
                  src={IMAGES.aboutHall}
                  alt={UI_COPY.about.caption[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#667085] italic">
                {UI_COPY.about.caption[lang]}
              </figcaption>
            </figure>

            {/* Leadership Message - Hairline top/bottom rules (no left stripe) */}
            <div className="py-6 px-6 rounded-lg bg-[#F5F7FA] border border-slate-200">
              <div className="h-0.5 w-12 brand-gradient mb-4" />
              <blockquote className="text-sm sm:text-base font-medium text-[#202B3C] leading-relaxed mb-4">
                {UI_COPY.about.leadershipQuote[lang]}
              </blockquote>
              <div className="pt-3 border-t border-slate-200 text-xs font-semibold text-[#03409b]">
                {UI_COPY.about.leadershipAuthor[lang]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
