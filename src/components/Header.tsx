import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Lang, TRANSLATIONS } from '../i18n/translations';

interface HeaderProps {
  lang: Lang;
}

export const Header: React.FC<HeaderProps> = ({ lang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang].header;

  const navLinks = [
    { href: '#advantages', label: t.nav.advantages },
    { href: '#certificate', label: t.nav.certificate },
    { href: '#services', label: t.nav.services },
    { href: '#calculator', label: t.nav.calculator },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#process', label: t.nav.process },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand Wordmark */}
        <a
          href="#"
          className="text-base sm:text-lg font-extrabold tracking-tight text-[#0A192F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]"
        >
          {t.brand}
        </a>

        {/* Zone 2: single-line nav links (desktop, from xl) */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0A192F] border-b border-transparent hover:border-[#0284C7] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#calculator"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0A192F] hover:bg-[#112240] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
          >
            {t.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0A192F] hover:bg-slate-50 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white">
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-base font-medium text-[#0A192F] hover:bg-slate-50 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#calculator"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-4 py-3 text-base font-semibold text-white bg-[#0A192F] hover:bg-[#112240] rounded-lg transition-colors"
            >
              {t.cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
