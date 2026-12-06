import React from 'react';
import { Award, ClipboardList, Compass, Clock } from 'lucide-react';
import { Lang, TRANSLATIONS } from '../i18n/translations';

const ICONS = [Award, ClipboardList, Compass, Clock];

interface AdvantagesSectionProps {
  lang: Lang;
}

export const AdvantagesSection: React.FC<AdvantagesSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].advantages;

  return (
    <section id="advantages" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#0284C7] mb-2">
            {t.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A192F]" style={{ textWrap: 'balance' }}>
            {t.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.items.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <article
                key={item.index}
                className="relative bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#0284C7]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-200">
                    <span className="font-mono text-sm font-semibold text-[#0284C7] tabular-nums">
                      {item.index}
                    </span>
                    <Icon className="w-5 h-5 text-[#0A192F]" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-bold text-[#0A192F] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
