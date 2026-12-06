import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Lang, TRANSLATIONS } from '../i18n/translations';

interface ServicesSectionProps {
  lang: Lang;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].services;

  return (
    <section id="services" className="py-16 sm:py-20 bg-[#F8FAFC] blueprint-grid-light border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0284C7] mb-2">
              {t.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A192F]" style={{ textWrap: 'balance' }}>
              {t.title}
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            {t.note}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.items.map((service) => {
            const waText = encodeURIComponent(t.waTemplate(service.title));
            const waUrl = `https://wa.me/996225465572?text=${waText}`;
            const isFeatured = 'featured' in service && service.featured;

            return (
              <article
                key={service.number}
                className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 ${
                  isFeatured
                    ? 'bg-[#0A192F] text-white border border-[#1D3557]'
                    : 'bg-white text-[#0A192F] border border-slate-200 hover:border-[#0284C7]'
                }`}
              >
                <div>
                  <div
                    className={`flex items-center justify-between gap-4 pb-4 mb-5 border-b ${
                      isFeatured ? 'border-[#1D3557]' : 'border-slate-200'
                    }`}
                  >
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#0EA5E9] tabular-nums">
                      {service.number}. {t.serviceLabel}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isFeatured ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {service.deliverable}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {service.title}
                  </h3>
                  <p
                    className={`text-sm sm:text-base leading-relaxed mb-8 ${
                      isFeatured ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div
                  className={`pt-5 border-t flex flex-wrap items-center justify-between gap-4 ${
                    isFeatured ? 'border-[#1D3557]' : 'border-slate-200'
                  }`}
                >
                  <div className="font-mono text-lg sm:text-xl font-bold tabular-nums">
                    {service.price}
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isFeatured
                        ? 'bg-[#16A34A] hover:bg-[#15803D] text-white focus-visible:outline-[#16A34A]'
                        : 'bg-[#F1F5F9] hover:bg-[#0A192F] text-[#0A192F] hover:text-white focus-visible:outline-[#0284C7]'
                    }`}
                  >
                    <span>{t.orderBtn}</span>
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
