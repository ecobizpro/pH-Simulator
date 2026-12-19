import React, { useState } from 'react';
import { Eye, EyeOff, FlipHorizontal2, RotateCcw, Wrench, Cpu, ZoomIn, ZoomOut } from 'lucide-react';
import {
  GROUP_LABELS,
  PCB_HOTSPOTS,
  type FunctionalGroup,
  type PcbHotspot,
  type PcbSide,
} from '../data/phMeterData';

interface PcbInspectorProps {
  onSelectGroup?: (group: FunctionalGroup) => void;
}

type ViewMode = 'top' | 'bottom' | 'both';

export const PcbInspector: React.FC<PcbInspectorProps> = ({ onSelectGroup }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('top');
  const [selectedId, setSelectedId] = useState<string>('opamp-ic');
  const [showPins, setShowPins] = useState<boolean>(true);
  const [zoomedMobile, setZoomedMobile] = useState<boolean>(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedHotspot: PcbHotspot =
    PCB_HOTSPOTS.find((h) => h.id === selectedId) ?? PCB_HOTSPOTS[0];

  const handleSelectHotspot = (hotspot: PcbHotspot) => {
    setSelectedId(hotspot.id);
    if (viewMode !== 'both') {
      setViewMode(hotspot.side);
    }
    onSelectGroup?.(hotspot.group);
  };

  const renderPcbCanvas = (side: PcbSide) => {
    const isTop = side === 'top';
    const imgSrc = isTop
      ? `${import.meta.env.BASE_URL}assets/aistudio/images__1__d27bf020.jpeg`
      : `${import.meta.env.BASE_URL}assets/aistudio/images_a84f5ad8.jpeg`;
    const sideTitle = isTop
      ? 'Sisi Atas PCB (Komponen Utama, Tombol & LCD)'
      : 'Sisi Bawah PCB (Op-Amp Impedansi Tinggi & Jalur Probe)';
    const hotspots = PCB_HOTSPOTS.filter((h) => h.side === side);
    const hasFailed = failedImages[side];

    return (
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="flex items-start sm:items-center justify-between gap-3 px-3.5 sm:px-4 py-3 border-b border-slate-200 bg-slate-50">
          <div className="min-w-0">
            <h3 className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
              {sideTitle}
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
              {hotspots.length} titik komponen · Klik pin untuk detail
            </p>
          </div>
          <span className="text-[10px] sm:text-xs font-mono text-slate-500 whitespace-nowrap shrink-0 mt-0.5 sm:mt-0">
            {isTop ? 'TOP LAYER' : 'BOTTOM'}
          </span>
        </div>

        <div className="overflow-x-auto bg-slate-100 select-none touch-pan-x">
          <div className={`relative ${zoomedMobile ? 'min-w-[680px] sm:min-w-0' : 'w-full'}`}>
            {!hasFailed ? (
              <img
                src={imgSrc}
                alt={sideTitle}
                referrerPolicy="no-referrer"
                onError={() => setFailedImages((prev) => ({ ...prev, [side]: true }))}
                className="w-full h-auto block object-cover"
              />
            ) : (
              <div className="aspect-[16/9] w-full flex flex-col items-center justify-center bg-slate-100 text-slate-500 p-6 text-center">
                <Cpu className="w-8 h-8 mb-2 text-slate-400" />
                <p className="text-sm font-medium text-slate-700">{sideTitle}</p>
                <p className="text-xs text-slate-500 mt-1">
                  Gunakan tombol titik komponen di bawah untuk membaca spesifikasi.
                </p>
              </div>
            )}

            {showPins &&
              hotspots.map((spot) => {
                const isActive = spot.id === selectedHotspot.id;
                const pinSizeClass = zoomedMobile
                  ? 'w-8 h-8 text-xs'
                  : 'w-5 h-5 text-[9px] sm:w-8 sm:h-8 sm:text-xs';
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleSelectHotspot(spot)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={`${spot.code}: ${spot.name}`}
                    aria-pressed={isActive}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full font-mono font-bold flex items-center justify-center transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 cursor-pointer ${pinSizeClass} ${
                      isActive
                        ? 'bg-blue-600 text-white ring-2 sm:ring-4 ring-blue-600/25 scale-110 z-20'
                        : 'bg-white/95 text-slate-900 border border-slate-300 hover:bg-blue-50 hover:border-blue-500 hover:scale-105 z-10 shadow-sm'
                    }`}
                  >
                    {spot.code}
                  </button>
                );
              })}
          </div>
        </div>

        {/* Mobile zoom hint */}
        {zoomedMobile && (
          <div className="sm:hidden px-3.5 py-1.5 bg-blue-50 border-t border-blue-100 text-[11px] font-medium text-blue-700">
            Geser gambar PCB ke kiri atau kanan untuk memeriksa seluruh pin.
          </div>
        )}

        {/* Quick-access index list: horizontal swipe rail on mobile, wrapped on tablet/desktop */}
        <div className="p-3 border-t border-slate-200 bg-white space-y-2.5">
          <div className="flex overflow-x-auto pb-1 gap-1.5 sm:flex-wrap sm:overflow-visible sm:pb-0 no-scrollbar">
            {hotspots.map((spot) => {
              const isActive = spot.id === selectedHotspot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelectHotspot(spot)}
                  className={`px-3 py-2 sm:px-2.5 sm:py-1.5 min-h-[38px] sm:min-h-0 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <span className="font-mono mr-1.5">{spot.code}</span>
                  {spot.name}
                </button>
              );
            })}
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>
              Kredit gambar PCB:{' '}
              <a
                href="https://www.allaboutcircuits.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 hover:text-slate-900 underline underline-offset-2"
              >
                allaboutcircuits.com
              </a>
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="inspektur-pcb" className="py-8 sm:py-12 border-t border-slate-200 scroll-mt-4 md:scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-6 sm:mb-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-blue-600 mb-2">
            01. Bedah Fisik Perangkat Keras
          </p>
          <h2 className="text-xl sm:text-3xl font-semibold text-slate-900 tracking-tight text-balance">
            Inspektur PCB Dua Sisi pH Meter Portable
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Telusuri tata letak komponen asli pada papan sirkuit sisi atas dan sisi bawah. Klik
            nomor pin pada foto PCB untuk melihat fungsi elektronis dan diagnosa kerusakannya.
          </p>
        </div>

        {/* Workspace toolbar controls */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0 w-full md:w-auto">
          <div
            role="tablist"
            aria-label="Pilih Sisi PCB"
            className="grid grid-cols-3 sm:flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'top'}
              onClick={() => {
                setViewMode('top');
                if (selectedHotspot.side !== 'top') {
                  setSelectedId('cob-ic');
                }
              }}
              className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'top'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sisi Atas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'bottom'}
              onClick={() => {
                setViewMode('bottom');
                if (selectedHotspot.side !== 'bottom') {
                  setSelectedId('opamp-ic');
                }
              }}
              className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'bottom'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sisi Bawah
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'both'}
              onClick={() => setViewMode('both')}
              className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                viewMode === 'both'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FlipHorizontal2 className="w-3.5 h-3.5" />
              Dua Sisi
            </button>
          </div>

          <div className="grid grid-cols-2 sm:flex gap-2">
            <button
              type="button"
              onClick={() => setZoomedMobile((prev) => !prev)}
              className={`sm:hidden px-3 py-2 min-h-[40px] text-xs font-medium rounded-lg border transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                zoomedMobile
                  ? 'bg-blue-50 border-blue-300 text-blue-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {zoomedMobile ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
              {zoomedMobile ? 'Pas Layar' : 'Perbesar'}
            </button>

            <button
              type="button"
              onClick={() => setShowPins((prev) => !prev)}
              className="px-3 py-2 min-h-[40px] sm:min-h-0 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showPins ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showPins ? 'Sembunyikan Pin' : 'Tampilkan Pin'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Workspace: PCB Visual Stage + Detail Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        <div className="lg:col-span-7 space-y-5 sm:space-y-6">
          {(viewMode === 'top' || viewMode === 'both') && renderPcbCanvas('top')}
          {(viewMode === 'bottom' || viewMode === 'both') && renderPcbCanvas('bottom')}
        </div>

        {/* Component Detail Inspector */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 lg:sticky lg:top-20">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
              <span className="font-mono font-semibold text-blue-600">{selectedHotspot.code}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedHotspot.side === 'top' ? 'Sisi Atas PCB' : 'Sisi Bawah PCB'}</span>
              <span aria-hidden="true">·</span>
              <span>{GROUP_LABELS[selectedHotspot.group]}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setViewMode(selectedHotspot.side === 'top' ? 'bottom' : 'top');
                setSelectedId(selectedHotspot.side === 'top' ? 'opamp-ic' : 'cob-ic');
              }}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer py-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Balik Sisi
            </button>
          </div>

          <div className="mt-5">
            <h3 className="text-xl font-semibold text-slate-900 leading-snug">
              {selectedHotspot.name}
            </h3>
            <p className="text-xs font-mono text-slate-500 mt-1">
              Label Foto: {selectedHotspot.englishLabel}
            </p>
            <p className="text-sm text-slate-700 mt-3 leading-relaxed">
              {selectedHotspot.summary}
            </p>
          </div>

          <div className="mt-5 p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="text-xs font-medium text-slate-500 mb-1">Spesifikasi Elektris</div>
            <div className="text-xs sm:text-sm font-mono text-slate-900 tabular-nums leading-relaxed">
              {selectedHotspot.electricalSpec}
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Prinsip Kerja pada Rangkaian
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedHotspot.howItWorks}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 inline-flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-amber-600" />
                Diagnosa & Perawatan Lapangan
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedHotspot.troubleshooting}
              </p>
            </div>
          </div>

          {/* Mystery IC / Secret Sauce engineering clarification */}
          <div className="mt-6 pt-4 border-t border-slate-200">
            <p className="text-xs text-slate-500 leading-relaxed">
              <strong className="text-slate-700">Catatan Rekayasa Balik:</strong> Pada foto PCB
              teardown, <span className="font-mono text-slate-700">"Unknown IC"</span> di sisi
              bawah tepat di sebelah sambungan elektroda internal adalah{' '}
              <strong className="text-slate-800">CMOS/JFET Op-Amp Buffer</strong> (seperti
              LMC6482/TLC272) berimpedansi teraohm, sedangkan{' '}
              <span className="font-mono text-slate-700">"Secret sauce"</span> di sisi atas
              adalah <strong className="text-slate-800">COB ASIC/MCU + ADC + LCD Driver</strong>.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};
