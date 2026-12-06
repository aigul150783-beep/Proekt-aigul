import React from 'react';
import { Lang, TRANSLATIONS } from '../i18n/translations';

interface ProcessSectionProps {
  lang: Lang;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].process;

  return (
    <section id="process" className="py-16 sm:py-20 blueprint-grid-dark text-white border-b border-[#1D3557]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#38BDF8] mb-2">
            {t.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white" style={{ textWrap: 'balance' }}>
            {t.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.steps.map((item) => (
            <div
              key={item.step}
              className="bg-[#112240]/85 border border-[#1D3557] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1D3557]">
                  <span className="font-mono text-2xl font-bold text-[#38BDF8] tabular-nums">
                    {item.step}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {t.stepPrefix} {item.step}/04
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
