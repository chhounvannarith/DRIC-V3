import { useState } from 'react';
import { Download, Eye, FileText, Printer, Search, X } from 'lucide-react';
import {
  DOCUMENTS_LIST,
  formatDisplayDate,
  UI_COPY,
} from '../data/institutionalData';
import {
  DocumentCategory,
  InstitutionalDocument,
  Language,
} from '../types/institution';

interface DocumentsSectionProps {
  lang: Language;
  selectedDoc: InstitutionalDocument | null;
  onSelectDoc: (doc: InstitutionalDocument | null) => void;
}

function generateOfficialPdfBlob(doc: InstitutionalDocument): Blob {
  // Construct a clean, standards-compliant minimal PDF 1.4 document with institutional metadata
  const escapePdf = (text: string) =>
    text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  const lines = [
    'M.S.K INSTITUTION - OFFICIAL PUBLIC REGISTRY',
    `Document Reference: ${doc.code}`,
    `Publication Date: ${doc.publishedDate} | Pages: ${doc.pages}`,
    '------------------------------------------------------------------------',
    `Title: ${doc.title.en}`,
    '',
    'Executive Overview:',
    ...doc.description.en.match(/.{1,78}(\s|$)/g) || [doc.description.en],
    '',
    'Regulatory Summary:',
    ...doc.summaryBody.en.match(/.{1,78}(\s|$)/g) || [doc.summaryBody.en],
    '',
    '------------------------------------------------------------------------',
    'Issued by M.S.K Institution (Phnom Penh, Kingdom of Cambodia)',
    'Official Portal: info@msk-institution.gov.kh',
  ];

  let y = 750;
  const textCommands = lines
    .map((line, index) => {
      const fontSize = index === 0 ? 14 : index === 4 ? 12 : 10;
      const cmd = `BT /F1 ${fontSize} Tf 50 ${y} Td (${escapePdf(line.trim())}) Tj ET`;
      y -= index === 0 ? 26 : 18;
      return cmd;
    })
    .join('\n');

  const objects: string[] = [];
  objects.push('1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj');
  objects.push('2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj');
  objects.push(
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj'
  );
  objects.push(
    `4 0 obj << /Length ${textCommands.length} >> stream\n${textCommands}\nendstream endobj`
  );
  objects.push(
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj'
  );

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + '\n';
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function DocumentsSection({
  lang,
  selectedDoc,
  onSelectDoc,
}: DocumentsSectionProps) {
  const [category, setCategory] = useState<DocumentCategory>('all');
  const [query, setQuery] = useState('');

  const categories: DocumentCategory[] = [
    'all',
    'laws',
    'policies',
    'reports',
    'guidelines',
    'publications',
  ];

  const filteredDocs = DOCUMENTS_LIST.filter((doc) => {
    const matchesCat = category === 'all' || doc.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      doc.title.km.toLowerCase().includes(q) ||
      doc.title.en.toLowerCase().includes(q) ||
      doc.code.toLowerCase().includes(q) ||
      doc.description.km.toLowerCase().includes(q) ||
      doc.description.en.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleDownloadPdf = (doc: InstitutionalDocument) => {
    const blob = generateOfficialPdfBlob(doc);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${doc.code}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section id="documents" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#c71511] mb-2">
            {UI_COPY.documentsSection.kicker[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#03409b] leading-tight">
            {UI_COPY.documentsSection.heading[lang]}
          </h2>
        </div>

        {/* Search & Category Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label={lang === 'km' ? 'ប្រភេទឯកសារ' : 'Document category filter'}
            className="flex flex-wrap gap-1.5 bg-[#F5F7FA] p-1.5 rounded-lg border border-slate-200"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#03409b] text-white'
                    : 'text-[#667085] hover:text-[#202B3C] hover:bg-white'
                }`}
              >
                {UI_COPY.documentsSection.categories[cat][lang]}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={UI_COPY.documentsSection.searchPlaceholder[lang]}
              aria-label={UI_COPY.documentsSection.searchPlaceholder[lang]}
              className="w-full h-10 pl-10 pr-4 text-sm rounded-lg border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:border-[#03409b] outline-none transition-colors"
            />
          </div>
        </div>

        {/* Documents Registry List */}
        {filteredDocs.length === 0 ? (
          <div className="py-12 px-6 text-center rounded-lg border border-slate-200 bg-[#F5F7FA] text-sm text-[#667085]">
            {UI_COPY.documentsSection.emptyText[lang]}
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden bg-white">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F5F7FA]/70 transition-colors"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-md bg-[#EAF2FC] text-[#03409b] flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085] mb-1">
                      <span className="font-mono font-semibold text-[#03409b]">
                        {doc.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#c71511]">
                        {UI_COPY.documentsSection.categories[doc.category][lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={doc.publishedDate} className="tabular-nums">
                        {formatDisplayDate(doc.publishedDate, lang)}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        PDF ({doc.fileSize}, {doc.pages}{' '}
                        {lang === 'km' ? 'ទំព័រ' : 'pages'})
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#202B3C] leading-snug mb-1">
                      {doc.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
                      {doc.description[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 pl-14 md:pl-0">
                  <button
                    type="button"
                    onClick={() => onSelectDoc(doc)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-200 bg-white hover:border-[#03409b] hover:text-[#03409b] text-xs font-semibold text-[#202B3C] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{UI_COPY.documentsSection.previewBtn[lang]}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(doc)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#03409b] hover:bg-[#022b6b] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{UI_COPY.documentsSection.downloadBtn[lang]}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Document Summary Modal */}
      {selectedDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202B3C]/65 backdrop-blur-xs"
          onClick={() => onSelectDoc(null)}
        >
          <div
            className="bg-white rounded-lg max-w-xl w-full shadow-xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#03409b] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div className="text-xs font-mono text-white/90">
                {selectedDoc.code} · {selectedDoc.fileSize}
              </div>
              <button
                type="button"
                onClick={() => onSelectDoc(null)}
                aria-label={lang === 'km' ? 'បិទ' : 'Close'}
                className="h-8 w-8 inline-flex items-center justify-center rounded-md text-white/80 hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="text-xs font-semibold text-[#c71511] mb-1.5">
                {UI_COPY.documentsSection.categories[selectedDoc.category][lang]} ·{' '}
                {formatDisplayDate(selectedDoc.publishedDate, lang)}
              </div>
              <h3
                id="doc-modal-title"
                className="text-lg sm:text-xl font-bold text-[#202B3C] leading-snug mb-4"
              >
                {selectedDoc.title[lang]}
              </h3>

              <div className="p-4 rounded-md bg-[#F5F7FA] border border-slate-200 text-sm text-[#202B3C] leading-relaxed mb-6">
                {selectedDoc.summaryBody[lang]}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-slate-200 text-xs font-semibold text-[#202B3C] hover:bg-[#F5F7FA] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{lang === 'km' ? 'បោះពុម្ព' : 'Print'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(selectedDoc)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#c71511] hover:bg-[#a6110e] text-white text-xs font-semibold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{UI_COPY.documentsSection.downloadBtn[lang]}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
