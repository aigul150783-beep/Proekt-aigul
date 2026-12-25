import React from 'react';
import { Download, MessageCircle, QrCode } from 'lucide-react';
import { Lang, TRANSLATIONS } from '../i18n/translations';
import { CONTACTS, formatPhone, whatsappUrl } from '../config';

const QR_IMAGE_PATH = '/assets/qr-oplata.jpg';

interface PaymentSectionProps {
  lang: Lang;
}

export const PaymentSection: React.FC<PaymentSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].payment;

  return (
    <section id="payment" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: how to pay */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-medium text-[#0284C7] mb-2">
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>{t.kicker}</span>
            </div>

            <h2
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A192F] mb-3"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">{t.subtitle}</p>

            <ol className="space-y-3 mb-8">
              {t.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-[#0A192F]">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-[#0A192F] text-white font-mono text-sm font-semibold flex items-center justify-center tabular-nums">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>

            <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm mb-8">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-slate-500">{t.recipientLabel}</dt>
                <dd className="font-bold text-[#0A192F] text-right">{t.recipientValue}</dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-slate-500">{t.phoneLabel}</dt>
                <dd className="font-mono font-semibold text-[#0A192F] tabular-nums text-right">
                  {formatPhone(CONTACTS.mainPhone)}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={QR_IMAGE_PATH}
                download="QR-oplata-VIK.jpg"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0A192F] text-white text-sm font-semibold hover:bg-[#13294B] transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                {t.downloadBtn}
              </a>
              <a
                href={whatsappUrl(t.receiptMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {t.receiptBtn}
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500 leading-relaxed">{t.mobileHint}</p>
          </div>

          {/* Right: QR card */}
          <div className="lg:col-span-5 flex justify-center">
            <figure className="w-full max-w-xs sm:max-w-sm rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <img
                src={QR_IMAGE_PATH}
                alt={t.qrAlt}
                width={763}
                height={1080}
                loading="lazy"
                className="w-full h-auto rounded-xl"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
