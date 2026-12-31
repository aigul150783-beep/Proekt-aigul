/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CurrencyTicker } from './components/CurrencyTicker';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AdvantagesSection } from './components/AdvantagesSection';
import { CertificateSection } from './components/CertificateSection';
import { ServicesSection } from './components/ServicesSection';
import { CalculatorSection } from './components/CalculatorSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { LeadForm } from './components/LeadForm';
import { PaymentSection } from './components/PaymentSection';
import { Footer } from './components/Footer';
import { Lang, TRANSLATIONS } from './i18n/translations';

const STORAGE_KEY = 'vik_site_lang';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'ru' ? 'ru' : 'ky';
    } catch {
      return 'ky';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].pageTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage access issues
    }
  }, [lang]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0A192F]">
      <CurrencyTicker lang={lang} />
      <Header lang={lang} />
      <main className="flex-1">
        <Hero lang={lang} onChangeLang={setLang} />
        <AdvantagesSection lang={lang} />
        <CertificateSection lang={lang} />
        <ServicesSection lang={lang} />
        <CalculatorSection lang={lang} />
        <PortfolioSection lang={lang} />
        <ProcessSection lang={lang} />
        <LeadForm lang={lang} />
        <PaymentSection lang={lang} />
      </main>
      <Footer lang={lang} onChangeLang={setLang} />
    </div>
  );
}
