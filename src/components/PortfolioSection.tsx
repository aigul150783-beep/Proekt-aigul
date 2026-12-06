import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Lang, TRANSLATIONS } from '../i18n/translations';

interface PortfolioSectionProps {
  lang: Lang;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].portfolio;

  return (
    <section id="portfolio" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0284C7] mb-2">
              {t.kicker}
            </p>
            <h2
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A192F]"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.items.map((item) => {
            const waUrl = `https://wa.me/996225465572?text=${encodeURIComponent(t.waSimilar(item.title))}`;

            return (
              <article
                key={item.id}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[#0284C7]"
              >
                <div>
                  {/* Metadata Line (Zero-Pill Typography) */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-500 pb-4 mb-5 border-b border-slate-200">
                    <span className="font-semibold text-[#0284C7]">{item.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.meta}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0A192F] leading-snug mb-4">
                    {item.title}
                  </h3>

                  <div className="mb-6">
                    <p className="text-xs font-semibold text-slate-500 mb-1.5">
                      {t.workLabel}
                    </p>
                    <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Quantified Client Benefit + Direct CTA */}
                <div className="pt-5 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 mb-1">
                    {t.benefitLabel}
                  </p>
                  <div className="font-mono text-lg sm:text-xl font-extrabold text-[#0A192F] tabular-nums mb-1.5">
                    {item.benefitMetric}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {item.benefitText}
                  </p>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0A192F] transition-colors duration-150"
                  >
                    <span>{t.orderSimilar}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
