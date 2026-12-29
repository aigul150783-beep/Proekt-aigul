import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CadLayer, HeroSchematic } from './BlueprintSchematic';
import { Lang, TRANSLATIONS } from '../i18n/translations';
import { whatsappUrl } from '../config';

interface HeroProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onChangeLang }) => {
  const [activeLayer, setActiveLayer] = useState<CadLayer>('all');
  const t = TRANSLATIONS[lang].hero;

  const layerOptions: { id: CadLayer; label: string }[] = [
    { id: 'all', label: t.layers.all },
    { id: 'cold', label: t.layers.cold },
    { id: 'hot', label: t.layers.hot },
    { id: 'sewer', label: t.layers.sewer },
  ];

  return (
    <section className="blueprint-grid-light border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-18">
        {/* Top Utility Row: Kicker + Segmented Language Toggle (Кыргызча | Русский) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <p className="text-sm font-medium text-[#0284C7]">
            {t.kicker}
          </p>

          <div
            role="group"
            aria-label="Тилди тандоо / Выбор языка"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg"
          >
            <button
              type="button"
              onClick={() => onChangeLang('ky')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'ky'
                  ? 'bg-white text-[#0A192F] shadow-xs'
                  : 'text-slate-600 hover:text-[#0A192F]'
              }`}
            >
              Кыргызча
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ru')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'ru'
                  ? 'bg-white text-[#0A192F] shadow-xs'
                  : 'text-slate-600 hover:text-[#0A192F]'
              }`}
            >
              Русский
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h1
              className="font-extrabold tracking-tight text-[#0A192F] leading-[1.12] mb-6"
              style={{
                fontSize: 'clamp(1.85rem, 3.6vw, 3.1rem)',
                textWrap: 'balance',
              }}
            >
              {t.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
              {t.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors duration-150 max-w-full text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.whatsappCta}</span>
              </a>

              <a
                href="#calculator"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-[#0A192F] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <span>{t.calcCta}</span>
                <ArrowRight className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive AutoCAD Blueprint Viewport */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0A192F] rounded-xl border border-[#1D3557] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#1D3557] flex items-center justify-between gap-2 bg-[#06101F]">
              <span className="text-xs font-mono text-[#38BDF8] truncate">
                {t.blueprintLabel}
              </span>
              <span className="text-xs font-mono text-slate-400 whitespace-nowrap shrink-0">
                M 1:50
              </span>
            </div>

            <div className="flex-1 flex items-center justify-center p-2 sm:p-3 bg-[#0A192F]">
              <HeroSchematic activeLayer={activeLayer} lang={lang} />
            </div>

            <div className="px-3 py-2.5 border-t border-[#1D3557] bg-[#06101F] flex flex-wrap items-center gap-1.5">
              {layerOptions.map((layer) => {
                const isActive = activeLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(layer.id)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#38BDF8] ${
                      isActive
                        ? 'bg-[#0284C7] text-white'
                        : 'text-slate-300 hover:text-white hover:bg-[#112240]'
                    }`}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Engineering Proof Strip */}
      <div className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {t.metrics.map((metric) => (
              <div key={metric.label} className="py-5 px-4 sm:px-6 first:pl-0 last:pr-0">
                <div className="font-mono text-lg sm:text-xl font-bold text-[#0A192F] tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
