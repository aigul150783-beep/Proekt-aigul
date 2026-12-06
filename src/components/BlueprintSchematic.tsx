import React from 'react';
import { Lang, TRANSLATIONS } from '../i18n/translations';

export type CadLayer = 'all' | 'cold' | 'hot' | 'sewer';

interface HeroSchematicProps {
  activeLayer: CadLayer;
  lang: Lang;
}

export const HeroSchematic: React.FC<HeroSchematicProps> = ({ activeLayer, lang }) => {
  const showCold = activeLayer === 'all' || activeLayer === 'cold';
  const showHot = activeLayer === 'all' || activeLayer === 'hot';
  const showSewer = activeLayer === 'all' || activeLayer === 'sewer';
  const labels = TRANSLATIONS[lang].hero.schematic;

  return (
    <svg
      viewBox="0 0 640 460"
      className="w-full h-auto block select-none"
      role="img"
      aria-label={labels.aria}
    >
      <defs>
        <pattern id="cad-grid-sm" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#38BDF8" strokeWidth="0.35" strokeOpacity="0.16" />
        </pattern>
        <pattern id="cad-grid-lg" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="url(#cad-grid-sm)" />
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#38BDF8" strokeWidth="0.7" strokeOpacity="0.28" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="640" height="460" fill="#0A192F" />
      <rect x="0" y="0" width="640" height="460" fill="url(#cad-grid-lg)" />

      <rect x="14" y="14" width="612" height="432" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.55" />
      <rect x="18" y="18" width="604" height="424" fill="none" stroke="#38BDF8" strokeWidth="0.5" strokeOpacity="0.3" />

      {/* Dimension Lines */}
      <g stroke="#94A3B8" strokeWidth="0.7" strokeOpacity="0.65" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9">
        <line x1="60" y1="40" x2="560" y2="40" />
        <line x1="60" y1="34" x2="60" y2="54" />
        <line x1="320" y1="34" x2="320" y2="54" />
        <line x1="560" y1="34" x2="560" y2="54" />
        <text x="190" y="34" textAnchor="middle">4 800 мм</text>
        <text x="440" y="34" textAnchor="middle">3 600 мм</text>

        <line x1="38" y1="60" x2="38" y2="360" />
        <line x1="32" y1="60" x2="52" y2="60" />
        <line x1="32" y1="215" x2="52" y2="215" />
        <line x1="32" y1="360" x2="52" y2="360" />
        <text x="32" y="140" textAnchor="middle" transform="rotate(-90 32 140)">3 200 мм</text>
        <text x="32" y="290" textAnchor="middle" transform="rotate(-90 32 290)">2 900 мм</text>
      </g>

      {/* Architectural Walls */}
      <g stroke="#E2E8F0" strokeWidth="3" fill="none" strokeOpacity="0.85">
        <path d="M 60 60 H 560 V 360 H 60 Z" />
        <line x1="320" y1="60" x2="320" y2="245" />
        <line x1="320" y1="285" x2="320" y2="360" />
        <line x1="60" y1="215" x2="215" y2="215" />
        <line x1="255" y1="215" x2="320" y2="215" />
      </g>

      {/* Room Labels */}
      <g fill="#94A3B8" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="600" opacity="0.85">
        <text x="76" y="82">{labels.bath}</text>
        <text x="336" y="82">{labels.kitchen}</text>
        <text x="76" y="236">{labels.boiler}</text>
      </g>

      {/* Plumbing Fixtures */}
      <g stroke="#CBD5E1" strokeWidth="1" fill="#112240" fillOpacity="0.55">
        <rect x="72" y="96" width="110" height="52" rx="4" />
        <rect x="78" y="102" width="98" height="40" rx="14" fill="none" strokeOpacity="0.7" />
        <rect x="210" y="66" width="38" height="28" rx="4" />
        <circle cx="229" cy="80" r="4" fill="none" />
        <rect x="266" y="66" width="34" height="16" rx="2" />
        <ellipse cx="283" cy="96" rx="13" ry="16" />
        <rect x="430" y="66" width="68" height="36" rx="3" />
        <rect x="438" y="72" width="24" height="24" rx="2" fill="none" />
        <circle cx="480" cy="84" r="9" fill="none" />
        <rect x="76" y="260" width="52" height="72" rx="3" />
        <line x1="84" y1="274" x2="120" y2="274" />
        <line x1="84" y1="286" x2="120" y2="286" />
        <line x1="84" y1="298" x2="120" y2="298" />
      </g>

      {/* Cold Water (В1) */}
      <g style={{ opacity: showCold ? 1 : 0.12, transition: 'opacity 180ms ease' }}>
        <g stroke="#38BDF8" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 102 360 V 332" />
          <path d="M 102 260 V 180 H 229 V 94" />
          <path d="M 140 180 V 122 H 127" />
          <path d="M 229 180 H 283 V 112" />
          <path d="M 283 180 H 450 V 102" />
        </g>
        <g fill="#0A192F" stroke="#38BDF8" strokeWidth="1.5">
          <circle cx="102" cy="346" r="5" />
          <polygon points="154,175 164,180 154,185" fill="#38BDF8" />
          <polygon points="174,175 164,180 174,185" fill="#38BDF8" />
        </g>
        <g fill="#38BDF8" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
          <text x="114" y="349">В1 Ø25 PP-R</text>
          <text x="180" y="170">В1 Ø20</text>
          <text x="360" y="170">{labels.kitchenDir}</text>
        </g>
      </g>

      {/* Hot Water (Т3) */}
      <g style={{ opacity: showHot ? 1 : 0.12, transition: 'opacity 180ms ease' }}>
        <g stroke="#F59E0B" strokeWidth="2" strokeDasharray="7 4" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 116 260 V 192 H 218 V 94" />
          <path d="M 152 192 V 132 H 127" />
          <path d="M 218 192 H 466 V 102" />
        </g>
        <g fill="#FBBF24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
          <text x="180" y="206">Т3 Ø20</text>
          <text x="360" y="206">{labels.hotLabel}</text>
        </g>
      </g>

      {/* Sewerage (К1) */}
      <g style={{ opacity: showSewer ? 1 : 0.12, transition: 'opacity 180ms ease' }}>
        <g stroke="#0EA5E9" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 283 114 V 144 H 520 V 390" />
          <path d="M 127 122 V 144 H 283" strokeWidth="2.4" />
          <path d="M 229 94 V 144" strokeWidth="2.4" />
          <path d="M 480 102 V 144" strokeWidth="2.4" />
        </g>
        <circle cx="520" cy="144" r="8" fill="#0A192F" stroke="#0EA5E9" strokeWidth="2.2" />
        <circle cx="520" cy="144" r="3" fill="#38BDF8" />
        <g fill="#7DD3FC" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
          <text x="332" y="135">К1 Ø110 · i=0.02 →</text>
          <text x="148" y="135">К1 Ø50 · i=0.03</text>
          <text x="534" y="147">Ст.К1-1</text>
          <text x="405" y="382">{labels.septicDir}</text>
        </g>
      </g>

      {/* Title Block */}
      <g transform="translate(362, 376)">
        <rect x="0" y="0" width="252" height="60" fill="#06101F" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.65" />
        <line x1="0" y1="20" x2="252" y2="20" stroke="#38BDF8" strokeWidth="0.6" strokeOpacity="0.45" />
        <line x1="0" y1="40" x2="252" y2="40" stroke="#38BDF8" strokeWidth="0.6" strokeOpacity="0.45" />
        <line x1="165" y1="0" x2="165" y2="60" stroke="#38BDF8" strokeWidth="0.6" strokeOpacity="0.45" />
        <text x="8" y="14" fill="#E2E8F0" fontFamily="Manrope, sans-serif" fontSize="9" fontWeight="700">
          {labels.stampTitle}
        </text>
        <text x="8" y="34" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          СНиП 2.04.01-85* · AutoCAD DWG
        </text>
        <text x="8" y="53" fill="#38BDF8" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          {labels.stampAuthor}
        </text>
        <text x="208" y="14" textAnchor="middle" fill="#38BDF8" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">
          {labels.stampPage}
        </text>
        <text x="208" y="34" textAnchor="middle" fill="#E2E8F0" fontFamily="JetBrains Mono, monospace" fontSize="9">
          M 1:50
        </text>
        <text x="208" y="53" textAnchor="middle" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          ВК-01
        </text>
      </g>
    </svg>
  );
};
