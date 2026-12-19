import React, { useState } from 'react';
import { Activity, Layers } from 'lucide-react';
import {
  BOM_COMPONENTS,
  GROUP_LABELS,
  SCHEMATIC_BLOCKS,
  type FunctionalGroup,
} from '../data/phMeterData';

interface SchematicExplorerProps {
  activeGroup?: FunctionalGroup | 'all';
  onGroupChange?: (group: FunctionalGroup | 'all') => void;
}

export const SchematicExplorer: React.FC<SchematicExplorerProps> = ({
  activeGroup = 'all',
  onGroupChange,
}) => {
  const [localGroup, setLocalGroup] = useState<FunctionalGroup | 'all'>(activeGroup);
  const [animateSignal, setAnimateSignal] = useState<boolean>(true);

  const selectedGroup = onGroupChange ? activeGroup : localGroup;
  const setGroup = (group: FunctionalGroup | 'all') => {
    setLocalGroup(group);
    onGroupChange?.(group);
  };

  const activeBlockInfo =
    selectedGroup === 'all'
      ? SCHEMATIC_BLOCKS[1]
      : SCHEMATIC_BLOCKS.find((b) => b.id === selectedGroup) ?? SCHEMATIC_BLOCKS[0];

  const filteredBom =
    selectedGroup === 'all'
      ? BOM_COMPONENTS
      : BOM_COMPONENTS.filter((item) => item.category === selectedGroup);

  const isHighlighted = (group: FunctionalGroup) =>
    selectedGroup === 'all' || selectedGroup === group;

  return (
    <section id="skematik" className="py-8 sm:py-12 border-t border-slate-200 scroll-mt-4 md:scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-6 sm:mb-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-blue-600 mb-2">
            02. Arsitektur Elektronis &amp; Skematik
          </p>
          <h2 className="text-xl sm:text-3xl font-semibold text-slate-900 tracking-tight text-balance">
            Rangkaian Skematik Lengkap &amp; Daftar Komponen (BOM)
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Diagram rangkaian lengkap dari probe kaca berimpedansi ratusan megaohm hingga penggerak
            segmen LCD. Klik blok rangkaian untuk menyaring komponen terkait.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setAnimateSignal((prev) => !prev)}
            aria-pressed={animateSignal}
            className={`px-3.5 py-2 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-lg border transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer w-full sm:w-auto ${
              animateSignal
                ? 'bg-cyan-50 border-cyan-300 text-cyan-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            {animateSignal ? 'Aliran Sinyal Aktif' : 'Tampilkan Aliran Sinyal'}
          </button>
        </div>
      </div>

      {/* Block Filter Tabs: swipeable on mobile, compact segmented on desktop */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-lg mb-5 sm:mb-6 w-full sm:w-fit max-w-full overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => setGroup('all')}
          className={`px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedGroup === 'all'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Semua Blok
        </button>
        {SCHEMATIC_BLOCKS.map((block) => (
          <button
            key={block.id}
            type="button"
            onClick={() => setGroup(block.id)}
            className={`px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedGroup === block.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {block.shortTitle}
          </button>
        ))}
      </div>

      {/* Schematic Diagram + Selected Block Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-3.5 sm:p-5 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
            <span className="text-[11px] sm:text-xs font-mono text-slate-500">
              SKEMATIK pH-02 · +3,0 V DC
            </span>
            <span className="text-[11px] sm:text-xs text-slate-500">
              <span className="sm:hidden">Geser diagram ke kanan/kiri</span>
              <span className="hidden sm:inline">Klik blok di diagram untuk inspeksi</span>
            </span>
          </div>

          <div className="w-full overflow-x-auto touch-pan-x pb-1">
            <svg
              viewBox="0 0 960 470"
              className="w-full min-w-[680px] h-auto select-none"
              role="img"
              aria-label="Skematik lengkap rangkaian pH meter portable"
            >
              <defs>
                <pattern id="grid20" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke="#F1F5F9"
                    strokeWidth="1"
                  />
                </pattern>
                <marker
                  id="arrowBlue"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,1 L7,4 L0,7 Z" fill="#0284C7" />
                </marker>
              </defs>

              {/* Lab Blueprint Grid */}
              <rect width="960" height="470" fill="url(#grid20)" rx="8" />

              {/* BLOCK 1: SENSOR & ELEKTRODA */}
              <g
                onClick={() => setGroup('sensor')}
                className="cursor-pointer transition-opacity duration-200"
                opacity={isHighlighted('sensor') ? 1 : 0.28}
              >
                <rect
                  x="16"
                  y="24"
                  width="210"
                  height="270"
                  rx="8"
                  fill="#FFFFFF"
                  stroke={selectedGroup === 'sensor' ? '#0284C7' : '#CBD5E1'}
                  strokeWidth={selectedGroup === 'sensor' ? '2' : '1'}
                />
                <text x="28" y="46" fontSize="11" fontWeight="600" fill="#0F172A">
                  1. SENSOR ELEKTRODA
                </text>
                <text x="28" y="61" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                  Rin = 10MΩ–1GΩ
                </text>

                {/* Glass Bulb Symbol */}
                <circle
                  cx="62"
                  cy="128"
                  r="24"
                  fill="#E0F2FE"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />
                <line x1="62" y1="88" x2="62" y2="132" stroke="#0F172A" strokeWidth="2" />
                <circle cx="62" cy="132" r="3" fill="#0F172A" />
                <text x="94" y="114" fontSize="10" fontFamily="IBM Plex Mono" fill="#0F172A">
                  E1: Kaca H⁺
                </text>
                <text x="94" y="128" fontSize="9" fontFamily="IBM Plex Mono" fill="#475569">
                  Ag/AgCl Int.
                </text>
                <text x="94" y="142" fontSize="9" fontFamily="IBM Plex Mono" fill="#0284C7">
                  ±414 mV
                </text>

                {/* Reference Electrode */}
                <line x1="62" y1="186" x2="62" y2="218" stroke="#334155" strokeWidth="2.5" />
                <rect x="52" y="176" width="20" height="12" fill="#E2E8F0" stroke="#64748B" />
                <text x="94" y="188" fontSize="10" fontFamily="IBM Plex Mono" fill="#0F172A">
                  E2: Referensi
                </text>
                <text x="94" y="202" fontSize="9" fontFamily="IBM Plex Mono" fill="#475569">
                  Ke Vref (+1,5V)
                </text>

                {/* NTC ATC */}
                <rect
                  x="42"
                  y="240"
                  width="40"
                  height="16"
                  rx="2"
                  fill="#FEF3C7"
                  stroke="#D97706"
                />
                <line x1="36" y1="262" x2="88" y2="234" stroke="#D97706" strokeWidth="1.5" />
                <text x="94" y="248" fontSize="10" fontFamily="IBM Plex Mono" fill="#0F172A">
                  R_NTC: 10kΩ
                </text>
                <text x="94" y="261" fontSize="9" fontFamily="IBM Plex Mono" fill="#B45309">
                  Sensor Suhu ATC
                </text>
              </g>

              {/* BLOCK 2: ANALOG FRONT-END (AFE) */}
              <g
                onClick={() => setGroup('afe')}
                className="cursor-pointer transition-opacity duration-200"
                opacity={isHighlighted('afe') ? 1 : 0.28}
              >
                <rect
                  x="252"
                  y="24"
                  width="310"
                  height="270"
                  rx="8"
                  fill="#FFFFFF"
                  stroke={selectedGroup === 'afe' ? '#0284C7' : '#CBD5E1'}
                  strokeWidth={selectedGroup === 'afe' ? '2' : '1'}
                />
                <text x="266" y="46" fontSize="11" fontWeight="600" fill="#0F172A">
                  2. ANALOG FRONT-END (SISI BAWAH PCB)
                </text>
                <text x="266" y="61" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                  U1: LMC6482 / TLC272 (SOIC-8, Ibias &lt; 1 pA)
                </text>

                {/* Guard ring dashed box */}
                <rect
                  x="266"
                  y="76"
                  width="174"
                  height="96"
                  rx="4"
                  fill="none"
                  stroke="#0891B2"
                  strokeDasharray="4 3"
                  strokeWidth="1.2"
                />
                <text x="274" y="90" fontSize="9" fontFamily="IBM Plex Mono" fill="#0891B2">
                  Guard Ring (Anti-Bocoran)
                </text>

                {/* Op-Amp U1A Triangle */}
                <polygon
                  points="324,100 324,162 392,131"
                  fill="#F8FAFC"
                  stroke="#0F172A"
                  strokeWidth="2"
                />
                <text x="330" y="122" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="700">
                  +
                </text>
                <text x="330" y="148" fontSize="12" fontFamily="IBM Plex Mono" fontWeight="700">
                  −
                </text>
                <text x="342" y="135" fontSize="10" fontFamily="IBM Plex Mono" fill="#334155">
                  U1A
                </text>

                {/* Feedback loop for voltage follower */}
                <polyline
                  points="392,131 416,131 416,166 308,166 308,144 324,144"
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth="1.5"
                />
                <circle cx="416" cy="131" r="3" fill="#0F172A" />

                {/* Output RC Low-Pass Filter */}
                <line x1="416" y1="131" x2="452" y2="131" stroke="#0F172A" strokeWidth="1.5" />
                <rect
                  x="452"
                  y="124"
                  width="34"
                  height="14"
                  fill="#FFFFFF"
                  stroke="#0F172A"
                  strokeWidth="1.5"
                />
                <text x="454" y="117" fontSize="9" fontFamily="IBM Plex Mono" fill="#334155">
                  R3 10kΩ
                </text>
                <line x1="486" y1="131" x2="536" y2="131" stroke="#0F172A" strokeWidth="1.5" />

                {/* C1 Capacitor to GND */}
                <line x1="510" y1="131" x2="510" y2="158" stroke="#0F172A" strokeWidth="1.5" />
                <line x1="498" y1="158" x2="522" y2="158" stroke="#0F172A" strokeWidth="2" />
                <line x1="498" y1="165" x2="522" y2="165" stroke="#0F172A" strokeWidth="2" />
                <line x1="510" y1="165" x2="510" y2="184" stroke="#0F172A" strokeWidth="1.5" />
                <line x1="500" y1="184" x2="520" y2="184" stroke="#0F172A" strokeWidth="1.5" />
                <text x="526" y="166" fontSize="9" fontFamily="IBM Plex Mono" fill="#334155">
                  C1 100nF
                </text>

                {/* Virtual Ground Vref Divider */}
                <rect
                  x="270"
                  y="196"
                  width="268"
                  height="82"
                  rx="6"
                  fill="#F8FAFC"
                  stroke="#E2E8F0"
                />
                <text x="282" y="214" fontSize="10" fontWeight="600" fill="#0F172A">
                  Virtual Ground Vref (+1,50 V)
                </text>
                <text x="282" y="232" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#475569">
                  +3V ──[R1 100kΩ]──┬──[R2 100kΩ]── GND
                </text>
                <text x="282" y="250" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#0284C7">
                  Vref = +1,50 V ──→ U1B Buffer ──→ E2
                </text>
                <text x="282" y="266" fontSize="9" fontFamily="IBM Plex Mono" fill="#64748B">
                  Menggeser sinyal ±414 mV ke 1,09 V–1,91 V
                </text>
              </g>

              {/* BLOCK 4: DIGITAL CONTROLLER (COB) & DISPLAY */}
              <g
                onClick={() => setGroup('digital')}
                className="cursor-pointer transition-opacity duration-200"
                opacity={isHighlighted('digital') ? 1 : 0.28}
              >
                <rect
                  x="588"
                  y="24"
                  width="356"
                  height="270"
                  rx="8"
                  fill="#FFFFFF"
                  stroke={selectedGroup === 'digital' ? '#0284C7' : '#CBD5E1'}
                  strokeWidth={selectedGroup === 'digital' ? '2' : '1'}
                />
                <text x="602" y="46" fontSize="11" fontWeight="600" fill="#0F172A">
                  3. KONTROLER COB & DISPLAY LCD
                </text>
                <text x="602" y="61" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                  U2: Epoxy COB (MCU + ADC 12-bit + LCD MUX)
                </text>

                {/* COB Epoxy Blob Icon */}
                <rect
                  x="604"
                  y="86"
                  width="124"
                  height="112"
                  rx="10"
                  fill="#0F172A"
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                <circle cx="666" cy="142" r="28" fill="#1E293B" stroke="#475569" />
                <text
                  x="666"
                  y="138"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="IBM Plex Mono"
                  fontWeight="700"
                  fill="#F8FAFC"
                >
                  COB U2
                </text>
                <text
                  x="666"
                  y="153"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="IBM Plex Mono"
                  fill="#94A3B8"
                >
                  ADC + MCU
                </text>

                {/* LCD Screen Box */}
                <rect
                  x="768"
                  y="78"
                  width="158"
                  height="72"
                  rx="6"
                  fill="#ECFEFF"
                  stroke="#0891B2"
                  strokeWidth="1.5"
                />
                <text
                  x="847"
                  y="112"
                  textAnchor="middle"
                  fontSize="22"
                  fontFamily="IBM Plex Mono"
                  fontWeight="700"
                  fill="#0F172A"
                >
                  6.86 pH
                </text>
                <text
                  x="847"
                  y="134"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono"
                  fill="#0E7490"
                >
                  LCD1 · 4-Digit MUX
                </text>

                {/* Backlight LED */}
                <rect
                  x="768"
                  y="162"
                  width="158"
                  height="36"
                  rx="5"
                  fill="#F8FAFC"
                  stroke="#CBD5E1"
                />
                <text x="778" y="184" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#334155">
                  LED1 + R5 (220Ω) Backlight
                </text>

                {/* Tactile Buttons */}
                <rect
                  x="604"
                  y="216"
                  width="150"
                  height="56"
                  rx="6"
                  fill="#F8FAFC"
                  stroke="#CBD5E1"
                />
                <text x="616" y="238" fontSize="10" fontWeight="600" fill="#0F172A">
                  SW1: ON / OFF
                </text>
                <text x="616" y="256" fontSize="10" fontWeight="600" fill="#0284C7">
                  SW2: CAL (4.01 / 6.86)
                </text>

                {/* Bus lines COB to LCD */}
                <line x1="728" y1="114" x2="768" y2="114" stroke="#0F172A" strokeWidth="2" />
                <text x="748" y="106" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono" fill="#475569">
                  12×
                </text>
                <line x1="728" y1="178" x2="768" y2="178" stroke="#64748B" strokeWidth="1.5" />
                <line x1="666" y1="198" x2="666" y2="216" stroke="#475569" strokeWidth="1.5" />
              </g>

              {/* BLOCK 3: POWER & PROTECTION */}
              <g
                onClick={() => setGroup('power')}
                className="cursor-pointer transition-opacity duration-200"
                opacity={isHighlighted('power') ? 1 : 0.28}
              >
                <rect
                  x="16"
                  y="316"
                  width="928"
                  height="132"
                  rx="8"
                  fill="#FFFFFF"
                  stroke={selectedGroup === 'power' ? '#0284C7' : '#CBD5E1'}
                  strokeWidth={selectedGroup === 'power' ? '2' : '1'}
                />
                <text x="32" y="340" fontSize="11" fontWeight="600" fill="#0F172A">
                  4. CATU DAYA, PROTEKSI SCHOTTKY & PENYEKAT SILIKON
                </text>

                {/* Battery */}
                <rect
                  x="32"
                  y="358"
                  width="190"
                  height="68"
                  rx="6"
                  fill="#FEFCE8"
                  stroke="#CA8A04"
                />
                <text x="46" y="382" fontSize="10.5" fontFamily="IBM Plex Mono" fontWeight="600" fill="#0F172A">
                  BT1: 2× LR44 (3,0 V)
                </text>
                <text x="46" y="400" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#713F12">
                  Pad Emas Tepi PCB
                </text>
                <text x="46" y="415" fontSize="9" fontFamily="IBM Plex Mono" fill="#854D0E">
                  Konsumsi Total &lt; 0,8 mA
                </text>

                {/* Schottky Diode */}
                <line x1="222" y1="392" x2="290" y2="392" stroke="#0F172A" strokeWidth="1.5" />
                <polygon
                  points="290,378 290,406 314,392"
                  fill="#E2E8F0"
                  stroke="#0F172A"
                  strokeWidth="1.5"
                />
                <polyline
                  points="318,376 314,378 314,406 310,408"
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth="2"
                />
                <text x="278" y="368" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#0F172A">
                  D1: Schottky BAT54
                </text>
                <text x="268" y="424" fontSize="9" fontFamily="IBM Plex Mono" fill="#64748B">
                  Proteksi Terbalik (Vf 0,25V)
                </text>

                {/* Decoupling */}
                <line x1="314" y1="392" x2="520" y2="392" stroke="#0F172A" strokeWidth="1.5" />
                <rect
                  x="410"
                  y="362"
                  width="180"
                  height="60"
                  rx="6"
                  fill="#F8FAFC"
                  stroke="#CBD5E1"
                />
                <text x="424" y="384" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="600" fill="#0F172A">
                  C3 (10µF) // C4 (100nF)
                </text>
                <text x="424" y="402" fontSize="9" fontFamily="IBM Plex Mono" fill="#475569">
                  Filter Riak Tegangan Rel VCC
                </text>

                {/* Silicone Isolation note */}
                <rect
                  x="630"
                  y="358"
                  width="294"
                  height="68"
                  rx="6"
                  fill="#F8FAFC"
                  stroke="#CBD5E1"
                />
                <text x="646" y="382" fontSize="10" fontWeight="600" fill="#0F172A">
                  Isolasi Silikon & Kebersihan Fluks
                </text>
                <text x="646" y="400" fontSize="9.5" fill="#475569">
                  Mencegah arus bocor mikroampere di antara
                </text>
                <text x="646" y="414" fontSize="9.5" fill="#475569">
                  jalur +3V dan input Op-Amp impedansi tinggi.
                </text>
              </g>

              {/* INTER-BLOCK SIGNAL WIRES */}
              {/* Sensor E1 -> Op-Amp + */}
              <path
                d="M 86 116 L 324 116"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2"
                markerEnd="url(#arrowBlue)"
                className={animateSignal ? 'animate-signal-flow' : ''}
              />
              {/* Sensor E2 -> Vref */}
              <path
                d="M 86 198 L 236 198 L 236 244 L 270 244"
                fill="none"
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              {/* Sensor NTC -> COB */}
              <path
                d="M 178 248 L 236 248 L 236 286 L 574 286 L 574 172 L 604 172"
                fill="none"
                stroke="#D97706"
                strokeWidth="1.5"
                className={animateSignal ? 'animate-signal-flow' : ''}
              />
              {/* Op-Amp Out -> COB ADC */}
              <path
                d="M 536 131 L 604 131"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.2"
                markerEnd="url(#arrowBlue)"
                className={animateSignal ? 'animate-signal-flow' : ''}
              />
              {/* Power Rail to AFE & COB */}
              <path
                d="M 590 392 L 666 392 L 666 294"
                fill="none"
                stroke="#DC2626"
                strokeWidth="1.5"
                strokeDasharray="5 3"
              />
            </svg>
          </div>
        </div>

        {/* Selected Schematic Block Technical Summary */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
              <Layers className="w-3.5 h-3.5 text-blue-600" />
              <span>{GROUP_LABELS[activeBlockInfo.id]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">Blok Fungsional</span>
            </div>

            <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
              {activeBlockInfo.title}
            </h3>

            <div className="mt-4 p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-500 mb-1">Rentang Sinyal Kerja</div>
              <div className="text-xs sm:text-sm font-mono text-slate-900 tabular-nums break-words">
                {activeBlockInfo.signalRange}
              </div>
            </div>

            <p className="text-sm text-slate-700 mt-4 leading-relaxed">
              {activeBlockInfo.description}
            </p>

            {activeBlockInfo.keyFormula && (
              <div className="mt-4 p-3 bg-cyan-50/70 border border-cyan-200 rounded-lg overflow-x-auto">
                <div className="text-xs font-medium text-cyan-900 mb-1">Persamaan Kunci</div>
                <div className="text-xs sm:text-sm font-mono text-cyan-950 whitespace-nowrap sm:whitespace-normal">
                  {activeBlockInfo.keyFormula}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Komponen Utama Blok Ini
            </div>
            <ul className="space-y-1.5">
              {activeBlockInfo.components.map((comp) => (
                <li key={comp} className="text-xs font-mono text-slate-700">
                  • {comp}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Complete BOM Table (stacked cards on mobile, full table on md+) */}
      <div
        id="daftar-komponen"
        className="mt-8 sm:mt-10 bg-white border border-slate-200 rounded-xl overflow-hidden scroll-mt-4 md:scroll-mt-20"
      >
        <div className="px-4 sm:px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Daftar Komponen Lengkap (Bill of Materials)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Menampilkan {filteredBom.length} dari {BOM_COMPONENTS.length} komponen rangkaian pH
              meter portable
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
            KATEGORI: {selectedGroup === 'all' ? 'SEMUA' : GROUP_LABELS[selectedGroup].toUpperCase()}
          </span>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden divide-y divide-slate-100">
          {filteredBom.map((item) => (
            <div key={item.designator} className="p-4 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="font-mono text-xs font-semibold text-blue-700 mr-2">
                    {item.designator}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">{item.name}</span>
                </div>
                <span className="font-mono text-xs font-medium text-slate-600 whitespace-nowrap shrink-0 tabular-nums">
                  Qty {item.qty}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-600">
                <span>{item.valueOrPart}</span>
                <span aria-hidden="true">·</span>
                <span>{item.packageType}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4 whitespace-nowrap">Kode</th>
                <th className="py-3 px-4">Nama Komponen</th>
                <th className="py-3 px-4">Nilai / Tipe</th>
                <th className="py-3 px-4 whitespace-nowrap">Kemasan</th>
                <th className="py-3 px-4 text-right whitespace-nowrap">Qty</th>
                <th className="py-3 px-4">Fungsi pada Rangkaian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredBom.map((item) => (
                <tr key={item.designator} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-blue-700 whitespace-nowrap">
                    {item.designator}
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-900 min-w-[200px]">
                    {item.name}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-700 min-w-[180px]">
                    {item.valueOrPart}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-600 whitespace-nowrap">
                    {item.packageType}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-900 text-right tabular-nums">
                    {item.qty}
                  </td>
                  <td className="py-3 px-4 text-xs sm:text-sm text-slate-600 min-w-[260px] leading-relaxed">
                    {item.role}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
