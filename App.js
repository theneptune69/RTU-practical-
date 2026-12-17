// =========================================================================
// PRINCE KUMAR • RTU CHEMISTRY PRACTICAL STUDIO (CDPC102)
// Complete app logic: 8 Practicals, 8 Labelled SVG Diagrams, 12 Equipments,
// 55+ Viva Q&As, 3D Three.js Live Simulator, Calculators & Flashcard Quiz.
// =========================================================================

const DIAGRAMS = {
  edta: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial,sans-serif">
    <rect width="560" height="220" fill="#fff"/>
    <rect x="95" y="198" width="150" height="9" rx="2" fill="#334155"/>
    <rect x="122" y="16" width="6" height="182" fill="#475569"/>
    <rect x="128" y="64" width="58" height="5" fill="#64748b"/>
    <rect x="186" y="24" width="11" height="106" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M186 40 Q191.5 44 197 40" fill="none" stroke="#0284c7" stroke-width="2"/>
    <rect x="180" y="130" width="23" height="6" rx="2" fill="#0f4c5c"/>
    <polygon points="189,136 194,136 191.5,148" fill="#e0f2fe" stroke="#0f172a" stroke-width="1"/>
    <circle cx="191.5" cy="154" r="2" fill="#0284c7"/>
    <rect x="150" y="191" width="84" height="7" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
    <path d="M184 159 L199 159 L199 169 L219 189 Q220 191 216 191 L167 191 Q163 191 164 189 L184 169 Z" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M174 179 L209 179 L217 189 Q218 190 215 190 L168 190 Q165 190 166 189 Z" fill="#fda4af" stroke="#be123c" stroke-width="1"/>
    <g stroke="#334155" stroke-width="1"><line x1="197" y1="42" x2="245" y2="42"/><line x1="197" y1="88" x2="245" y2="88"/><line x1="122" y1="108" x2="80" y2="108"/><line x1="215" y1="178" x2="250" y2="170"/><line x1="234" y1="194" x2="250" y2="194"/></g>
    <g font-size="10.5" fill="#0f172a" font-weight="600">
      <text x="250" y="46">Lower Meniscus (0.0 mL)</text>
      <text x="250" y="92">50 mL Burette (EDTA)</text>
      <text x="75" y="112" text-anchor="end">Retort Stand</text>
      <text x="255" y="174">Water + Buffer (pH 9–10) + EBT</text>
      <text x="255" y="198">White Porcelain Tile</text>
    </g>
    <rect x="385" y="34" width="155" height="72" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="462" y="54" font-size="10" font-weight="700" text-anchor="middle" fill="#0f4c5c">End Point Change</text>
    <rect x="398" y="64" width="48" height="22" rx="4" fill="#be123c"/><text x="422" y="79" font-size="9" font-weight="700" text-anchor="middle" fill="#fff">Wine Red</text>
    <text x="462" y="79" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">&rarr;</text>
    <rect x="478" y="64" width="48" height="22" rx="4" fill="#0284c7"/><text x="502" y="79" font-size="9" font-weight="700" text-anchor="middle" fill="#fff">Sky Blue</text>
  </svg>`,
  iodo: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial,sans-serif">
    <rect width="560" height="220" fill="#fff"/>
    <rect x="85" y="198" width="145" height="8" rx="2" fill="#334155"/>
    <rect x="112" y="18" width="6" height="180" fill="#475569"/>
    <rect x="118" y="62" width="56" height="5" fill="#64748b"/>
    <rect x="174" y="24" width="11" height="106" fill="#f0f9ff" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="168" y="130" width="23" height="6" rx="2" fill="#0f4c5c"/>
    <path d="M172 156 L187 156 L187 168 L208 189 Q209 191 205 191 L154 191 Q150 191 151 189 L172 168 Z" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M161 178 L198 178 L206 189 L153 189 Z" fill="#fde68a" stroke="#b45309" stroke-width="1"/>
    <g stroke="#334155" stroke-width="1"><line x1="185" y1="68" x2="230" y2="68"/><line x1="198" y1="180" x2="230" y2="176"/></g>
    <g font-size="10.5" fill="#0f172a" font-weight="600">
      <text x="235" y="72">Hypo (Na2S2O3)</text>
      <text x="235" y="176">CuSO4 + 10% KI</text>
      <text x="235" y="190" font-size="9" fill="#475569">(+ Starch &amp; KSCN)</text>
    </g>
    <rect x="365" y="24" width="175" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="452" y="44" font-size="10" font-weight="700" text-anchor="middle" fill="#0f4c5c">3-Stage Colour Shift</text>
    <rect x="380" y="54" width="145" height="30" rx="5" fill="#fef3c7" stroke="#d97706"/><text x="452" y="73" font-size="9.5" font-weight="700" text-anchor="middle" fill="#92400e">1. Brown &rarr; Pale Yellow</text>
    <text x="452" y="99" font-size="9" font-weight="700" text-anchor="middle" fill="#475569">&darr; Add Starch + KSCN</text>
    <rect x="380" y="106" width="145" height="30" rx="5" fill="#1e3a8a"/><text x="452" y="125" font-size="9.5" font-weight="700" text-anchor="middle" fill="#fff">2. Deep Blue-Black</text>
    <text x="452" y="151" font-size="9" font-weight="700" text-anchor="middle" fill="#475569">&darr; Dropwise Hypo</text>
    <rect x="380" y="158" width="145" height="26" rx="5" fill="#fff" stroke="#0f4c5c" stroke-width="1.4"/><text x="452" y="175" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0f4c5c">3. Milky White (End)</text>
  </svg>`,
  flash: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial,sans-serif">
    <rect width="560" height="220" fill="#fff"/>
    <rect x="190" y="202" width="150" height="6" fill="#334155"/>
    <line x1="210" y1="164" x2="200" y2="202" stroke="#334155" stroke-width="4"/>
    <line x1="320" y1="164" x2="330" y2="202" stroke="#334155" stroke-width="4"/>
    <rect x="260" y="178" width="12" height="24" fill="#64748b"/>
    <path d="M261 178 Q266 164 271 178 Z" fill="#f97316"/>
    <rect x="200" y="88" width="130" height="76" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="224" y="94" width="82" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
    <rect x="216" y="82" width="98" height="10" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>
    <rect x="242" y="22" width="6" height="114" rx="2" fill="#fff" stroke="#0f172a" stroke-width="1.2"/>
    <circle cx="245" cy="138" r="3.5" fill="#dc2626"/>
    <line x1="278" y1="30" x2="278" y2="145" stroke="#334155" stroke-width="2"/>
    <rect x="270" y="25" width="16" height="6" rx="2" fill="#0f4c5c"/>
    <path d="M230 82 L230 60 L205 60" fill="none" stroke="#475569" stroke-width="2"/>
    <polygon points="227,76 233,76 230,68" fill="#f59e0b"/>
    <g stroke="#334155" stroke-width="1"><line x1="242" y1="34" x2="170" y2="34"/><line x1="205" y1="60" x2="170" y2="60"/><line x1="200" y1="126" x2="170" y2="126"/><line x1="286" y1="28" x2="360" y2="28"/><line x1="306" y1="118" x2="360" y2="118"/><line x1="330" y1="160" x2="360" y2="160"/></g>
    <g font-size="10.5" fill="#0f172a" font-weight="600">
      <text x="165" y="38" text-anchor="end">Thermometer</text>
      <text x="165" y="64" text-anchor="end">Pilot Test Flame</text>
      <text x="165" y="130" text-anchor="end">Air Bath Jacket</text>
      <text x="365" y="32">Stirrer Handle</text>
      <text x="365" y="122">Brass Oil Cup</text>
      <text x="365" y="164">Tripod Stand</text>
    </g>
  </svg>`,
  redwood: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial,sans-serif">
    <rect width="560" height="220" fill="#fff"/>
    <rect x="180" y="198" width="150" height="6" fill="#334155"/>
    <line x1="196" y1="138" x2="196" y2="198" stroke="#334155" stroke-width="4"/>
    <line x1="314" y1="138" x2="314" y2="198" stroke="#334155" stroke-width="4"/>
    <rect x="190" y="56" width="130" height="82" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.4"/>
    <polygon points="190,104 150,128 158,136 190,120" fill="#bae6fd" stroke="#0f172a" stroke-width="1.3"/>
    <path d="M225 56 L225 126 Q225 133 234 133 L276 133 Q285 133 285 126 L285 56 Z" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
    <line x1="255" y1="26" x2="255" y2="129" stroke="#0f4c5c" stroke-width="2"/>
    <circle cx="255" cy="131" r="4.5" fill="#0f4c5c"/>
    <line x1="255" y1="136" x2="255" y2="162" stroke="#d97706" stroke-width="2" stroke-dasharray="3 2"/>
    <circle cx="255" cy="180" r="15" fill="#fef3c7" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="251" y="158" width="8" height="10" fill="#fff" stroke="#0f172a" stroke-width="1.2"/>
    <g stroke="#334155" stroke-width="1"><line x1="190" y1="78" x2="145" y2="78"/><line x1="154" y1="130" x2="120" y2="130"/><line x1="285" y1="72" x2="355" y2="72"/><line x1="260" y1="131" x2="355" y2="122"/><line x1="270" y1="180" x2="355" y2="180"/></g>
    <g font-size="10.5" fill="#0f172a" font-weight="600">
      <text x="140" y="82" text-anchor="end">Water Bath</text>
      <text x="115" y="134" text-anchor="end">Side Tube</text>
      <text x="360" y="76">Silvered Oil Cup</text>
      <text x="360" y="126">Ball Valve + Agate Jet</text>
      <text x="360" y="184">50 mL Kohlrausch Flask</text>
    </g>
  </svg>`,
  cloud: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial,sans-serif">
    <rect width="560" height="220" fill="#fff"/>
    <rect x="115" y="50" width="145" height="148" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="150" y="45" width="75" height="122" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="152" y="156" width="71" height="10" fill="#d6b88d" stroke="#78350f"/>
    <rect x="166" y="36" width="43" height="120" fill="#fef3c7" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="170" y="28" width="35" height="10" fill="#d6b88d" stroke="#78350f"/>
    <rect x="184" y="10" width="6" height="126" rx="2" fill="#fff" stroke="#0f172a" stroke-width="1.2"/>
    <circle cx="187" cy="138" r="3.5" fill="#dc2626"/>
    <g stroke="#334155" stroke-width="1"><line x1="184" y1="20" x2="90" y2="20"/><line x1="166" y1="84" x2="90" y2="84"/><line x1="225" y1="68" x2="290" y2="68"/><line x1="260" y1="120" x2="290" y2="120"/></g>
    <g font-size="10.5" fill="#0f172a" font-weight="600">
      <text x="85" y="24" text-anchor="end">Thermometer</text>
      <text x="85" y="88" text-anchor="end">Oil Test Jar</text>
      <text x="295" y="72">Air Jacket</text>
      <text x="295" y="124">Ice + NaCl Bath</text>
    </g>
    <rect x="415" y="42" width="125" height="135" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="477" y="62" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0f4c5c">Pour Check (5s)</text>
    <g transform="translate(477,112) rotate(78)"><rect x="-14" y="-36" width="28" height="72" rx="3" fill="#fef3c7" stroke="#0f172a"/></g>
    <text x="477" y="160" font-size="9" font-weight="600" text-anchor="middle" fill="#334155">Add +3&deg;C at stop</text>
  </svg>`,
  coal: `<svg viewBox="0 0 560 180" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial,sans-serif">
    <rect width="560" height="180" fill="#fff"/>
    <rect x="16" y="18" width="164" height="142" rx="8" fill="#f8fafc" stroke="#0f4c5c" stroke-width="1.4"/>
    <text x="98" y="38" font-size="10" font-weight="700" text-anchor="middle" fill="#0f4c5c">1. Moisture (105°C)</text>
    <rect x="48" y="50" width="100" height="62" rx="4" fill="#e2e8f0" stroke="#334155"/><polygon points="84,82 112,82 108,98 88,98" fill="#fef3c7" stroke="#0f172a"/>
    <text x="98" y="136" font-size="9.5" text-anchor="middle" fill="#334155">Hot Air Oven • 1 hr</text>
    <rect x="198" y="18" width="164" height="142" rx="8" fill="#f8fafc" stroke="#c2410c" stroke-width="1.4"/>
    <text x="280" y="38" font-size="10" font-weight="700" text-anchor="middle" fill="#c2410c">2. Volatile (925°C)</text>
    <rect x="230" y="50" width="100" height="62" rx="4" fill="#fed7aa" stroke="#9a3412"/><polygon points="266,82 294,82 290,98 270,98" fill="#475569" stroke="#0f172a"/>
    <rect x="262" y="78" width="36" height="4" fill="#334155"/>
    <text x="280" y="136" font-size="9.5" text-anchor="middle" fill="#334155">Furnace (Lid) • 7 min</text>
    <rect x="380" y="18" width="164" height="142" rx="8" fill="#f8fafc" stroke="#0f4c5c" stroke-width="1.4"/>
    <text x="462" y="38" font-size="10" font-weight="700" text-anchor="middle" fill="#0f4c5c">3. Ash (725°C)</text>
    <rect x="412" y="50" width="100" height="62" rx="4" fill="#fffbeb" stroke="#d97706"/><polygon points="448,82 476,82 472,98 452,98" fill="#cbd5e1" stroke="#0f172a"/>
    <text x="462" y="136" font-size="9.5" text-anchor="middle" fill="#334155">Open Air • 30 min</text>
  </svg>`,
  para: `<svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial,sans-serif">
    <rect width="560" height="200" fill="#fff"/>
    <rect x="40" y="176" width="106" height="7" fill="#334155"/>
    <rect x="60" y="18" width="6" height="158" fill="#475569"/>
    <rect x="86" y="130" width="68" height="46" fill="#e0f2fe" stroke="#0f172a"/>
    <circle cx="120" cy="150" r="19" fill="#fef3c7" stroke="#0f172a"/>
    <rect x="111" y="36" width="18" height="84" rx="3" fill="#bae6fd" stroke="#0284c7"/>
    <line x1="129" y1="108" x2="156" y2="108" stroke="#0284c7" stroke-width="2"/><text x="160" y="111" font-size="9.5" font-weight="600" fill="#0369a1">Water In</text>
    <line x1="129" y1="48" x2="156" y2="48" stroke="#0284c7" stroke-width="2"/><text x="160" y="51" font-size="9.5" font-weight="600" fill="#0369a1">Water Out</text>
    <text x="160" y="80" font-size="10" font-weight="700" fill="#0f172a">Liebig Reflux Condenser</text>
    <text x="295" y="106" font-size="20" font-weight="700" fill="#0f4c5c">&rarr;</text>
    <rect x="342" y="84" width="76" height="78" fill="#e0f2fe" stroke="#0f172a"/>
    <rect x="355" y="94" width="50" height="58" fill="#fff" stroke="#0f172a"/>
    <text x="380" y="178" font-size="9.5" font-weight="600" text-anchor="middle" fill="#0f172a">Crushed Ice Bath</text>
    <polygon points="445,86 508,86 480,124 473,124" fill="#f8fafc" stroke="#0f172a"/>
    <rect x="453" y="128" width="46" height="34" fill="#fff" stroke="#0f172a"/>
    <text x="476" y="178" font-size="9.5" font-weight="600" text-anchor="middle" fill="#0f172a">Filter &amp; Dry</text>
  </svg>`,
  aspirin: `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial,sans-serif">
    <rect width="560" height="190" fill="#fff"/>
    <rect x="38" y="82" width="110" height="74" fill="#e0f2fe" stroke="#0f172a"/>
    <path d="M78 76 L94 76 L94 88 L112 144 Q113 148 109 148 L63 148 Q59 148 60 144 L78 88 Z" fill="#fef3c7" stroke="#0f172a"/>
    <rect x="126" y="28" width="5" height="98" fill="#fff" stroke="#0f172a"/>
    <circle cx="128.5" cy="128" r="3" fill="#dc2626"/>
    <text x="93" y="174" font-size="9.5" font-weight="600" text-anchor="middle" fill="#0f172a">1. Warm 50–60°C (15m)</text>
    <text x="190" y="122" font-size="18" font-weight="700" fill="#0f4c5c">&rarr;</text>
    <rect x="230" y="82" width="84" height="74" fill="#e0f2fe" stroke="#0f172a"/>
    <line x1="250" y1="52" x2="290" y2="148" stroke="#64748b" stroke-width="2.5"/>
    <text x="272" y="174" font-size="9.5" font-weight="600" text-anchor="middle" fill="#0f172a">2. Cold Water + Stir</text>
    <text x="355" y="122" font-size="18" font-weight="700" fill="#0f4c5c">&rarr;</text>
    <polygon points="396,78 474,78 439,120 431,120" fill="#f8fafc" stroke="#0f172a"/>
    <rect x="406" y="122" width="58" height="34" fill="#fff" stroke="#0f172a"/>
    <text x="435" y="174" font-size="9.5" font-weight="600" text-anchor="middle" fill="#0f172a">3. Filter &amp; Dry (MP 135°C)</text>
  </svg>`
};

const EXPERIMENTS = [
  {
    id: 'edta', num: '01', short: 'EDTA Titration', title: 'Hardness of Water by EDTA Method',
    aim: 'Determine total, permanent, and temporary hardness of a water sample using standard EDTA solution.',
    apparatus: '50 mL burette, retort stand, 10 mL pipette, 250 mL conical flask, funnel, white porcelain tile.',
    chemicals: '0.01 M EDTA, EBT indicator, NH₄Cl–NH₄OH buffer (pH 9–10), Standard/Unknown/Boiled water.',
    theory: 'Dissolved Ca²⁺ and Mg²⁺ salts cause water hardness. Bicarbonates cause temporary hardness (removed by boiling), while chlorides and sulphates cause permanent hardness. At pH 9–10, EBT binds weakly with metal ions to form a wine-red complex. EDTA steals those metal ions to form a far more stable colourless complex, releasing free EBT indicator to turn the solution sky blue.',
    reactions: [
      '[Ca²⁺/Mg²⁺] + EBT → [Ca²⁺/Mg²⁺–EBT] (Wine-red, unstable at pH 9–10)',
      '[Ca²⁺/Mg²⁺–EBT] + EDTA → [Ca²⁺/Mg²⁺–EDTA] (Stable, colourless) + EBT (Sky-blue)'
    ],
    procedure: [
      'Rinse and fill burette with EDTA solution up to 0.0 mL (lower meniscus).',
      'Standardisation (V₁): Pipette 10 mL standard hard water + 2 mL buffer + 2–3 drops EBT → titrate wine-red to sky-blue.',
      'Total Hardness (V₂): Repeat with 10 mL unknown hard water sample.',
      'Permanent Hardness (V₃): Boil 50 mL unknown water 15 min, cool, filter, dilute back to 50 mL; titrate 10 mL.'
    ],
    precautions: ['Maintain pH 9–10 using fresh buffer.', 'Avoid adding excess EBT.', 'Swirl continuously over white tile.'],
    result: 'Total = 1450 ppm | Permanent = 900 ppm | Temporary = 550 ppm (as CaCO₃).',
    headers: ['Titration', 'Sample Vol.', 'Initial', 'Final', 'Used'],
    rows: [['Standard Hard Water', '10.0 mL', '0.0', '10.0', 'V₁ = 10.0 mL'], ['Unknown Hard Water', '10.0 mL', '0.0', '14.5', 'V₂ = 14.5 mL'], ['Boiled Hard Water', '10.0 mL', '0.0', '9.0', 'V₃ = 9.0 mL']],
    modes: [{ key: 'std', label: 'Standard (10.0 mL)' }, { key: 'unk', label: 'Unknown (14.5 mL)' }, { key: 'boil', label: 'Boiled (9.0 mL)' }],
    steps: [{ pct: 0, text: 'Water + Buffer (pH 9–10) + EBT → Wine Red.' }, { pct: 45, text: 'EDTA captures free Ca²⁺/Mg²⁺ ions.' }, { pct: 80, text: 'Metal–EBT complex breaks → Violet transition.' }, { pct: 100, text: 'End Point! Free EBT → Sky Blue.' }],
    calcType: 'edta',
    viva: [
      { q: 'Full form of EDTA?', a: 'Ethylene Diamine Tetra Acetic Acid (used as disodium salt for easy dissolution).' },
      { q: 'Indicator and colour change?', a: 'Eriochrome Black-T (EBT); changes wine-red to sky-blue.' },
      { q: 'Why buffer at pH 9–10?', a: 'Below pH 7 EDTA weakens; above pH 11 Mg(OH)₂ precipitates.' },
      { q: 'Temporary vs permanent hardness ions?', a: 'Temporary: Ca/Mg bicarbonates. Permanent: Ca/Mg chlorides & sulphates.' },
      { q: 'What is ppm?', a: 'Parts per million = mg of CaCO₃ equivalent per litre of water.' },
      { q: 'Why express hardness as CaCO₃ equivalent?', a: 'Exact molar weight 100 makes math simple and it is the most insoluble salt.' },
      { q: 'If water is already soft, what colour appears on adding EBT?', a: 'Pure sky-blue immediately.' }
    ]
  },
  {
    id: 'iodo', num: '02', short: 'Iodometry', title: 'Strength of CuSO₄ by Iodometric Titration',
    aim: 'Determine normality and strength (g/L) of unknown CuSO₄ solution using standard hypo solution.',
    apparatus: '50 mL burette, 10 mL pipette, 250 mL conical flask, watch glass, funnel.',
    chemicals: 'Known CuSO₄ (N/40), Unknown CuSO₄, Hypo (Na₂S₂O₃), 10% KI, 10% KSCN, Fresh starch.',
    theory: 'In iodometry, iodine is liberated inside the flask by adding excess KI to CuSO₄, producing white Cu₂I₂ precipitate and brown free I₂. Titrating this free I₂ with hypo fades the brown colour to pale yellow. Fresh starch forms a sharp blue-black complex; KSCN frees trapped I₂ so the end point turns milky white.',
    reactions: ['2CuSO₄ + 4KI → Cu₂I₂ ↓ + 2K₂SO₄ + I₂', 'I₂ + 2Na₂S₂O₃ → Na₂S₄O₆ + 2NaI'],
    procedure: [
      'Fill burette with hypo (Na₂S₂O₃) solution.',
      'Pipette 10 mL known CuSO₄ + 10 mL 10% KI; cover and keep in dark for 2 min.',
      'Titrate till pale yellow, add 1 mL fresh starch (blue-black) + 2 mL 10% KSCN.',
      'Finish dropwise till milky white (V₁). Repeat with unknown CuSO₄ (V₂).'
    ],
    precautions: ['Use freshly prepared starch only.', 'Do not add starch early when brown is strong.', 'Keep flask covered in dark after adding KI.'],
    result: 'Normality = 0.0226 N | Strength = 5.64 g/L.',
    headers: ['Solution (10 mL)', 'Initial', 'Final', 'Hypo Used'],
    rows: [['Known CuSO₄ (0.025 N)', '0.0', '8.2', 'V₁ = 8.2 mL'], ['Unknown CuSO₄', '0.0', '7.4', 'V₂ = 7.4 mL']],
    modes: [{ key: 'known', label: 'Known (8.2 mL)' }, { key: 'unk', label: 'Unknown (7.4 mL)' }],
    steps: [{ pct: 0, text: 'CuSO₄ + KI → Brown free I₂ + white Cu₂I₂.' }, { pct: 45, text: 'Hypo fades brown colour to pale straw yellow.' }, { pct: 70, text: 'Starch + KSCN added → Deep Blue-Black complex.' }, { pct: 100, text: 'End Point! Milky White precipitate.' }],
    calcType: 'iodo',
    viva: [
      { q: 'Formula of hypo solution?', a: 'Sodium thiosulphate pentahydrate, Na₂S₂O₃·5H₂O.' },
      { q: 'Why add 10% KSCN near end point?', a: 'Releases iodine stuck to solid Cu₂I₂ precipitate for accurate reading.' },
      { q: 'Why NOT add starch at the start?', a: 'Strong I₂ forms an irreversible complex with starch.' },
      { q: 'Iodimetry vs Iodometry?', a: 'Iodimetry uses standard I₂ directly; iodometry liberates I₂ first inside the flask.' },
      { q: 'Final colour at end point?', a: 'Milky white.' },
      { q: 'Product formed from hypo?', a: 'Sodium tetrathionate (Na₂S₄O₆).' }
    ]
  },
  {
    id: 'flash', num: '03', short: 'Flash & Fire Point', title: 'Flash & Fire Point (Pensky-Martens)',
    aim: 'Determine flash point and fire point of lubricating oil using Pensky-Martens Closed Cup Apparatus.',
    apparatus: 'Pensky-Martens brass cup, air bath, shutter lid, stirrer, pilot test burner, thermometer (0–360°C), Bunsen burner.',
    chemicals: 'Given lubricating oil sample.',
    theory: 'Flash Point is the lowest temperature where oil vapours produce a momentary blue flash with a test flame. Fire Point (5–10°C higher) is where vapours ignite and burn continuously for ≥ 5 seconds. Good lubricants require high flash points for machine safety.',
    reactions: ['Physical evaporation & ignition test — no chemical equation.'],
    procedure: [
      'Fill clean dry brass cup strictly to the internal pointer mark.',
      'Assemble lid, thermometer, stirrer, and pilot burner inside air bath.',
      'Heat slowly (~5°C/min) while stirring continuously.',
      'Every 1°C rise, pause stirring, introduce test flame for 1 sec; note flash (88°C) and sustained fire ≥5 sec (98°C).'
    ],
    precautions: ['Fill strictly to pointer.', 'Stop stirring during test flame.', 'Heat slowly and uniformly.'],
    result: 'Flash Point = 88°C | Fire Point = 98°C.',
    headers: ['S.No.', 'Temp.', 'Observation', 'Inference'],
    rows: [['1', '40–85°C', 'No flash', 'Below flash point'], ['2', '88°C', 'Momentary blue flash', 'Flash Point'], ['3', '98°C', 'Steady flame ≥5s', 'Fire Point']],
    modes: [{ key: 'std', label: 'Standard Oil (88°C / 98°C)' }],
    steps: [{ pct: 0, text: 'Oil heated slowly in brass cup surrounded by air bath.' }, { pct: 45, text: '40–85°C: No flash on applying test flame.' }, { pct: 76, text: '88°C: Momentary Blue Flash → FLASH POINT.' }, { pct: 100, text: '98°C: Burns steadily ≥ 5 sec → FIRE POINT.' }],
    calcType: 'none',
    viva: [
      { q: 'Define Flash Point.', a: 'Lowest temp giving enough vapour for a momentary flash with a test flame.' },
      { q: 'Define Fire Point.', a: 'Lowest temp where oil vapour burns continuously for at least 5 seconds.' },
      { q: 'Why use an air bath?', a: 'Provides uniform indirect heating without overheating the cup bottom.' },
      { q: 'Which is higher: Flash or Fire?', a: 'Fire point is always 5–10°C higher.' },
      { q: 'Closed Cup vs Open Cup?', a: 'Closed cup traps vapours, giving a slightly lower, safer value.' }
    ]
  },
  {
    id: 'redwood', num: '04', short: 'Redwood Viscometer', title: 'Viscosity by Redwood Viscometer No. 1',
    aim: 'Determine viscosity of lubricating oil in Redwood seconds at different temperatures.',
    apparatus: 'Redwood Viscometer No. 1, agate jet (1.62 mm), ball valve, water bath, 2 thermometers, 50 mL Kohlrausch flask, stopwatch.',
    chemicals: 'Given lubricating oil sample and bath water.',
    theory: 'Viscosity is a liquid’s internal resistance to flow. In Redwood No. 1, we measure the time in seconds required for 50 mL of oil to flow out through a fixed 1.62 mm agate jet at constant temperature.',
    reactions: ['Physical flow measurement — higher temp → lower viscosity → shorter flow time.'],
    procedure: [
      'Level the apparatus using base screws and close the jet with the ball valve.',
      'Fill water bath and pour oil to pointer mark inside silvered brass cup.',
      'Heat bath to desired temp (30°C, 40°C, 50°C, 60°C).',
      'Lift ball valve, start stopwatch, stop when oil hits 50 mL mark on Kohlrausch flask.'
    ],
    precautions: ['Keep strictly horizontal.', 'Clean & dry jet before filling.', 'Keep oil stream clear of flask wall.'],
    result: '142 s (30°C) → 108 s (40°C) → 82 s (50°C) → 64 s (60°C).',
    headers: ['Temp.', 'Flow Time (50 mL)', 'Inference'],
    rows: [['30°C', '142 sec', 'Highest viscosity'], ['40°C', '108 sec', 'Thins slightly'], ['50°C', '82 sec', 'Faster flow'], ['60°C', '64 sec', 'Lowest viscosity']],
    modes: [{ key: 't30', label: '30°C (142 s)' }, { key: 't40', label: '40°C (108 s)' }, { key: 't50', label: '50°C (82 s)' }, { key: 't60', label: '60°C (64 s)' }],
    steps: [{ pct: 0, text: 'Apparatus levelled, ball valve closed, oil at pointer.' }, { pct: 30, text: 'Bath heated via side tube to steady temperature.' }, { pct: 70, text: 'Ball valve lifted — smooth stream fills 50 mL flask.' }, { pct: 100, text: '50 mL mark reached! Stop watch for Redwood seconds.' }],
    calcType: 'none',
    viva: [
      { q: 'What is a Redwood second?', a: 'Time in seconds for 50 mL of oil to flow through the agate jet.' },
      { q: 'Jet diameter of Redwood No. 1?', a: '1.62 mm (No. 2 is 3.8 mm for very thick oils).' },
      { q: 'Why is the jet made of agate?', a: 'Extremely hard and inert so diameter never wears down.' },
      { q: 'Effect of temperature on viscosity?', a: 'Increases in temperature lower liquid viscosity.' }
    ]
  },
  {
    id: 'cloud', num: '05', short: 'Cloud & Pour Point', title: 'Cloud Point & Pour Point of Oil',
    aim: 'Determine cloud point and pour point of a given lubricating oil sample.',
    apparatus: 'Flat-bottomed test jar, air jacket, cork disc, gasket ring, ice-salt cooling bath, low-temp thermometer.',
    chemicals: 'Lubricating oil, crushed ice, common salt (NaCl).',
    theory: 'Dissolved paraffin wax crystallises when oil cools. Cloud Point is when haziness first appears; Pour Point is the lowest temperature where oil still flows when tilted horizontally for 5 seconds.',
    reactions: ['Physical wax crystallisation on cooling.'],
    procedure: [
      'Fill dry test jar with oil (~5 cm) and insert thermometer cork.',
      'Lower into air jacket placed inside ice + NaCl cooling bath.',
      'Check every 1°C drop for hazy wax cloud → Cloud Point (2°C).',
      'Check every 3°C drop by tilting horizontally 5 sec. When flow stops (−7°C), add +3°C → Pour Point (−4°C).'
    ],
    precautions: ['Keep sample moisture-free.', 'Inspect within 3 seconds.', 'Thermometer bulb must not touch glass wall.'],
    result: 'Cloud Point = 2°C | Pour Point = −4°C.',
    headers: ['Temp.', 'Appearance', 'Result'],
    rows: [['10°C', 'Clear oil', '—'], ['2°C', 'Hazy wax cloud', 'Cloud Point = 2°C'], ['−7°C', 'No flow for 5 sec', 'Pour = −4°C']],
    modes: [{ key: 'std', label: 'Ice + NaCl Bath' }],
    steps: [{ pct: 0, text: 'Clear oil at 10°C inside air jacket & ice-salt bath.' }, { pct: 45, text: '2°C: Tiny wax crystals appear → CLOUD POINT.' }, { pct: 78, text: '−7°C: Jar tilted horizontally 5s — no movement!' }, { pct: 100, text: 'Pour Point = −7°C + 3°C = −4°C.' }],
    calcType: 'none',
    viva: [
      { q: 'Why add +3°C for Pour Point?', a: 'Because checks happen every 3°C; adding 3°C gives the last temperature where flow still occurred.' },
      { q: 'Why mix NaCl with ice?', a: 'Creates a freezing mixture below 0°C.' },
      { q: 'Why use an air jacket?', a: 'Prevents sudden shock and ensures uniform cooling.' }
    ]
  },
  {
    id: 'coal', num: '06', short: 'Coal Analysis', title: 'Proximate Analysis of Coal',
    aim: 'Determine Moisture %, Volatile Matter %, Ash %, and Fixed Carbon % in coal.',
    apparatus: 'Silica crucible with lid, hot air oven, muffle furnace, desiccator, tongs, analytical balance.',
    chemicals: 'Finely powdered coal sample.',
    theory: 'Quickly evaluates coal fuel quality. High fixed carbon and low moisture/ash indicate superior coal.',
    reactions: ['Fixed Carbon % = 100 − (Moisture % + Volatile Matter % + Ash %)'],
    procedure: [
      'Moisture: Heat 1.000 g coal uncovered at 105–110°C for 1 hr; cool in desiccator & weigh.',
      'Volatile Matter: Cover with lid; heat at 925°C for 7 min; cool & weigh.',
      'Ash: Remove lid; heat at 725°C for 30 min until constant ash weight.',
      'Fixed Carbon: Subtract sum of M + VM + Ash from 100.'
    ],
    precautions: ['Use tongs for hot crucibles.', 'Always cool in desiccator.', 'Keep lid closed during VM test.'],
    result: 'Moisture = 4.50% | VM = 26.50% | Ash = 12.00% | Fixed Carbon = 57.00%.',
    headers: ['Component', 'Coal Wt.', 'Loss/Ash', 'Result %'],
    rows: [['Moisture', '1.000 g', '0.045 g', '4.50%'], ['Volatile Matter', '1.000 g', '0.265 g', '26.50%'], ['Ash', '1.000 g', '0.120 g', '12.00%'], ['Fixed Carbon', '—', '—', '57.00%']],
    modes: [{ key: 'm', label: 'Moisture (105°C)' }, { key: 'vm', label: 'VM (925°C)' }, { key: 'ash', label: 'Ash (725°C)' }],
    steps: [{ pct: 0, text: '1.000 g powdered coal weighed in silica crucible.' }, { pct: 35, text: '105°C oven (1 hr) → Moisture 4.50%.' }, { pct: 70, text: '925°C covered furnace (7 min) → VM 26.50%.' }, { pct: 100, text: '725°C open air (30 min) → Ash 12%, FC 57%.' }],
    calcType: 'coal',
    viva: [
      { q: 'Why cool in a desiccator?', a: 'Prevents hot dry coal from re-absorbing moisture from air.' },
      { q: 'Why cover crucible for VM?', a: 'To heat without air so fixed carbon doesn’t burn.' },
      { q: 'Proximate vs Ultimate analysis?', a: 'Proximate: M/VM/Ash/FC. Ultimate: elemental C, H, N, S, O.' }
    ]
  },
  {
    id: 'para', num: '07', short: 'Paracetamol', title: 'Preparation of Paracetamol',
    aim: 'Synthesise and purify paracetamol (N-acetyl-p-aminophenol) from p-aminophenol.',
    apparatus: '100 mL RB flask, Liebig reflux condenser, water bath, beaker, filter funnel, MP tube.',
    chemicals: 'p-Aminophenol (2.0 g), acetic anhydride (3.0 mL), distilled water, crushed ice.',
    theory: 'Selective N-acetylation converts the –NH₂ group of p-aminophenol into an amide (–NHCOCH₃), giving paracetamol (analgesic & antipyretic).',
    reactions: ['HO–C₆H₄–NH₂ + (CH₃CO)₂O → HO–C₆H₄–NHCOCH₃ + CH₃COOH'],
    procedure: [
      'Take 2.0 g p-aminophenol + 20 mL water + 3.0 mL acetic anhydride in RB flask.',
      'Reflux on boiling water bath for 15 minutes until clear.',
      'Pour slowly onto crushed ice with stirring to precipitate crude crystals.',
      'Filter, wash with ice-cold water, recrystallise from hot water, dry & check MP.'
    ],
    precautions: ['Handle acetic anhydride carefully.', 'Wash with ice-cold water only.', 'Dry well before checking MP.'],
    result: 'Pure white crystals | Yield ≈ 2.1 g (76%) | MP = 169°C.',
    headers: ['Property', 'Observed', 'Literature'],
    rows: [['Appearance', 'White needles', 'White crystalline'], ['Yield', '2.1 g (76%)', '70–85%'], ['Melting Point', '169°C', '169–170°C']],
    modes: [{ key: 'std', label: 'Reflux & Ice Crystallise' }],
    steps: [{ pct: 0, text: 'p-aminophenol + water + acetic anhydride in RB flask.' }, { pct: 40, text: 'Refluxing in Liebig condenser for 15 min.' }, { pct: 75, text: 'Hot solution poured on crushed ice → white crystals.' }, { pct: 100, text: 'Filtered & recrystallised → MP 169°C.' }],
    calcType: 'none',
    viva: [
      { q: 'Chemical name of Paracetamol?', a: 'N-acetyl-p-aminophenol.' },
      { q: 'Why water enters bottom of condenser?', a: 'Fills jacket fully without air pockets for maximum cooling.' },
      { q: 'Melting point of pure paracetamol?', a: '169–170°C.' }
    ]
  },
  {
    id: 'aspirin', num: '08', short: 'Aspirin', title: 'Preparation of Aspirin (Acetylsalicylic Acid)',
    aim: 'Synthesise aspirin from salicylic acid by acetylation.',
    apparatus: 'Dry conical flask, beaker, water bath, thermometer, glass rod, funnel, filter paper.',
    chemicals: 'Salicylic acid (2.0 g), acetic anhydride (4.0 mL), conc. H₂SO₄ (2–3 drops), ice-cold water.',
    theory: 'Conc. H₂SO₄ catalyses acetylation of the phenolic –OH group in salicylic acid by acetic anhydride to yield aspirin (analgesic, antipyretic, anti-inflammatory, blood thinner).',
    reactions: ['C₆H₄(OH)COOH + (CH₃CO)₂O → C₆H₄(OCOCH₃)COOH + CH₃COOH'],
    procedure: [
      'Mix 2.0 g dry salicylic acid, 4.0 mL acetic anhydride & 2–3 drops conc. H₂SO₄ in dry flask.',
      'Warm on water bath at 50–60°C for 15 minutes with swirling.',
      'Cool & pour into 100 mL ice-cold water; scratch wall with glass rod.',
      'Filter white needles, wash cold, dry & verify MP (135°C).'
    ],
    precautions: ['Use completely dry glassware.', 'Do not heat above 60°C.', 'Add conc. H₂SO₄ drop by drop.'],
    result: 'White needle crystals | Yield ≈ 2.15 g (82%) | MP = 135°C.',
    headers: ['Property', 'Observed', 'Literature'],
    rows: [['Appearance', 'White needles', 'White needles'], ['Yield', '2.15 g (82%)', '75–88%'], ['Melting Point', '135°C', '135–136°C']],
    modes: [{ key: 'std', label: '50–60°C Synthesis' }],
    steps: [{ pct: 0, text: 'Dry salicylic acid + acetic anhydride + H₂SO₄ drops.' }, { pct: 40, text: 'Warm gently at 50–60°C for 15 minutes.' }, { pct: 75, text: 'Cold water + scratch inner wall → crystals grow.' }, { pct: 100, text: 'Filtered & dried → Aspirin MP 135°C.' }],
    calcType: 'none',
    viva: [
      { q: 'Chemical name of Aspirin?', a: 'Acetylsalicylic acid.' },
      { q: 'Role of conc. H₂SO₄?', a: 'Acid catalyst speeding up acetylation.' },
      { q: 'How to test aspirin purity?', a: 'FeCl₃ test: pure aspirin gives no colour; unreacted salicylic acid turns violet.' }
    ]
  }
];

const EQUIPMENTS = [
  { name: '50 mL Burette', role: 'Delivers accurate variable volumes of titrant (EDTA or Hypo).', care: 'Rinse with titrant, remove nozzle air bubble, read lower meniscus at eye level.', qa: [{ q: 'Why read the lower meniscus?', a: 'Colourless liquids curve up at glass edges; the bottom curve is the true volume.' }] },
  { name: '10 mL Pipette', role: 'Transfers a fixed accurate volume of water or CuSO₄ sample.', care: 'Never blow out the last drop; touch tip gently to flask wall.', qa: [{ q: 'Why shouldn’t you blow the last drop?', a: 'Pipettes are calibrated to deliver exact volume with that drop remaining inside.' }] },
  { name: 'Conical Flask (250 mL)', role: 'Holds titration reaction mixture safely while swirling.', care: 'Rinse only with distilled water, never with sample solution.', qa: [{ q: 'Why conical shape instead of beaker?', a: 'Sloped walls prevent splashing during vigorous swirling.' }] },
  { name: 'White Porcelain Tile', role: 'Placed below conical flask for high-contrast colour end points.', care: 'Keep clean and dry.', qa: [{ q: 'Why use a white tile?', a: 'Makes subtle shifts like wine-red to sky-blue or pale yellow unmistakable.' }] },
  { name: 'Retort Stand & Clamp', role: 'Holds burette or condenser strictly vertical.', care: 'Tighten clamps gently so glass never cracks.', qa: [{ q: 'Why must the burette be vertical?', a: 'A tilted burette gives parallax and inaccurate volume readings.' }] },
  { name: 'Pensky-Martens Apparatus', role: 'Closed-cup tester for flash & fire point of lubricants.', care: 'Fill oil strictly to pointer; stop stirrer during flame dip.', qa: [{ q: 'Purpose of shutter control?', a: 'Opens briefly to introduce pilot flame while keeping vapours trapped.' }] },
  { name: 'Redwood Viscometer No. 1', role: 'Measures flow time of 50 mL oil through 1.62 mm agate jet.', care: 'Level with base screws before running.', qa: [{ q: 'Why agate for the jet?', a: 'Agate is super hard and resists chemical wear.' }] },
  { name: 'Kohlrausch Flask (50 mL)', role: 'Wide-mouth calibrated flask collecting oil from Redwood jet.', care: 'Clean and dry completely before each temperature run.', qa: [{ q: 'Why calibrated at 50 mL?', a: 'Redwood seconds are defined strictly for 50 mL oil flow.' }] },
  { name: 'Air Jacket & Test Jar', role: 'Insulated setup for Cloud & Pour Point cold-bath testing.', care: 'Keep moisture-free; bulb centered.', qa: [{ q: 'Why keep an air gap?', a: 'Ensures slow, even cooling without thermal shock.' }] },
  { name: 'Muffle Furnace', role: 'High-temp electric oven (up to 950°C) for coal VM & Ash tests.', care: 'Use tongs; keep door closed during 7-min VM step.', qa: [{ q: 'Why call it a muffle furnace?', a: 'Heating coils are separated from the sample chamber (muffle) for clean heating.' }] },
  { name: 'Desiccator', role: 'Dry airtight jar containing silica gel to cool hot crucibles.', care: 'Keep lid greased & closed.', qa: [{ q: 'Why not cool coal in open air?', a: 'It absorbs atmospheric humidity and skews weight loss.' }] },
  { name: 'Liebig Reflux Condenser', role: 'Condenses boiling vapours back into flask during paracetamol synthesis.', care: 'Connect cooling water bottom-in, top-out.', qa: [{ q: 'Why reflux instead of boiling open?', a: 'Prevents volatile reactants and solvent from evaporating away.' }] }
];

const LAB_BASICS = [
  { title: 'Normality (N)', body: 'Gram-equivalents of solute dissolved per litre of solution.' },
  { title: 'Molarity (M)', body: 'Moles of solute dissolved per litre of solution.' },
  { title: 'End Point vs. Equivalence Point', body: 'Equivalence point is theoretical stoichiometric completion; end point is the visible indicator colour shift.' },
  { title: 'Primary Standard', body: 'High-purity stable substance used to make an exact known solution (e.g., standard hard water).' },
  { title: 'Secondary Standard', body: 'Solution standardised by titrating against a primary standard (e.g., EDTA, hypo).' },
  { title: 'Parallax Error', body: 'Error caused when eye level is above or below the liquid meniscus while reading a burette.' }
];

// =========================================================================
// STATE & NAVIGATION
// =========================================================================
const state = {
  view: 'home',
  expId: 'edta',
  simMode: 'std',
  progress: 0,
  playing: false,
  speed: 1,
  vivaFilter: 'all',
  theme: 'pearl-blue',
  done: {}
};

try {
  const saved = JSON.parse(localStorage.getItem('pk_chem_pro_v2') || '{}');
  if (saved.theme) state.theme = saved.theme;
  if (saved.done) state.done = saved.done;
} catch (_) {}

function persist() {
  try { localStorage.setItem('pk_chem_pro_v2', JSON.stringify({ theme: state.theme, done: state.done })); } catch (_) {}
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden-view');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.add('hidden-view'), 2200);
}

function getExp(id = state.expId) {
  return EXPERIMENTS.find((e) => e.id === id) || EXPERIMENTS[0];
}

function updateDoneCounters() {
  const n = Object.values(state.done).filter(Boolean).length;
  document.getElementById('sidebar-progress').textContent = `${n} / 8 Done`;
  document.getElementById('home-done-label').textContent = `${n} / 8 Completed`;
}

function switchView(viewName, expId) {
  if (expId) state.expId = expId;
  state.view = viewName;
  document.querySelectorAll('main > section').forEach((s) => s.classList.add('hidden-view'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.remove('hidden-view');

  document.querySelectorAll('.nav-item').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === viewName && !b.dataset.exp);
  });
  document.querySelectorAll('#sidebar-exp-list .nav-item').forEach((b) => {
    b.classList.toggle('active', viewName === 'experiment' && b.dataset.exp === state.expId);
  });

  // Close mobile sidebar
  document.getElementById('sidebar').classList.add('closed-mobile');

  const titles = {
    home: 'Chemistry Practical Studio',
    experiment: `Expt ${getExp().num}: ${getExp().short}`,
    live3d: 'Live 3D Video Experiments',
    diagrams: 'All 8 Labelled Diagrams',
    equipment: 'Equipment & Teacher Q&A',
    viva: 'Viva & Quiz Center',
    basics: 'Lab Basics & Formulas'
  };
  document.getElementById('topbar-title').textContent = titles[viewName] || titles.home;

  if (viewName === 'experiment') renderExperimentDetail();
  if (viewName === 'live3d') {
    ensureThreeInit();
    renderLive3dControls();
    buildScene(state.expId);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================================
// RENDER STATIC & DYNAMIC SECTIONS
// =========================================================================
function renderSidebarAndHome() {
  const sb = document.getElementById('sidebar-exp-list');
  sb.innerHTML = EXPERIMENTS.map((e) => `
    <button class="nav-item" data-exp="${e.id}">
      <span class="truncate">${e.num}. ${e.short}</span>
      <span class="text-[11px] opacity-75">${state.done[e.id] ? '✓' : '→'}</span>
    </button>
  `).join('');
  sb.querySelectorAll('button[data-exp]').forEach((b) => {
    b.addEventListener('click', () => switchView('experiment', b.dataset.exp));
  });

  const grid = document.getElementById('home-exp-grid');
  grid.innerHTML = EXPERIMENTS.map((e) => `
    <button data-home-exp="${e.id}" class="card p-4 text-left hover:-translate-y-1 transition space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full" style="background:var(--accent-soft);color:var(--accent);">Expt ${e.num}</span>
        <span class="text-xs font-bold" style="color:var(--accent);">${state.done[e.id] ? 'Done ✓' : ''}</span>
      </div>
      <div class="text-sm font-bold leading-snug" style="color:var(--text);">${e.short}</div>
      <div class="text-xs line-clamp-2" style="color:var(--muted);">${e.aim}</div>
    </button>
  `).join('');
  grid.querySelectorAll('button[data-home-exp]').forEach((b) => {
    b.addEventListener('click', () => switchView('experiment', b.dataset.homeExp));
  });
  updateDoneCounters();
}

function renderExperimentDetail() {
  const exp = getExp();
  document.getElementById('exp-detail-title').textContent = `Experiment ${exp.num}: ${exp.title}`;
  document.getElementById('exp-detail-aim').textContent = exp.aim;
  document.getElementById('exp-theory').textContent = exp.theory;
  document.getElementById('exp-reactions').innerHTML = exp.reactions.map((r) => `<div>${r}</div>`).join('');
  document.getElementById('exp-procedure').innerHTML = exp.procedure.map((s) => `<li>${s}</li>`).join('');
  document.getElementById('exp-apparatus').textContent = exp.apparatus;
  document.getElementById('exp-chemicals').textContent = exp.chemicals;
  document.getElementById('exp-precautions').innerHTML = exp.precautions.map((p) => `<li>${p}</li>`).join('');
  document.getElementById('exp-result').textContent = `Result: ${exp.result}`;
  document.getElementById('exp-diagram-slot').innerHTML = DIAGRAMS[exp.id] || '';
  document.getElementById('exp-mark-btn').textContent = state.done[exp.id] ? 'Completed ✓' : 'Mark Done';

  document.getElementById('exp-table-wrap').innerHTML = `
    <table class="w-full text-left text-xs border-collapse">
      <thead><tr>${exp.headers.map((h) => `<th class="p-2.5 border-b font-bold" style="border-color:var(--border);color:var(--text);">${h}</th>`).join('')}</tr></thead>
      <tbody>${exp.rows.map((r) => `<tr>${r.map((c) => `<td class="p-2.5 border-b" style="border-color:var(--border);color:var(--muted);">${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>`;

  const calcWrap = document.getElementById('exp-calc-wrap');
  if (exp.calcType === 'edta') {
    calcWrap.innerHTML = `<div class="rounded-2xl p-3.5 border space-y-2 text-xs" style="border-color:var(--border);">
      <div class="font-bold" style="color:var(--text);">Interactive Hardness Calculator</div>
      <div class="grid grid-cols-3 gap-2">
        <input id="ec-v1" type="number" step="0.1" value="10" class="rounded-lg px-2 py-1.5 border" style="background:var(--surface-solid);border-color:var(--border);color:var(--text);" placeholder="V1"/>
        <input id="ec-v2" type="number" step="0.1" value="14.5" class="rounded-lg px-2 py-1.5 border" style="background:var(--surface-solid);border-color:var(--border);color:var(--text);" placeholder="V2"/>
        <input id="ec-v3" type="number" step="0.1" value="9" class="rounded-lg px-2 py-1.5 border" style="background:var(--surface-solid);border-color:var(--border);color:var(--text);" placeholder="V3"/>
      </div>
      <div id="ec-out" class="font-semibold" style="color:var(--accent);"></div>
    </div>`;
    const run = () => {
      const v1 = Math.max(0.01, parseFloat(document.getElementById('ec-v1').value) || 10);
      const v2 = parseFloat(document.getElementById('ec-v2').value) || 0;
      const v3 = parseFloat(document.getElementById('ec-v3').value) || 0;
      const tot = (v2 * 1000) / v1, perm = (v3 * 1000) / v1;
      document.getElementById('ec-out').textContent = `Total: ${tot.toFixed(0)} ppm • Permanent: ${perm.toFixed(0)} ppm • Temp: ${Math.max(0, tot - perm).toFixed(0)} ppm`;
    };
    ['ec-v1', 'ec-v2', 'ec-v3'].forEach((id) => document.getElementById(id).addEventListener('input', run));
    run();
  } else {
    calcWrap.innerHTML = '';
  }

  document.getElementById('exp-viva-slot').innerHTML = exp.viva.map((v, i) => `
    <details class="rounded-xl p-3 border" style="border-color:var(--border);" ${i === 0 ? 'open' : ''}>
      <summary class="text-xs font-bold flex justify-between gap-2" style="color:var(--text);"><span>${v.q}</span><span style="color:var(--accent);">+</span></summary>
      <p class="text-xs mt-2" style="color:var(--muted);">${v.a}</p>
    </details>`).join('');
}

function renderDiagramsPage() {
  const host = document.getElementById('diagrams-grid');
  host.innerHTML = EXPERIMENTS.map((e) => `
    <div class="card p-4 diagram-card space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <div class="text-[11px] font-bold" style="color:var(--accent);">Experiment ${e.num}</div>
          <div class="text-sm font-bold" style="color:var(--text);">${e.short}</div>
        </div>
        <button data-zoom="${e.id}" class="chip-btn !py-1 !px-3 !text-[11px]">Zoom</button>
      </div>
      <div class="rounded-2xl bg-white p-2 border" style="border-color:var(--border);">${DIAGRAMS[e.id]}</div>
    </div>`).join('');
  host.querySelectorAll('button[data-zoom]').forEach((b) => {
    b.addEventListener('click', () => {
      const e = getExp(b.dataset.zoom);
      openModal(`${e.short} — Labelled Diagram`, `<div class="bg-white rounded-2xl p-3">${DIAGRAMS[e.id]}</div>`);
    });
  });
}

function renderEquipmentPage() {
  document.getElementById('equipment-grid').innerHTML = EQUIPMENTS.map((eq) => `
    <div class="card p-5 space-y-2.5">
      <div class="text-base font-bold" style="color:var(--text);">${eq.name}</div>
      <p class="text-xs leading-relaxed" style="color:var(--muted);"><strong style="color:var(--text);">Use:</strong> ${eq.role}</p>
      <p class="text-xs leading-relaxed" style="color:var(--muted);"><strong style="color:var(--text);">Care:</strong> ${eq.care}</p>
      <div class="space-y-1.5 pt-2 border-t" style="border-color:var(--border);">
        ${eq.qa.map((item) => `<div class="text-xs"><strong style="color:var(--accent);">Q: ${item.q}</strong><div style="color:var(--muted);">A: ${item.a}</div></div>`).join('')}
      </div>
    </div>`).join('');
}

function renderVivaPage() {
  const bar = document.getElementById('viva-filter-bar');
  const opts = [{ id: 'all', label: 'All Practicals' }, ...EXPERIMENTS.map((e) => ({ id: e.id, label: e.short }))];
  bar.innerHTML = opts.map((o) => `<button data-vf="${o.id}" class="chip-btn ${state.vivaFilter === o.id ? 'active' : ''}">${o.label}</button>`).join('');
  bar.querySelectorAll('button[data-vf]').forEach((b) => {
    b.addEventListener('click', () => { state.vivaFilter = b.dataset.vf; renderVivaPage(); });
  });

  const list = [];
  EXPERIMENTS.forEach((e) => {
    if (state.vivaFilter === 'all' || state.vivaFilter === e.id) {
      e.viva.forEach((v) => list.push({ exp: e.short, q: v.q, a: v.a }));
    }
  });
  document.getElementById('viva-all-list').innerHTML = list.map((item, idx) => `
    <details class="card p-4" ${idx < 2 ? 'open' : ''}>
      <summary class="flex items-start justify-between gap-3 text-sm font-semibold" style="color:var(--text);">
        <span><span class="text-[11px] font-bold mr-2 px-2 py-0.5 rounded-full" style="background:var(--accent-soft);color:var(--accent);">${item.exp}</span>${item.q}</span>
        <span style="color:var(--accent);">+</span>
      </summary>
      <p class="text-sm mt-2.5 pt-2.5 border-t" style="border-color:var(--border);color:var(--muted);">${item.a}</p>
    </details>`).join('');
}

function renderBasicsPage() {
  document.getElementById('basics-grid').innerHTML = LAB_BASICS.map((b) => `
    <div class="card p-5 space-y-1.5">
      <div class="text-sm font-bold" style="color:var(--accent);">${b.title}</div>
      <div class="text-sm" style="color:var(--muted);">${b.body}</div>
    </div>`).join('');
}

// =========================================================================
// THREE.JS LIVE 3D VIDEO EXPERIMENTS
// =========================================================================
let scene, camera, renderer, labGroup, animParts = {}, threeReady = false;
let rotY = 0.28, rotX = 0.14, dragging = false, lx = 0, ly = 0;

function ensureThreeInit() {
  if (threeReady || typeof THREE === 'undefined') return;
  const host = document.getElementById('three-host');
  const w = Math.max(300, host.clientWidth || 680);
  const h = Math.max(280, host.clientHeight || 410);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
  camera.position.set(0, 1.3, 8.6);
  camera.lookAt(0, 0.2, 0);
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h);
  host.innerHTML = '';
  host.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 0.78));
  const key = new THREE.DirectionalLight(0xfff7ed, 1.1);
  key.position.set(5, 8, 6);
  scene.add(key);
  const rim = new THREE.PointLight(0x60a5fa, 1.0, 24);
  rim.position.set(-5, 3, -3);
  scene.add(rim);

  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(4.2, 4.4, 0.22, 48),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.2 })
  );
  floor.position.y = -2.15;
  scene.add(floor);

  labGroup = new THREE.Group();
  scene.add(labGroup);
  threeReady = true;

  const box = document.getElementById('stage-box');
  box.addEventListener('pointerdown', (e) => { dragging = true; lx = e.clientX; ly = e.clientY; });
  window.addEventListener('pointerup', () => { dragging = false; });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    rotY += (e.clientX - lx) * 0.009;
    rotX = Math.max(-0.45, Math.min(0.6, rotX + (e.clientY - ly) * 0.006));
    lx = e.clientX; ly = e.clientY;
  });
  window.addEventListener('resize', () => {
    if (!renderer || !host.clientWidth) return;
    camera.aspect = host.clientWidth / Math.max(260, host.clientHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, Math.max(260, host.clientHeight));
  });
}

function gm(color = 0xdbeafe, opacity = 0.36) {
  return new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, roughness: 0.12, metalness: 0.05 });
}

function buildScene(expId) {
  if (!threeReady) return;
  while (labGroup.children.length) labGroup.remove(labGroup.children[0]);
  animParts = {};

  if (expId === 'edta' || expId === 'iodo') {
    const sm = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.16, 1.7), sm); base.position.y = -1.96; labGroup.add(base);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 5.0, 14), sm); rod.position.set(-1, 0.54, 0); labGroup.add(rod);
    const burette = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.7, 20), gm(0xe0f2fe, 0.44)); burette.position.set(0.15, 1.38, 0); labGroup.add(burette);
    const titrant = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.3, 18), new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.75 })); titrant.position.set(0.15, 1.3, 0); labGroup.add(titrant);
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7 })); drop.position.set(0.15, -0.3, 0); labGroup.add(drop);
    const flask = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.85, 1.25, 28), gm(0xf8fafc, 0.34)); flask.position.set(0.15, -1.16, 0); labGroup.add(flask);
    const lm = new THREE.MeshStandardMaterial({ color: expId === 'iodo' ? 0xb45309 : 0xbe123c, transparent: true, opacity: 0.86 });
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.78, 0.55, 28), lm); liq.position.set(0.15, -1.48, 0); labGroup.add(liq);
    animParts = { type: expId, drop, lm, titrant };
  } else if (expId === 'flash') {
    const bath = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1.5, 28), gm(0x94a3b8, 0.42)); bath.position.y = -0.3; labGroup.add(bath);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 1.2, 28), new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.72, roughness: 0.25 })); cup.position.y = -0.22; labGroup.add(cup);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.5, 16), new THREE.MeshBasicMaterial({ color: 0xf97316 })); flame.position.y = -1.25; labGroup.add(flame);
    const flash = new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 20), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0 })); flash.position.y = 0.85; labGroup.add(flash);
    animParts = { type: 'flash', flame, flash };
  } else if (expId === 'redwood') {
    const bath = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 1.6, 28), gm(0x38bdf8, 0.35)); bath.position.y = 0.45; labGroup.add(bath);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.74, 1.4, 28), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.75, roughness: 0.22 })); cup.position.y = 0.55; labGroup.add(cup);
    const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.45, 12), new THREE.MeshStandardMaterial({ color: 0xd97706 })); stream.position.y = -0.8; labGroup.add(stream);
    const flask = new THREE.Mesh(new THREE.SphereGeometry(0.62, 22, 22), gm(0xf8fafc, 0.38)); flask.position.y = -1.48; labGroup.add(flask);
    animParts = { type: 'redwood', stream };
  } else if (expId === 'cloud') {
    const bath = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 2.0, 28), gm(0x7dd3fc, 0.36)); bath.position.y = -0.6; labGroup.add(bath);
    const pivot = new THREE.Group(); labGroup.add(pivot);
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 2.0, 22), gm(0xfef3c7, 0.42)); pivot.add(jar);
    const om = new THREE.MeshStandardMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.85 });
    const oil = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 1.2, 22), om); oil.position.y = -0.35; pivot.add(oil);
    animParts = { type: 'cloud', pivot, om };
  } else if (expId === 'coal') {
    const mk = (x, col) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.2), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45 }));
      m.position.set(x, -0.3, 0);
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 0.2), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.7 }));
      glow.position.set(x, -0.3, 0.58);
      labGroup.add(m, glow);
      return glow;
    };
    animParts = { type: 'coal', g1: mk(-1.9, 0x38bdf8), g2: mk(0, 0xf97316), g3: mk(1.9, 0xfacc15) };
  } else {
    const bath = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.95, 26), gm(0x7dd3fc, 0.4)); bath.position.set(-0.9, -1.3, 0); labGroup.add(bath);
    const cond = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.1, 20), gm(0xbae6fd, 0.45)); cond.position.set(-0.9, 0.75, 0); labGroup.add(cond);
    const ice = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 1.4, 24), gm(0xe0f2fe, 0.36)); ice.position.set(1.4, -1.05, 0); labGroup.add(ice);
    const crystals = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.14, 22), new THREE.MeshStandardMaterial({ color: 0xffffff })); crystals.position.set(1.4, -1.62, 0); labGroup.add(crystals);
    animParts = { type: 'synth', crystals };
  }
}

function renderLive3dControls() {
  const pills = document.getElementById('live3d-pills');
  pills.innerHTML = EXPERIMENTS.map((e) => `<button data-l3d="${e.id}" class="chip-btn ${e.id === state.expId ? 'active' : ''}">${e.num}. ${e.short}</button>`).join('');
  pills.querySelectorAll('button[data-l3d]').forEach((b) => {
    b.addEventListener('click', () => {
      state.expId = b.dataset.l3d;
      state.simMode = getExp().modes[0].key;
      state.progress = 0; state.playing = false;
      document.getElementById('sim-slider').value = 0;
      document.getElementById('sim-pct').textContent = '0%';
      document.getElementById('sim-play-btn').textContent = 'Play Live 3D';
      renderLive3dControls();
      buildScene(state.expId);
      updateSimReadout();
    });
  });

  const exp = getExp();
  document.getElementById('sim-modes').innerHTML = exp.modes.map((m) => `<button data-mode="${m.key}" class="chip-btn ${m.key === state.simMode ? 'active' : ''}">${m.label}</button>`).join('');
  document.getElementById('sim-modes').querySelectorAll('button[data-mode]').forEach((b) => {
    b.addEventListener('click', () => { state.simMode = b.dataset.mode; renderLive3dControls(); updateSimReadout(); });
  });
  updateSimReadout();
}

function updateSimReadout() {
  const exp = getExp();
  const p = state.progress;
  let cap = exp.steps[0].text;
  exp.steps.forEach((s) => { if (p >= s.pct) cap = s.text; });
  document.getElementById('sim-stage-name').textContent = `Experiment ${exp.num} • ${exp.short}`;
  document.getElementById('sim-stage-caption').textContent = cap;
  const f = p / 100;
  let read = `${Math.round(p)}%`;
  if (exp.id === 'edta') read = `${(f * (state.simMode === 'std' ? 10 : state.simMode === 'unk' ? 14.5 : 9)).toFixed(1)} mL`;
  else if (exp.id === 'iodo') read = `${(f * (state.simMode === 'known' ? 8.2 : 7.4)).toFixed(1)} mL`;
  else if (exp.id === 'flash') read = `${Math.round(35 + f * 63)}°C`;
  else if (exp.id === 'redwood') read = `${Math.round(f * 142)} s`;
  else if (exp.id === 'cloud') read = `${Math.round(10 - f * 17)}°C`;
  document.getElementById('sim-readout').textContent = read;
}

let lastT = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  if (state.playing) {
    state.progress += dt * 11 * state.speed;
    if (state.progress >= 100) {
      state.progress = 100; state.playing = false;
      document.getElementById('sim-play-btn').textContent = 'Replay 3D';
    }
    document.getElementById('sim-slider').value = Math.round(state.progress);
    document.getElementById('sim-pct').textContent = `${Math.round(state.progress)}%`;
    updateSimReadout();
  }
  if (threeReady && renderer && state.view === 'live3d') {
    if (!dragging) rotY += dt * 0.16;
    labGroup.rotation.y = rotY;
    labGroup.rotation.x = rotX;
    const p = state.progress / 100;
    if (animParts.type === 'edta') {
      animParts.drop.position.y = -0.3 - ((now * 0.004 * state.speed) % 1.1);
      animParts.titrant.scale.y = Math.max(0.2, 1 - p * 0.65);
      const c = new THREE.Color();
      if (p < 0.72) c.setHex(0xbe123c);
      else if (p < 0.9) c.lerpColors(new THREE.Color(0xbe123c), new THREE.Color(0x7e22ce), (p - 0.72) / 0.18);
      else c.lerpColors(new THREE.Color(0x7e22ce), new THREE.Color(0x0284c7), (p - 0.9) / 0.1);
      animParts.lm.color.copy(c);
    } else if (animParts.type === 'iodo') {
      animParts.drop.position.y = -0.3 - ((now * 0.004 * state.speed) % 1.1);
      animParts.titrant.scale.y = Math.max(0.2, 1 - p * 0.65);
      const c = new THREE.Color();
      if (p < 0.45) c.lerpColors(new THREE.Color(0x92400e), new THREE.Color(0xfde047), p / 0.45);
      else if (p < 0.85) c.setHex(0x1e3a8a);
      else c.lerpColors(new THREE.Color(0x1e3a8a), new THREE.Color(0xf1f5f9), (p - 0.85) / 0.15);
      animParts.lm.color.copy(c);
    } else if (animParts.type === 'flash') {
      animParts.flame.scale.y = 0.85 + Math.sin(now * 0.02) * 0.15;
      animParts.flash.material.opacity = (p >= 0.72 && p < 0.85) || p >= 0.92 ? 0.6 : 0;
      animParts.flash.material.color.setHex(p >= 0.92 ? 0xf97316 : 0x38bdf8);
    } else if (animParts.type === 'redwood') {
      animParts.stream.visible = p > 0.15 && p < 0.99;
    } else if (animParts.type === 'cloud') {
      const c = new THREE.Color(); c.lerpColors(new THREE.Color(0xf59e0b), new THREE.Color(0xe2e8f0), Math.min(1, p * 1.2));
      animParts.om.color.copy(c);
      animParts.pivot.rotation.z = p > 0.72 ? Math.min(1, (p - 0.72) / 0.14) * 1.3 : 0;
    } else if (animParts.type === 'coal') {
      animParts.g1.material.opacity = p < 0.36 ? 0.95 : 0.3;
      animParts.g2.material.opacity = p >= 0.36 && p < 0.72 ? 0.95 : 0.3;
      animParts.g3.material.opacity = p >= 0.72 ? 0.95 : 0.3;
    } else if (animParts.type === 'synth') {
      animParts.crystals.scale.y = 0.4 + p * 6;
    }
    renderer.render(scene, camera);
  }
  requestAnimationFrame(loop);
}

// =========================================================================
// MODAL, FLASHCARD QUIZ & WIRE EVENTS
// =========================================================================
const modalBg = document.getElementById('modal-backdrop');
function openModal(title, html) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = html;
  modalBg.classList.remove('hidden-view');
}
document.getElementById('modal-close').addEventListener('click', () => modalBg.classList.add('hidden-view'));
modalBg.addEventListener('click', (e) => { if (e.target === modalBg) modalBg.classList.add('hidden-view'); });

function launchFlashcardQuiz() {
  const pool = [];
  EXPERIMENTS.forEach((e) => e.viva.forEach((v) => pool.push({ exp: e.short, q: v.q, a: v.a })));
  let i = 0, show = false;
  const draw = () => {
    const c = pool[i];
    openModal('Viva Flashcard Quiz', `
      <div class="space-y-4">
        <div class="flex justify-between text-xs"><span>${c.exp}</span><span>${i + 1} / ${pool.length}</span></div>
        <div class="p-6 rounded-2xl border min-h-[150px] flex flex-col justify-center gap-3" style="border-color:var(--border);background:var(--surface-solid);">
          <div class="text-base font-bold" style="color:var(--text);">${c.q}</div>
          ${show ? `<div class="text-sm pt-2 border-t" style="border-color:var(--border);color:var(--accent);">${c.a}</div>` : `<div class="text-xs" style="color:var(--muted);">Think of the answer, then tap Reveal.</div>`}
        </div>
        <div class="flex justify-between gap-2">
          <button id="fq-rev" class="pill-dark !py-2 !px-4 !text-xs">${show ? 'Hide' : 'Reveal Answer'}</button>
          <div class="flex gap-2">
            <button id="fq-prev" class="chip-btn">Prev</button>
            <button id="fq-next" class="chip-btn">Next</button>
          </div>
        </div>
      </div>`);
    document.getElementById('fq-rev').addEventListener('click', () => { show = !show; draw(); });
    document.getElementById('fq-prev').addEventListener('click', () => { i = (i - 1 + pool.length) % pool.length; show = false; draw(); });
    document.getElementById('fq-next').addEventListener('click', () => { i = (i + 1) % pool.length; show = false; draw(); });
  };
  draw();
}

// Wire navigation & buttons
document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => switchView(b.dataset.view)));
document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => switchView(b.dataset.goto)));
document.getElementById('open-sidebar-btn').addEventListener('click', () => document.getElementById('sidebar').classList.remove('closed-mobile'));
document.getElementById('close-sidebar-btn').addEventListener('click', () => document.getElementById('sidebar').classList.add('closed-mobile'));
document.getElementById('quick-live-btn').addEventListener('click', () => switchView('live3d'));
document.getElementById('quick-viva-btn').addEventListener('click', launchFlashcardQuiz);
document.getElementById('launch-flashcard-btn').addEventListener('click', launchFlashcardQuiz);
document.getElementById('exp-open-3d-btn').addEventListener('click', () => switchView('live3d', state.expId));
document.getElementById('exp-zoom-diag-btn').addEventListener('click', () => openModal(`${getExp().short} Diagram`, `<div class="bg-white rounded-2xl p-3">${DIAGRAMS[state.expId]}</div>`));
document.getElementById('exp-mark-btn').addEventListener('click', () => {
  state.done[state.expId] = !state.done[state.expId];
  persist(); renderSidebarAndHome(); renderExperimentDetail();
  toast(state.done[state.expId] ? `${getExp().short} marked done!` : 'Unmarked');
});

document.querySelectorAll('[data-theme-pick]').forEach((b) => {
  b.addEventListener('click', () => {
    state.theme = b.dataset.themePick;
    document.body.dataset.theme = state.theme;
    persist();
    toast(`Theme: ${state.theme.replace('-', ' ')}`);
  });
});

document.getElementById('sim-play-btn').addEventListener('click', () => {
  if (state.progress >= 100) state.progress = 0;
  state.playing = !state.playing;
  document.getElementById('sim-play-btn').textContent = state.playing ? 'Pause' : 'Play Live 3D';
});
document.getElementById('sim-step-btn').addEventListener('click', () => {
  state.playing = false;
  state.progress = Math.min(100, Math.floor(state.progress / 25) * 25 + 25);
  document.getElementById('sim-slider').value = state.progress;
  document.getElementById('sim-pct').textContent = `${state.progress}%`;
  document.getElementById('sim-play-btn').textContent = 'Play Live 3D';
  updateSimReadout();
});
document.getElementById('sim-reset-btn').addEventListener('click', () => {
  state.playing = false; state.progress = 0;
  document.getElementById('sim-slider').value = 0;
  document.getElementById('sim-pct').textContent = '0%';
  document.getElementById('sim-play-btn').textContent = 'Play Live 3D';
  updateSimReadout();
});
document.getElementById('sim-slider').addEventListener('input', (e) => {
  state.progress = parseFloat(e.target.value) || 0;
  document.getElementById('sim-pct').textContent = `${Math.round(state.progress)}%`;
  updateSimReadout();
});
document.getElementById('sim-speed').addEventListener('change', (e) => { state.speed = parseFloat(e.target.value) || 1; });

// Global Search
document.getElementById('global-search').addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  const panel = document.getElementById('search-panel');
  const list = document.getElementById('search-list');
  if (!q) { panel.classList.add('hidden'); return; }
  const hits = [];
  EXPERIMENTS.forEach((ex) => {
    if (ex.title.toLowerCase().includes(q) || ex.theory.toLowerCase().includes(q)) hits.push({ v: 'experiment', id: ex.id, t: `Expt ${ex.num}: ${ex.short}`, s: ex.aim });
    ex.viva.forEach((va) => { if (va.q.toLowerCase().includes(q) || va.a.toLowerCase().includes(q)) hits.push({ v: 'experiment', id: ex.id, t: `Viva • ${ex.short}`, s: va.q }); });
  });
  list.innerHTML = hits.length ? hits.slice(0, 8).map((h, idx) => `<button data-s="${idx}" class="w-full text-left p-2.5 rounded-xl hover:bg-black/5"><div class="text-xs font-bold" style="color:var(--accent);">${h.t}</div><div class="text-xs truncate" style="color:var(--muted);">${h.s}</div></button>`).join('') : `<div class="p-2 text-xs" style="color:var(--muted);">No matches found.</div>`;
  list.querySelectorAll('button[data-s]').forEach((b) => b.addEventListener('click', () => {
    const h = hits[parseInt(b.dataset.s, 10)];
    switchView(h.v, h.id);
    panel.classList.add('hidden');
    e.target.value = '';
  }));
  panel.classList.remove('hidden');
});

// Boot
document.body.dataset.theme = state.theme;
renderSidebarAndHome();
renderDiagramsPage();
renderEquipmentPage();
renderVivaPage();
renderBasicsPage();
requestAnimationFrame(loop);