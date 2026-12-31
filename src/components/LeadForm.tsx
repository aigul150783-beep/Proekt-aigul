import React, { useEffect, useState } from 'react';
import { CheckCircle2, Calculator, Loader2, MessageCircle, Send, X } from 'lucide-react';
import { Lang, TRANSLATIONS } from '../i18n/translations';
import { whatsappUrl } from '../config';

/** Событие, которым калькулятор передаёт свой расчёт в форму заявки. */
export const ESTIMATE_EVENT = 'vik:estimate';

export interface EstimateDetail {
  objectType: string;
  area: number;
  summary: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

interface LeadFormProps {
  lang: Lang;
}

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A192F] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20';

export const LeadForm: React.FC<LeadFormProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].lead;
  const objectOptions: string[] = [
    ...TRANSLATIONS[lang].calculator.objectTypes.map((o) => o.label),
    t.objectOther,
  ];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+996 ');
  const [objectType, setObjectType] = useState('');
  const [area, setArea] = useState('');
  const [comment, setComment] = useState('');
  const [website, setWebsite] = useState(''); // ловушка для ботов
  const [estimate, setEstimate] = useState<EstimateDetail | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [fieldError, setFieldError] = useState('');

  // Расчёт из калькулятора подставляется в форму.
  useEffect(() => {
    const onEstimate = (e: Event) => {
      const detail = (e as CustomEvent<EstimateDetail>).detail;
      if (!detail) return;
      setEstimate(detail);
      setObjectType(detail.objectType);
      setArea(String(detail.area));
      setStatus('idle');
    };
    window.addEventListener(ESTIMATE_EVENT, onEstimate);
    return () => window.removeEventListener(ESTIMATE_EVENT, onEstimate);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setFieldError(t.errorName);
      return;
    }
    if (digits.length < 9 || digits.length > 15) {
      setFieldError(t.errorPhone);
      return;
    }
    setFieldError('');
    setStatus('sending');

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          objectType,
          area,
          comment,
          estimate: estimate?.summary ?? '',
          lang,
          website,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      setName('');
      setPhone('+996 ');
      setObjectType('');
      setArea('');
      setComment('');
      setEstimate(null);
    } catch {
      setStatus('error');
    }
  };

  const fallbackText = [t.waFallbackIntro, name && `${t.nameLabel}: ${name}`, estimate?.summary, comment]
    .filter(Boolean)
    .join('\n');

  return (
    <section id="lead" className="py-16 sm:py-20 bg-[#F8FAFC] blueprint-grid-light border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-sm font-medium text-[#0284C7] mb-2">{t.kicker}</p>
          <h2
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A192F] mb-3"
            style={{ textWrap: 'balance' }}
          >
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">{t.subtitle}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
          {status === 'success' ? (
            <div className="text-center py-8" role="status">
              <CheckCircle2 className="w-12 h-12 text-[#16A34A] mx-auto mb-4" aria-hidden="true" />
              <h3 className="text-lg font-bold text-[#0A192F] mb-2">{t.successTitle}</h3>
              <p className="text-sm text-slate-600 mb-6">{t.successText}</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="text-sm font-semibold text-[#0284C7] hover:underline"
              >
                {t.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {estimate && (
                <div className="flex items-start gap-3 rounded-lg border border-[#BAE6FD] bg-[#F0F9FF] p-3.5 text-sm">
                  <Calculator className="w-5 h-5 shrink-0 text-[#0284C7] mt-0.5" aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#0A192F]">{t.estimateAttached}</p>
                    <p className="text-slate-600 whitespace-pre-line mt-1 text-xs leading-relaxed">
                      {estimate.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEstimate(null)}
                    className="shrink-0 rounded p-1 text-slate-400 hover:text-slate-700 hover:bg-white"
                    aria-label={t.estimateRemove}
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-sm font-medium text-[#0A192F] mb-1.5">
                    {t.nameLabel} <span className="text-red-500">*</span>
                  </span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <span className="block text-sm font-medium text-[#0A192F] mb-1.5">
                    {t.phoneLabel} <span className="text-red-500">*</span>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`${inputClass} font-mono tabular-nums`}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-sm font-medium text-[#0A192F] mb-1.5">{t.objectLabel}</span>
                  <select
                    name="objectType"
                    value={objectType}
                    onChange={(e) => setObjectType(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">{t.objectPlaceholder}</option>
                    {objectOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                    {objectType && !objectOptions.includes(objectType) && (
                      <option value={objectType}>{objectType}</option>
                    )}
                  </select>
                </label>
                <label className="block">
                  <span className="block text-sm font-medium text-[#0A192F] mb-1.5">{t.areaLabel}</span>
                  <input
                    type="text"
                    name="area"
                    inputMode="numeric"
                    maxLength={5}
                    value={area}
                    onChange={(e) => setArea(e.target.value.replace(/\D/g, ''))}
                    placeholder="150"
                    className={`${inputClass} font-mono tabular-nums`}
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-sm font-medium text-[#0A192F] mb-1.5">{t.commentLabel}</span>
                <textarea
                  name="comment"
                  rows={3}
                  maxLength={1000}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t.commentPlaceholder}
                  className={`${inputClass} resize-y`}
                />
              </label>

              {/* Скрытое поле: люди его не видят, спам-боты заполняют */}
              <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </label>
              </div>

              {fieldError && (
                <p className="text-sm text-red-600" role="alert">
                  {fieldError}
                </p>
              )}

              {status === 'error' && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-700" role="alert">
                  <p className="mb-2">{t.errorSend}</p>
                  <a
                    href={whatsappUrl(fallbackText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#15803D] hover:underline"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    {t.errorWa}
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#0A192F] text-white text-sm sm:text-base font-semibold hover:bg-[#13294B] disabled:opacity-60 transition-colors"
              >
                {status === 'sending' ? (
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-5 h-5" aria-hidden="true" />
                )}
                {status === 'sending' ? t.sending : t.submit}
              </button>
              <p className="text-xs text-slate-500 text-center">{t.privacy}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
