import React, { useState } from 'react';
import { Calculator, Check, Copy, MessageCircle, RotateCcw, Send } from 'lucide-react';
import { Lang, TRANSLATIONS } from '../i18n/translations';
import { formatNumber, whatsappUrl } from '../config';
import { ESTIMATE_EVENT, EstimateDetail } from './LeadForm';

type ObjectTypeId = 'house' | 'commercial';

const AREA_PRESETS = [80, 120, 180, 250, 350];

function formatSom(amount: number, currency: string): string {
  return `${formatNumber(amount)} ${currency}`;
}

interface CalculatorSectionProps {
  lang: Lang;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({ lang }) => {
  const [objectType, setObjectType] = useState<ObjectTypeId>('house');
  const [areaInput, setAreaInput] = useState<string>('150');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [copied, setCopied] = useState<boolean>(false);

  const t = TRANSLATIONS[lang].calculator;
  const activeConfig = t.objectTypes.find((item) => item.id === objectType) ?? t.objectTypes[0];

  const parsedArea = Number.parseFloat(areaInput);
  const validArea =
    Number.isFinite(parsedArea) && parsedArea > 0 ? Math.min(Math.round(parsedArea), 5000) : 0;

  const rawBaseCost = validArea * activeConfig.ratePerSqm;
  const baseCost = validArea > 0 ? Math.max(activeConfig.minPrice, rawBaseCost) : 0;
  const isMinApplied = validArea > 0 && rawBaseCost < activeConfig.minPrice;

  const addonsCost = t.addons.reduce(
    (sum, item) => (selectedAddons.includes(item.id) ? sum + item.price : sum),
    0
  );

  const totalCost = validArea > 0 ? baseCost + addonsCost : 0;

  const estimatedDays =
    validArea === 0
      ? '—'
      : validArea <= 250 && selectedAddons.length <= 1
        ? t.daysShort
        : t.daysLong;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAreaInput(e.target.value);
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '' || /^\d{0,4}$/.test(val)) {
      setAreaInput(val);
    }
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setObjectType('house');
    setAreaInput('150');
    setSelectedAddons([]);
  };

  const selectedAddonNames = t.addons
    .filter((a) => selectedAddons.includes(a.id))
    .map((a) => a.label);

  const addonsText = selectedAddonNames.length > 0 ? selectedAddonNames.join(', ') : t.waNoAddons;

  const summaryText =
    validArea > 0
      ? `${t.waIntro}\n- ${t.waObject}: ${activeConfig.label}\n- ${t.waArea}: ${validArea} м²\n- ${t.waAddons}: ${addonsText}\n- ${t.waPrice}: ${formatSom(totalCost, t.currency)}.\n${t.waOutro}`
      : t.waFallback;

  const waUrl = whatsappUrl(summaryText);

  const handleSendLead = () => {
    if (validArea === 0) return;
    window.dispatchEvent(
      new CustomEvent<EstimateDetail>(ESTIMATE_EVENT, {
        detail: { objectType: activeConfig.label, area: validArea, summary: summaryText },
      })
    );
    document.getElementById('lead')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopySummary = async () => {
    if (validArea === 0) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="calculator" className="py-16 sm:py-20 bg-[#F8FAFC] blueprint-grid-light border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Controls */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-2">
                <div className="flex items-center gap-2 text-sm font-medium text-[#0284C7]">
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>{t.kicker}</span>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0A192F] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.reset}</span>
                </button>
              </div>

              <h2
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A192F] mb-3"
                style={{ textWrap: 'balance' }}
              >
                {t.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 mb-6">
                {t.subtitle}
              </p>

              {/* Object Type Selector */}
              <div className="mb-6">
                <span className="block text-sm font-semibold text-[#0A192F] mb-2">
                  {t.objectTypeLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-1 bg-[#F1F5F9] rounded-lg">
                  {t.objectTypes.map((type) => {
                    const isActive = objectType === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setObjectType(type.id)}
                        className={`px-3.5 py-2.5 rounded-md text-left transition-colors duration-150 ${
                          isActive
                            ? 'bg-white text-[#0A192F] shadow-xs border border-slate-200'
                            : 'text-slate-600 hover:text-[#0A192F]'
                        }`}
                      >
                        <div className="text-sm font-bold">{type.label}</div>
                        <div className="text-xs font-mono text-[#0284C7] mt-0.5 tabular-nums">
                          {type.note}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Numeric Input + Unit */}
              <div className="mb-5">
                <label htmlFor="area-sqm" className="block text-sm font-semibold text-[#0A192F] mb-2">
                  {t.areaLabel}
                </label>
                <div className="relative flex items-center">
                  <input
                    id="area-sqm"
                    type="text"
                    inputMode="numeric"
                    value={areaInput}
                    onChange={handleNumberChange}
                    placeholder={t.areaPlaceholder}
                    className="w-full h-12 px-4 pr-14 text-lg font-mono font-bold text-[#0A192F] bg-[#F8FAFC] border border-slate-300 rounded-lg focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 tabular-nums"
                  />
                  <span className="absolute right-4 font-mono text-sm font-semibold text-slate-500 pointer-events-none">
                    м²
                  </span>
                </div>
                {validArea === 0 && (
                  <p className="mt-2 text-xs text-amber-700 font-medium">
                    {t.areaError}
                  </p>
                )}
              </div>

              {/* Range Slider */}
              <div className="mb-6">
                <input
                  type="range"
                  aria-label={t.sliderAria}
                  min={40}
                  max={600}
                  step={5}
                  value={Math.min(Math.max(validArea || 40, 40), 600)}
                  onChange={handleSliderChange}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0284C7]"
                />
                <div className="flex justify-between text-xs font-mono text-slate-400 mt-1.5 tabular-nums">
                  <span>40 м²</span>
                  <span>200 м²</span>
                  <span>400 м²</span>
                  <span>600 м²</span>
                </div>
              </div>

              {/* Quick Area Presets */}
              <div className="mb-6">
                <p className="text-xs font-medium text-slate-500 mb-2">
                  {t.presetsLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {AREA_PRESETS.map((preset) => {
                    const isSelected = validArea === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAreaInput(String(preset))}
                        className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md border transition-colors duration-150 tabular-nums whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-[#0A192F] text-white border-[#0A192F]'
                            : 'bg-[#F8FAFC] text-[#0A192F] border-slate-200 hover:border-[#0284C7]'
                        }`}
                      >
                        {preset} м²
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Optional Engineering Add-ons */}
            <div className="pt-5 border-t border-slate-200">
              <p className="text-sm font-semibold text-[#0A192F] mb-3">
                {t.addonsLabel}
              </p>
              <div className="space-y-2.5">
                {t.addons.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border cursor-pointer transition-colors duration-150 ${
                        checked
                          ? 'bg-[#E0F2FE]/40 border-[#0284C7]'
                          : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-3 text-sm text-[#0A192F] font-medium">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="w-4 h-4 accent-[#0284C7] rounded"
                        />
                        <span>{addon.label}</span>
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums whitespace-nowrap shrink-0">
                        +{formatSom(addon.price, t.currency)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Calculation Result Panel */}
          <div className="lg:col-span-5 bg-[#0A192F] text-white border border-[#1D3557] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-[#38BDF8] mb-5 pb-4 border-b border-[#1D3557]">
                {t.resultHeader}
              </p>

              <div className="mb-6">
                <span className="block text-sm text-slate-300 mb-1.5">
                  {t.resultTotalLabel}
                </span>
                <div className="font-mono text-3xl sm:text-4xl font-extrabold text-white tabular-nums tracking-tight">
                  {validArea > 0 ? formatSom(totalCost, t.currency) : '—'}
                </div>
                {isMinApplied && (
                  <p className="mt-2 text-xs text-[#38BDF8]">
                    {t.minNotice(formatSom(activeConfig.minPrice, t.currency))}
                  </p>
                )}
              </div>

              <dl className="space-y-3.5 py-5 border-y border-[#1D3557] text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">{t.summaryRows.type}</dt>
                  <dd className="font-semibold text-white text-right">
                    {activeConfig.label}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">{t.summaryRows.area}</dt>
                  <dd className="font-mono font-semibold text-white tabular-nums">
                    {validArea > 0 ? `${validArea} м²` : '—'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">{t.summaryRows.base}</dt>
                  <dd className="font-mono font-semibold text-white tabular-nums">
                    {validArea > 0 ? formatSom(baseCost, t.currency) : '—'}
                  </dd>
                </div>
                {addonsCost > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">{t.summaryRows.addons}</dt>
                    <dd className="font-mono font-semibold text-[#38BDF8] tabular-nums">
                      +{formatSom(addonsCost, t.currency)}
                    </dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">{t.summaryRows.duration}</dt>
                  <dd className="font-mono font-semibold text-[#38BDF8] tabular-nums">{estimatedDays}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">{t.summaryRows.format}</dt>
                  <dd className="font-mono font-semibold text-white">PDF + AutoCAD DWG</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={handleCopySummary}
                disabled={validArea === 0}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-200 bg-[#112240] hover:bg-[#1D3557] disabled:opacity-50 border border-[#1D3557] rounded-lg transition-colors duration-150"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#4ADE80]" aria-hidden="true" />
                    <span>{t.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>{t.copyBtn}</span>
                  </>
                )}
              </button>

              <p className="text-xs text-slate-400 text-center">
                {t.disclaimer}
              </p>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.sendWa}</span>
              </a>

              <button
                type="button"
                onClick={handleSendLead}
                disabled={validArea === 0}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-transparent hover:bg-[#112240] disabled:opacity-50 border border-[#38BDF8]/60 rounded-lg transition-colors duration-150"
              >
                <Send className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <span>{t.sendLead}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
