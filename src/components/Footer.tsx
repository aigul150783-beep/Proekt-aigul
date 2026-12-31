import React from 'react';
import { Clock, MessageCircle, Phone, Send } from 'lucide-react';
import { Lang, TRANSLATIONS } from '../i18n/translations';
import { CONTACTS, formatPhone, telegramUrl, telUrl, whatsappUrl } from '../config';

interface FooterProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onChangeLang }) => {
  const t = TRANSLATIONS[lang].footer;
  const nav = TRANSLATIONS[lang].header.nav;

  return (
    <footer id="contact" className="bg-[#06101F] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1D3557]">
          {/* Brand & Summary */}
          <div className="md:col-span-5">
            <div className="text-lg font-extrabold text-white tracking-tight mb-1">
              {t.engineerName}
            </div>
            <p className="text-xs font-medium text-[#38BDF8] mb-3">
              {t.engineerRole}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md mb-6">
              {t.description}
            </p>
            <div className="flex items-start gap-2.5 text-sm text-slate-300 mb-6">
              <Clock className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="block font-semibold text-white">{t.hoursLabel}</span>
                <span>{t.hoursValue}</span>
              </div>
            </div>

            <div
              role="group"
              aria-label="Тилди тандоо / Выбор языка"
              className="inline-flex items-center gap-1 p-1 bg-[#112240] border border-[#1D3557] rounded-lg"
            >
              <button
                type="button"
                onClick={() => onChangeLang('ky')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 ${
                  lang === 'ky'
                    ? 'bg-[#0284C7] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Кыргызча
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ru')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 ${
                  lang === 'ru'
                    ? 'bg-[#0284C7] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Русский
              </button>
            </div>
          </div>

          {/* Direct Contact Links */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white mb-4">
              {t.contactsTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={telUrl(CONTACTS.mainPhone)}
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{formatPhone(CONTACTS.mainPhone)}</span>
                </a>
              </li>
              <li>
                <a
                  href={telUrl(CONTACTS.secondPhone)}
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{formatPhone(CONTACTS.secondPhone)}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-[#4ADE80] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                  <span>{t.waText}</span>
                </a>
              </li>
              <li>
                <a
                  href={telegramUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-[#38BDF8] transition-colors"
                >
                  <Send className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{t.tgText}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Section Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">
              {t.sectionsTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#advantages" className="text-slate-400 hover:text-white transition-colors">
                  {nav.advantages}
                </a>
              </li>
              <li>
                <a href="#certificate" className="text-slate-400 hover:text-white transition-colors">
                  {nav.certificate}
                </a>
              </li>
              <li>
                <a href="#services" className="text-slate-400 hover:text-white transition-colors">
                  {nav.services}
                </a>
              </li>
              <li>
                <a href="#calculator" className="text-slate-400 hover:text-white transition-colors">
                  {t.calcLink}
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-slate-400 hover:text-white transition-colors">
                  {nav.portfolio}
                </a>
              </li>
              <li>
                <a href="#process" className="text-slate-400 hover:text-white transition-colors">
                  {nav.process}
                </a>
              </li>
              <li>
                <a href="#lead" className="text-slate-400 hover:text-white transition-colors">
                  {nav.lead}
                </a>
              </li>
              <li>
                <a href="#payment" className="text-slate-400 hover:text-white transition-colors">
                  {nav.payment}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {t.copyright}</p>
          <p>{t.location}</p>
        </div>
      </div>
    </footer>
  );
};
