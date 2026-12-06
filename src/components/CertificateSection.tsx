import React, { useEffect, useState } from 'react';
import { Award, Download, FileText, Maximize2, X } from 'lucide-react';
import { Lang, TRANSLATIONS } from '../i18n/translations';

const CERTIFICATE_PDF_PATH = '/assets/aistudio/CEPTVOIKAT_329dc15e.pdf';

interface CertificateSectionProps {
  lang: Lang;
}

export const CertificateSection: React.FC<CertificateSectionProps> = ({ lang }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const t = TRANSLATIONS[lang].certificate;

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  return (
    <section id="certificate" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Credential Metadata & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-[#0284C7] mb-2">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>{t.kicker}</span>
              </div>

              <h2
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A192F] mb-3"
                style={{ textWrap: 'balance' }}
              >
                {t.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
                {t.subtitle}
              </p>

              <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm mb-8">
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <dt className="text-slate-500 shrink-0">{t.holderLabel}</dt>
                  <dd className="font-bold text-[#0A192F] sm:text-right">{t.holderValue}</dd>
                </div>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <dt className="text-slate-500 shrink-0">{t.roleLabel}</dt>
                  <dd className="font-semibold text-[#0A192F] sm:text-right">{t.roleValue}</dd>
                </div>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <dt className="text-slate-500 shrink-0">{t.seriesLabel}</dt>
                  <dd className="font-mono font-semibold text-[#0284C7] tabular-nums sm:text-right">
                    {t.seriesValue}
                  </dd>
                </div>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <dt className="text-slate-500 shrink-0">{t.authorityLabel}</dt>
                  <dd className="font-medium text-[#0A192F] sm:text-right">{t.authorityValue}</dd>
                </div>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                  <dt className="text-slate-500 shrink-0">{t.validityLabel}</dt>
                  <dd className="font-mono font-semibold text-[#0A192F] tabular-nums sm:text-right">
                    {t.validityValue}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0A192F] hover:bg-[#112240] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <Maximize2 className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <span>{t.openBtn}</span>
              </button>

              <a
                href={CERTIFICATE_PDF_PATH}
                download="CEPTVOIKAT_Kerimbekova_AB.pdf"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A192F] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <Download className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <span>{t.downloadBtn}</span>
              </a>
            </div>
          </div>

          {/* Right Embedded PDF Viewer */}
          <div className="lg:col-span-6 bg-[#0A192F] border border-[#1D3557] rounded-xl overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-[#06101F] border-b border-[#1D3557] flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-mono text-[#38BDF8] truncate">
                <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{t.docCaption}</span>
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="text-xs font-medium text-slate-300 hover:text-white whitespace-nowrap shrink-0"
              >
                {t.openBtn}
              </button>
            </div>

            <div className="flex-1 min-h-[420px] sm:min-h-[480px] bg-slate-100">
              <object
                data={`${CERTIFICATE_PDF_PATH}#toolbar=0&navpanes=0&view=FitH`}
                type="application/pdf"
                aria-label={t.title}
                className="w-full h-full min-h-[420px] sm:min-h-[480px] block"
              >
                <div className="h-full min-h-[420px] flex flex-col items-center justify-center p-6 text-center bg-[#F8FAFC] text-[#0A192F]">
                  <FileText className="w-10 h-10 text-[#0284C7] mb-3" aria-hidden="true" />
                  <p className="text-sm font-semibold mb-2">{t.title}</p>
                  <p className="text-xs text-slate-600 max-w-xs mb-5">{t.fallbackText}</p>
                  <a
                    href={CERTIFICATE_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0A192F] hover:bg-[#112240] rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{t.downloadBtn}</span>
                  </a>
                </div>
              </object>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Certificate PDF Lightbox */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 bg-[#06101F]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-5xl h-[88vh] bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="text-xs font-mono text-[#0284C7] font-semibold">
                  {t.seriesValue}
                </p>
                <h3 id="certificate-modal-title" className="text-base sm:text-lg font-bold text-[#0A192F]">
                  {t.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={CERTIFICATE_PDF_PATH}
                  download="CEPTVOIKAT_Kerimbekova_AB.pdf"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0A192F] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                  <span>{t.downloadBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label={t.closeModal}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-[#0A192F] hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100">
              <object
                data={`${CERTIFICATE_PDF_PATH}#view=FitH`}
                type="application/pdf"
                aria-label={t.title}
                className="w-full h-full block"
              >
                <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                  <p className="text-sm text-slate-600 mb-4">{t.fallbackText}</p>
                  <a
                    href={CERTIFICATE_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0A192F] rounded-lg"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{t.downloadBtn}</span>
                  </a>
                </div>
              </object>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
