import React, { useEffect, useState } from 'react';
import { Lang, TRANSLATIONS } from '../i18n/translations';

interface Rate {
  code: string;
  nominal: number;
  value: number;
}

interface RatesResponse {
  date: string;
  rates: Rate[];
}

/** Порядок показа: сначала самые нужные валюты, остальные — следом. */
const PRIORITY = ['USD', 'EUR', 'RUB', 'KZT', 'CNY'];

function sortRates(rates: Rate[]): Rate[] {
  const rank = (c: string) => {
    const i = PRIORITY.indexOf(c);
    return i === -1 ? PRIORITY.length : i;
  };
  return [...rates].sort((a, b) => rank(a.code) - rank(b.code));
}

function formatRate(value: number): string {
  const digits = value < 10 ? 4 : 2;
  return value.toLocaleString('ru-RU', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

interface CurrencyTickerProps {
  lang: Lang;
}

export const CurrencyTicker: React.FC<CurrencyTickerProps> = ({ lang }) => {
  const [data, setData] = useState<RatesResponse | null>(null);
  const t = TRANSLATIONS[lang].ticker;

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/rates', { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((json: RatesResponse | null) => {
        if (json && Array.isArray(json.rates) && json.rates.length > 0) setData(json);
      })
      .catch(() => {
        // Нет курсов — строка просто не показывается.
      });
    return () => controller.abort();
  }, []);

  if (!data) return null;

  const rates = sortRates(data.rates);
  const names = t.names as Record<string, string>;

  const items = (copy: number) => (
    <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={copy > 0 ? true : undefined}>
      <span className="font-semibold text-[#38BDF8] whitespace-nowrap">
        {t.label} {data.date}
      </span>
      {rates.map((r) => (
        <span key={`${copy}-${r.code}`} className="whitespace-nowrap">
          <span className="font-semibold text-white">
            {r.nominal > 1 ? `${r.nominal} ` : ''}
            {r.code}
          </span>
          {names[r.code] ? <span className="text-slate-400"> · {names[r.code]}</span> : null}
          <span className="font-mono tabular-nums text-white"> {formatRate(r.value)}</span>
          <span className="text-slate-400"> {t.som}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="currency-ticker bg-[#0A192F] text-[13px] text-slate-200 border-b border-[#13294B] overflow-hidden"
      role="region"
      aria-label={t.ariaLabel}
    >
      <div className="currency-ticker__track flex w-max py-2">
        {items(0)}
        {items(1)}
      </div>
    </div>
  );
};
