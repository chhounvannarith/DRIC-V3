import { useState } from 'react';
import { Building2, Mail, Users } from 'lucide-react';
import { DEPARTMENTS, UI_COPY } from '../data/institutionalData';
import { Language } from '../types/institution';

interface OrgStructureSectionProps {
  lang: Language;
}

export function OrgStructureSection({ lang }: OrgStructureSectionProps) {
  const [selectedDeptId, setSelectedDeptId] = useState<string>(DEPARTMENTS[0].id);

  const selectedDept =
    DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0];

  return (
    <section
      id="structure"
      className="py-16 lg:py-24 bg-[#F5F7FA] border-y border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#c71511] mb-2">
            {UI_COPY.structureSection.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409b] leading-tight mb-3">
            {UI_COPY.structureSection.heading[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#667085] leading-relaxed">
            {UI_COPY.structureSection.subtitle[lang]}
          </p>
        </div>

        {/* Hierarchical Organization Chart */}
        <div className="mb-10">
          {/* Tier 1: Governing Council */}
          <div className="max-w-md mx-auto">
            <div className="bg-[#03409b] text-white rounded-lg p-5 text-center shadow-sm">
              <div className="text-[11px] font-mono uppercase tracking-widest text-white/75 mb-1">
                TIER 01
              </div>
              <h3 className="text-base sm:text-lg font-bold">
                {UI_COPY.structureSection.councilTitle[lang]}
              </h3>
              <p className="text-xs text-white/85 mt-1">
                {UI_COPY.structureSection.councilDesc[lang]}
              </p>
            </div>
          </div>

          {/* Vertical Connector */}
          <div className="w-px h-7 bg-[#03409b]/35 mx-auto" aria-hidden="true" />

          {/* Tier 2: Executive Directorate */}
          <div className="max-w-lg mx-auto">
            <div className="bg-white border-2 border-[#03409b] rounded-lg p-5 text-center shadow-xs">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#c71511] mb-1">
                TIER 02
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#202B3C]">
                {UI_COPY.structureSection.directorateTitle[lang]}
              </h3>
              <p className="text-xs text-[#667085] mt-1">
                {UI_COPY.structureSection.directorateDesc[lang]}
              </p>
            </div>
          </div>

          {/* Vertical & Horizontal Distribution Line */}
          <div className="w-px h-7 bg-[#03409b]/35 mx-auto" aria-hidden="true" />
          <div
            className="hidden lg:block max-w-4xl mx-auto h-px bg-[#03409b]/30"
            aria-hidden="true"
          />

          {/* Tier 3: 4 Specialized Departments */}
          <div
            id="departments"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 lg:mt-6"
          >
            {DEPARTMENTS.map((dept) => {
              const isSelected = dept.id === selectedDeptId;
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => setSelectedDeptId(dept.id)}
                  className={`text-left p-5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#03409b] text-white border-[#03409b] shadow-md'
                      : 'bg-white text-[#202B3C] border-slate-200 hover:border-[#03409b] hover:bg-[#EAF2FC]/40'
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-mono font-semibold mb-2 ${
                        isSelected ? 'text-white/80' : 'text-[#c71511]'
                      }`}
                    >
                      {dept.code}
                    </div>
                    <h4 className="text-sm sm:text-base font-bold leading-snug mb-2">
                      {dept.name[lang]}
                    </h4>
                  </div>

                  <div
                    className={`pt-3 mt-2 border-t text-xs font-medium ${
                      isSelected
                        ? 'border-white/20 text-white/90'
                        : 'border-slate-100 text-[#667085]'
                    }`}
                  >
                    {dept.head.name[lang]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Department Detail Panel */}
        <div className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Department Description & Mandates */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="text-xs font-mono font-semibold text-[#c71511] mb-1">
                  {selectedDept.code}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#03409b] mb-2">
                  {selectedDept.name[lang]}
                </h3>
                <p className="text-sm sm:text-base text-[#667085] leading-relaxed">
                  {selectedDept.summary[lang]}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#202B3C] mb-3">
                  {UI_COPY.structureSection.mandateLabel[lang]}
                </h4>
                <ul className="space-y-2">
                  {selectedDept.mandate[lang].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#202B3C]"
                    >
                      <span className="font-mono text-xs font-semibold text-[#03409b] mt-1">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Divisions & Department Director Profile */}
            <div className="lg:col-span-5 space-y-6">
              {/* Divisions */}
              <div className="p-5 rounded-lg bg-[#F5F7FA] border border-slate-200">
                <div className="flex items-center gap-2 text-sm font-bold text-[#202B3C] mb-3">
                  <Building2 className="w-4 h-4 text-[#03409b]" />
                  <h4>{UI_COPY.structureSection.divisionsLabel[lang]}</h4>
                </div>
                <ul className="space-y-2 text-sm text-[#202B3C]">
                  {selectedDept.divisions.map((div) => (
                    <li
                      key={div.en}
                      className="py-2 px-3 bg-white rounded border border-slate-200 text-xs sm:text-sm font-medium"
                    >
                      {div[lang]}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Staff / Director Profile */}
              <div className="p-5 rounded-lg bg-[#EAF2FC] border border-[#03409b]/15">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#03409b] mb-3">
                  <Users className="w-4 h-4" />
                  <span>{UI_COPY.structureSection.headLabel[lang]}</span>
                </div>
                <div className="text-base font-bold text-[#202B3C]">
                  {selectedDept.head.name[lang]}
                </div>
                <div className="text-xs sm:text-sm text-[#667085] mt-0.5">
                  {selectedDept.head.role[lang]} · {selectedDept.head.tenure[lang]}
                </div>
                <a
                  href={`mailto:${selectedDept.head.email}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#03409b] hover:text-[#c71511] mt-3"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{selectedDept.head.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
