import React, { useMemo, useState } from 'react';
import { Lightbulb, Power, RotateCcw, Sliders } from 'lucide-react';
import { SOLUTION_PRESETS, WORKING_STAGES } from '../data/phMeterData';

const R_GAS = 8.3144626;
const FARADAY = 96485.332;
const IDEAL_SLOPE_25C = (2.302585 * R_GAS * 298.15 * 1000) / FARADAY; // ~59.16 mV/pH

export const WorkingPrincipleSimulator: React.FC = () => {
  const [ph, setPh] = useState<number>(6.86);
  const [tempC, setTempC] = useState<number>(25.0);
  const [atcEnabled, setAtcEnabled] = useState<boolean>(true);
  const [powerOn, setPowerOn] = useState<boolean>(true);
  const [backlightOn, setBacklightOn] = useState<boolean>(true);
  const [probeOffsetMv, setProbeOffsetMv] = useState<number>(0);
  const [calMessage, setCalMessage] = useState<string | null>(null);
  const [activeStage, setActiveStage] = useState<number>(1);

  const calc = useMemo(() => {
    const tempK = tempC + 273.15;
    const actualSlopeMv = (2.302585 * R_GAS * tempK * 1000) / FARADAY; // mV per pH magnitude
    const idealCellMv = -(ph - 7.0) * actualSlopeMv;
    const rawCellMv = idealCellMv + probeOffsetMv;

    // Op-Amp Level Shifter with Vref = +1.500 V
    const vRef = 1.5;
    const opAmpOutV = Math.max(0.05, Math.min(2.95, vRef + rawCellMv / 1000));
    const adcCount = Math.round((opAmpOutV / 3.0) * 4095);

    // MCU calculation: if ATC is ON, uses actualSlopeMv; if OFF, assumes 59.16 mV/pH (25C)
    const assumedSlope = atcEnabled ? actualSlopeMv : IDEAL_SLOPE_25C;
    const measuredPh = 7.0 - rawCellMv / assumedSlope;
    const clampedLcdPh = Math.max(0.0, Math.min(14.0, measuredPh));
    const errorPh = clampedLcdPh - ph;

    return {
      actualSlopeMv,
      rawCellMv,
      opAmpOutV,
      adcCount,
      measuredPh: clampedLcdPh,
      errorPh,
    };
  }, [ph, tempC, atcEnabled, probeOffsetMv]);

  const phClassification = useMemo(() => {
    if (ph < 6.5) {
      return {
        label: '▲ ASAM (Dominan H⁺)',
        textClass: 'text-rose-700',
        beakerFill: '#FFE4E6',
        beakerStroke: '#F43F5E',
      };
    }
    if (ph <= 7.5) {
      return {
        label: '● NETRAL (H⁺ ≈ OH⁻)',
        textClass: 'text-emerald-700',
        beakerFill: '#D1FAE5',
        beakerStroke: '#10B981',
      };
    }
    return {
      label: '▼ BASA (Dominan OH⁻)',
      textClass: 'text-blue-700',
      beakerFill: '#DBEAFE',
      beakerStroke: '#3B82F6',
    };
  }, [ph]);

  const handleCalibrate = () => {
    if (!powerOn) return;
    setProbeOffsetMv(0);
    const nearestBuffer =
      Math.abs(ph - 4.01) < 0.8
        ? '4.01'
        : Math.abs(ph - 6.86) < 0.8
          ? '6.86'
          : Math.abs(ph - 9.18) < 0.8
            ? '9.18'
            : null;
    if (nearestBuffer) {
      setCalMessage(`Terkalibrasi pada buffer standar pH ${nearestBuffer} (Offset = 0,0 mV)`);
    } else {
      setCalMessage('Offset probe dinolkan. Untuk hasil akurat gunakan buffer 4.01 / 6.86 / 9.18.');
    }
  };

  const handleInjectDrift = () => {
    setProbeOffsetMv(14.8); // ~0.25 pH drift
    setCalMessage('Simulasi drift elektroda (+14,8 mV / -0,25 pH). Tekan CAL untuk mengoreksi.');
  };

  // Nernst Curve SVG Coordinates (x: 46..396 for pH 0..14, y: 24..204 for +460mV..-460mV)
  const mapPhToX = (val: number) => 46 + (val / 14) * 350;
  const mapMvToY = (mv: number) => 114 - (mv / 460) * 90;

  const actualY0 = mapMvToY(-(0 - 7) * calc.actualSlopeMv + probeOffsetMv);
  const actualY14 = mapMvToY(-(14 - 7) * calc.actualSlopeMv + probeOffsetMv);
  const idealY0 = mapMvToY(-(0 - 7) * IDEAL_SLOPE_25C);
  const idealY14 = mapMvToY(-(14 - 7) * IDEAL_SLOPE_25C);
  const activePointX = mapPhToX(ph);
  const activePointY = mapMvToY(calc.rawCellMv);

  const stageDetail =
    WORKING_STAGES.find((s) => s.step === activeStage) ?? WORKING_STAGES[0];

  // Number of H+ vs OH- ions rendered inside beaker
  const hIonCount = Math.max(2, Math.min(12, Math.round(14 - ph)));
  const ohIonCount = Math.max(2, Math.min(12, Math.round(ph)));

  return (
    <section id="cara-kerja" className="py-8 sm:py-12 border-t border-slate-200 scroll-mt-4 md:scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-6 sm:mb-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-blue-600 mb-2">
            03. Prinsip Elektrokimia &amp; Pemrosesan Sinyal
          </p>
          <h2 className="text-xl sm:text-3xl font-semibold text-slate-900 tracking-tight text-balance">
            Cara Kerja &amp; Simulator Persamaan Nernst
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Ubah nilai pH, suhu larutan, dan status kompensasi ATC untuk mengamati bagaimana
            tegangan milivolt probe diubah menjadi angka digital pada layar LCD.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleInjectDrift}
            className="flex-1 sm:flex-initial px-3 py-2.5 sm:py-2 min-h-[40px] sm:min-h-0 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Simulasikan Drift Probe
          </button>
          <button
            type="button"
            onClick={() => {
              setPh(6.86);
              setTempC(25.0);
              setAtcEnabled(true);
              setPowerOn(true);
              setProbeOffsetMv(0);
              setCalMessage(null);
            }}
            className="px-3 py-2.5 sm:py-2 min-h-[40px] sm:min-h-0 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Two-Zone Interactive Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        {/* LEFT STAGE (7 cols): Interactive Beaker Probe + LCD Meter + Nernst Curve */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-5 sm:gap-6">
          {/* Top Row: Probe in Beaker + Physical LCD Meter Mockup */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center">
            {/* Beaker + Glass Probe Cross-Section */}
            <div className="md:col-span-6 bg-slate-50 border border-slate-200 rounded-lg p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs mb-2">
                <span className="font-medium text-slate-700">Sel Elektrokimia Probe</span>
                <span className={`font-mono font-semibold text-[11px] sm:text-xs ${phClassification.textClass}`}>
                  {phClassification.label}
                </span>
              </div>

              <svg
                viewBox="0 0 280 230"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Penampang elektroda kaca di dalam larutan uji"
              >
                {/* Beaker body */}
                <path
                  d="M 55 72 L 55 204 Q 55 214 65 214 L 215 214 Q 225 214 225 204 L 225 72"
                  fill="none"
                  stroke="#64748B"
                  strokeWidth="2.5"
                />
                {/* Solution fill */}
                <path
                  d="M 57 108 L 57 203 Q 57 212 66 212 L 214 212 Q 223 212 223 203 L 223 108 Z"
                  fill={phClassification.beakerFill}
                  stroke={phClassification.beakerStroke}
                  strokeWidth="1"
                  opacity="0.85"
                />

                {/* Glass Electrode Stem */}
                <rect
                  x="116"
                  y="14"
                  width="26"
                  height="136"
                  rx="4"
                  fill="#F8FAFC"
                  stroke="#475569"
                  strokeWidth="1.5"
                />
                {/* Internal pH 7 Buffer Fill */}
                <rect x="119" y="84" width="20" height="62" fill="#E0F2FE" />
                {/* Glass Bulb Membrane */}
                <circle
                  cx="129"
                  cy="166"
                  r="17"
                  fill="#BAE6FD"
                  stroke="#0284C7"
                  strokeWidth="2"
                />
                {/* Ag/AgCl Internal Wire */}
                <line x1="129" y1="14" x2="129" y2="165" stroke="#0F172A" strokeWidth="2" />
                <circle cx="129" cy="165" r="3" fill="#0F172A" />

                {/* Reference Electrode Wire beside bulb */}
                <rect
                  x="156"
                  y="24"
                  width="12"
                  height="122"
                  rx="2"
                  fill="#E2E8F0"
                  stroke="#475569"
                  strokeWidth="1.2"
                />
                <line x1="162" y1="146" x2="162" y2="168" stroke="#334155" strokeWidth="2" />

                {/* Dynamic H+ Ions */}
                {Array.from({ length: hIonCount }).map((_, idx) => {
                  const xPos = 72 + ((idx * 37) % 136);
                  const yPos = 122 + ((idx * 29) % 78);
                  if (xPos > 106 && xPos < 172 && yPos < 182) return null;
                  return (
                    <g key={`h-${idx}`}>
                      <circle cx={xPos} cy={yPos} r="7" fill="#FB7185" opacity="0.22" />
                      <text
                        x={xPos}
                        y={yPos + 3}
                        textAnchor="middle"
                        fontSize="8.5"
                        fontFamily="IBM Plex Mono"
                        fontWeight="700"
                        fill="#BE123C"
                      >
                        H⁺
                      </text>
                    </g>
                  );
                })}

                {/* Dynamic OH- Ions */}
                {Array.from({ length: ohIonCount }).map((_, idx) => {
                  const xPos = 80 + ((idx * 43 + 19) % 130);
                  const yPos = 130 + ((idx * 31 + 13) % 72);
                  if (xPos > 106 && xPos < 172 && yPos < 182) return null;
                  return (
                    <g key={`oh-${idx}`}>
                      <circle cx={xPos} cy={yPos} r="7.5" fill="#3B82F6" opacity="0.18" />
                      <text
                        x={xPos}
                        y={yPos + 3}
                        textAnchor="middle"
                        fontSize="7.5"
                        fontFamily="IBM Plex Mono"
                        fontWeight="700"
                        fill="#1D4ED8"
                      >
                        OH⁻
                      </text>
                    </g>
                  );
                })}

                {/* Callout labels */}
                <text x="14" y="34" fontSize="9" fontFamily="IBM Plex Mono" fill="#0F172A">
                  Ag/AgCl Int.
                </text>
                <line x1="80" y1="31" x2="127" y2="31" stroke="#94A3B8" strokeDasharray="2 2" />

                <text x="180" y="38" fontSize="9" fontFamily="IBM Plex Mono" fill="#0F172A">
                  Referensi
                </text>
                <line x1="168" y1="35" x2="178" y2="35" stroke="#94A3B8" strokeDasharray="2 2" />

                <text x="14" y="170" fontSize="9" fontFamily="IBM Plex Mono" fill="#0369A1">
                  Bohlam Kaca
                </text>
                <line x1="78" y1="166" x2="112" y2="166" stroke="#0284C7" strokeDasharray="2 2" />
              </svg>
            </div>

            {/* Interactive Physical LCD Unit Preview */}
            <div className="md:col-span-6 flex flex-col justify-between bg-slate-900 text-slate-100 rounded-xl p-4 sm:p-5 border border-slate-800">
              <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-400 mb-3">
                <span className="font-mono">UNIT DISPLAY pH-02</span>
                <span className="font-mono">
                  {powerOn ? (atcEnabled ? 'ATC AKTIF' : 'ATC NONAKTIF') : 'DAYA MATI'}
                </span>
              </div>

              {/* LCD Glass */}
              <div
                className={`rounded-lg p-3.5 sm:p-4 border transition-colors duration-200 ${
                  !powerOn
                    ? 'bg-slate-800 border-slate-700 text-slate-700'
                    : backlightOn
                      ? 'bg-emerald-200 border-emerald-400 text-slate-900'
                      : 'bg-slate-300 border-slate-400 text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-semibold opacity-80">
                  <span>{powerOn ? 'MEAS' : '---'}</span>
                  <span>{powerOn ? (atcEnabled ? 'ATC' : 'MAN') : ''}</span>
                </div>

                <div className="my-2 flex items-baseline justify-end gap-2">
                  <span className="text-3xl sm:text-4xl font-mono font-bold tracking-tight tabular-nums">
                    {powerOn ? calc.measuredPh.toFixed(2) : '    '}
                  </span>
                  <span className="text-sm font-mono font-semibold">pH</span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono opacity-85 pt-1 border-t border-black/10 tabular-nums">
                  <span>{powerOn ? `${tempC.toFixed(1)} °C` : '--.- °C'}</span>
                  <span>
                    {powerOn ? `${calc.rawCellMv >= 0 ? '+' : ''}${calc.rawCellMv.toFixed(1)} mV` : ''}
                  </span>
                </div>
              </div>

              {/* Physical tactile controls */}
              <div className="grid grid-cols-3 gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setPowerOn((p) => !p)}
                  className={`py-2.5 px-2 min-h-[44px] rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    powerOn
                      ? 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-600'
                      : 'bg-rose-600 text-white hover:bg-rose-500'
                  }`}
                >
                  <Power className="w-3.5 h-3.5" />
                  ON/OFF
                </button>
                <button
                  type="button"
                  onClick={handleCalibrate}
                  disabled={!powerOn}
                  className="py-2.5 px-2 min-h-[44px] rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                >
                  CAL
                </button>
                <button
                  type="button"
                  onClick={() => setBacklightOn((b) => !b)}
                  disabled={!powerOn}
                  className={`py-2.5 px-2 min-h-[44px] rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-40 ${
                    backlightOn
                      ? 'bg-emerald-700 text-white hover:bg-emerald-600'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  LED
                </button>
              </div>

              {calMessage && (
                <p className="text-xs text-cyan-300 mt-3 leading-relaxed font-mono">{calMessage}</p>
              )}
            </div>
          </div>

          {/* Dual-Axis Nernst Curve SVG */}
          <div className="border-t border-slate-200 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Kurva Tegangan Sel Nernst (mV terhadap pH)
                </h3>
                <p className="text-xs text-slate-500">
                  Garis putus-putus: Ideal 25 °C (-59,16 mV/pH) · Garis solid: Kondisi Aktual (
                  {tempC.toFixed(1)} °C)
                </p>
              </div>
              <span className="text-xs font-mono text-slate-600 tabular-nums">
                Slope Aktual: -{calc.actualSlopeMv.toFixed(2)} mV/pH
              </span>
            </div>

            <svg
              viewBox="0 0 420 230"
              className="w-full h-auto bg-slate-50 border border-slate-200 rounded-lg"
              role="img"
              aria-label="Grafik hubungan potensial Nernst mV terhadap nilai pH"
            >
              {/* Grid lines */}
              {[0, 2, 4, 6, 7, 8, 10, 12, 14].map((tick) => {
                const x = mapPhToX(tick);
                return (
                  <g key={`x-${tick}`}>
                    <line
                      x1={x}
                      y1="20"
                      x2={x}
                      y2="204"
                      stroke={tick === 7 ? '#94A3B8' : '#E2E8F0'}
                      strokeWidth={tick === 7 ? '1.2' : '1'}
                    />
                    <text
                      x={x}
                      y="220"
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="IBM Plex Mono"
                      fill="#64748B"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}
              {[-400, -200, 0, 200, 400].map((mvTick) => {
                const y = mapMvToY(mvTick);
                return (
                  <g key={`y-${mvTick}`}>
                    <line
                      x1="46"
                      y1={y}
                      x2="396"
                      y2={y}
                      stroke={mvTick === 0 ? '#94A3B8' : '#E2E8F0'}
                      strokeWidth={mvTick === 0 ? '1.2' : '1'}
                    />
                    <text
                      x="40"
                      y={y + 3}
                      textAnchor="end"
                      fontSize="9"
                      fontFamily="IBM Plex Mono"
                      fill="#64748B"
                    >
                      {mvTick}
                    </text>
                  </g>
                );
              })}

              {/* Ideal 25C dashed curve */}
              <line
                x1={mapPhToX(0)}
                y1={idealY0}
                x2={mapPhToX(14)}
                y2={idealY14}
                stroke="#64748B"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />

              {/* Actual Temp curve */}
              <line
                x1={mapPhToX(0)}
                y1={actualY0}
                x2={mapPhToX(14)}
                y2={actualY14}
                stroke="#0284C7"
                strokeWidth="2.5"
              />

              {/* Crosshair for active reading */}
              <line
                x1={activePointX}
                y1="20"
                x2={activePointX}
                y2="204"
                stroke="#0284C7"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <line
                x1="46"
                y1={activePointY}
                x2="396"
                y2={activePointY}
                stroke="#0284C7"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <circle
                cx={activePointX}
                cy={activePointY}
                r="5.5"
                fill="#2563EB"
                stroke="#FFFFFF"
                strokeWidth="2"
              />

              {/* Live Coordinate HUD */}
              <rect
                x="260"
                y="24"
                width="132"
                height="34"
                rx="4"
                fill="#FFFFFF"
                stroke="#CBD5E1"
              />
              <text x="268" y="39" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#0F172A">
                pH: {ph.toFixed(2)}
              </text>
              <text x="268" y="52" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#0284C7">
                E : {calc.rawCellMv >= 0 ? '+' : ''}
                {calc.rawCellMv.toFixed(1)} mV
              </text>
            </svg>
          </div>
        </div>

        {/* RIGHT CONTROL DECK (5 cols): Sliders, Presets, ATC, Live Signal Telemetry */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 flex flex-col justify-between gap-5 sm:gap-6">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Sliders className="w-3.5 h-3.5 text-blue-600" />
              Parameter Sampel Uji
            </div>

            {/* Solution Presets: swipeable rail on mobile, wrapped on desktop */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">
                Pilih Larutan Sampel Cepat
              </label>
              <div className="flex overflow-x-auto pb-1 gap-1.5 sm:flex-wrap sm:overflow-visible sm:pb-0 no-scrollbar">
                {SOLUTION_PRESETS.map((preset) => {
                  const isMatch =
                    Math.abs(ph - preset.ph) < 0.05 && Math.abs(tempC - preset.tempC) < 0.5;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setPh(preset.ph);
                        setTempC(preset.tempC);
                      }}
                      className={`px-3 py-2 sm:px-2.5 sm:py-1.5 min-h-[38px] sm:min-h-0 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isMatch
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {preset.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* pH Slider */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="ph-slider" className="text-sm font-medium text-slate-800">
                  Tingkat Keasaman / Kebasaan (pH)
                </label>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {ph.toFixed(2)} pH
                </span>
              </div>
              <input
                id="ph-slider"
                type="range"
                min="0"
                max="14"
                step="0.01"
                value={ph}
                onChange={(e) => setPh(parseFloat(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                <span>0,00 (Asam Kuat)</span>
                <span>7,00 (Netral)</span>
                <span>14,00 (Basa Kuat)</span>
              </div>
            </div>

            {/* Temperature Slider */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="temp-slider" className="text-sm font-medium text-slate-800">
                  Suhu Larutan Sampel
                </label>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {tempC.toFixed(1)} °C
                </span>
              </div>
              <input
                id="temp-slider"
                type="range"
                min="0"
                max="60"
                step="0.5"
                value={tempC}
                onChange={(e) => setTempC(parseFloat(e.target.value))}
                className="w-full accent-cyan-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                <span>0,0 °C (-54,2 mV/pH)</span>
                <span>25,0 °C</span>
                <span>60,0 °C (-66,1 mV/pH)</span>
              </div>
            </div>

            {/* ATC Toggle */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
              <div>
                <div className="text-sm font-medium text-slate-900">
                  Kompensasi Suhu Otomatis (ATC)
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Matikan untuk melihat galat pembacaan akibat perubahan suhu terhadap 25 °C.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={atcEnabled}
                onClick={() => setAtcEnabled((prev) => !prev)}
                className={`w-full sm:w-auto px-3.5 py-2.5 sm:py-1.5 min-h-[40px] sm:min-h-0 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  atcEnabled
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200'
                }`}
              >
                {atcEnabled ? 'ATC: AKTIF' : 'ATC: MATI'}
              </button>
            </div>
          </div>

          {/* Live Signal Chain Telemetry Breakdown */}
          <div className="border-t border-slate-200 pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Rantai Pengolahan Sinyal Real-Time
            </h3>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="text-[11px] text-slate-500">1. Output Probe Kaca</div>
                <div className="text-sm sm:text-base font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {calc.rawCellMv >= 0 ? '+' : ''}
                  {calc.rawCellMv.toFixed(1)}{' '}
                  <span className="text-[11px] sm:text-xs font-normal text-slate-500">mV</span>
                </div>
              </div>
              <div className="p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="text-[11px] text-slate-500">2. Output Op-Amp (+1,5V)</div>
                <div className="text-sm sm:text-base font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {calc.opAmpOutV.toFixed(3)}{' '}
                  <span className="text-[11px] sm:text-xs font-normal text-slate-500">V</span>
                </div>
              </div>
              <div className="p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="text-[11px] text-slate-500">3. Cacah ADC (12-bit)</div>
                <div className="text-sm sm:text-base font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {calc.adcCount}{' '}
                  <span className="text-[11px] sm:text-xs font-normal text-slate-500">/ 4095</span>
                </div>
              </div>
              <div className="p-2.5 sm:p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="text-[11px] text-slate-500">4. Deviasi / Galat LCD</div>
                <div
                  className={`text-sm sm:text-base font-mono font-semibold tabular-nums mt-0.5 ${
                    Math.abs(calc.errorPh) > 0.05 ? 'text-amber-700' : 'text-emerald-700'
                  }`}
                >
                  {calc.errorPh >= 0 ? '+' : ''}
                  {calc.errorPh.toFixed(2)}{' '}
                  <span className="text-[11px] sm:text-xs font-normal text-slate-500">pH</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Stage Signal Chain Step-by-Step Guide */}
      <div className="mt-8 sm:mt-10 bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 pb-4 sm:pb-5 border-b border-slate-200">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">
              Alur Kerja Lengkap dari Ion Larutan ke Layar LCD (5 Tahap)
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Klik setiap tahap untuk menelusuri transformasi sinyal fisik menjadi pembacaan digital.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
            TAHAP {activeStage} / {WORKING_STAGES.length}
          </span>
        </div>

        {/* Stepper Selector Buttons: swipeable horizontal strip on mobile, 5-col grid on sm+ */}
        <div className="flex overflow-x-auto gap-2 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0 mt-4 sm:mt-5 no-scrollbar">
          {WORKING_STAGES.map((stage) => {
            const isCurrent = stage.step === activeStage;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStage(stage.step)}
                className={`min-w-[145px] sm:min-w-0 shrink-0 text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div
                  className={`text-[11px] font-mono ${
                    isCurrent ? 'text-cyan-300' : 'text-slate-500'
                  }`}
                >
                  Tahap 0{stage.step}
                </div>
                <div className="text-xs font-semibold mt-1 line-clamp-2">{stage.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Deep Dive */}
        <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-7">
            <div className="text-xs font-mono text-blue-600 mb-1">
              {stageDetail.domain} · Tahap 0{stageDetail.step}
            </div>
            <h4 className="text-xl font-semibold text-slate-900">{stageDetail.title}</h4>
            <p className="text-sm text-slate-700 mt-2.5 leading-relaxed">
              {stageDetail.explanation}
            </p>
          </div>
          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-500">Sinyal Masukan (Input)</div>
              <div className="text-xs sm:text-sm font-mono font-medium text-slate-900 mt-1">
                {stageDetail.inputSignal}
              </div>
            </div>
            <div className="p-3.5 bg-cyan-50/70 border border-cyan-200 rounded-lg">
              <div className="text-xs text-cyan-800">Sinyal Keluaran (Output)</div>
              <div className="text-xs sm:text-sm font-mono font-medium text-cyan-950 mt-1">
                {stageDetail.outputSignal}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
