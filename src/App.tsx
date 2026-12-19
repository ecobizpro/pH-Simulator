import React, { useEffect, useState } from 'react';
import { Activity, Cpu, Layers, List } from 'lucide-react';
import { PcbInspector } from './components/PcbInspector';
import { SchematicExplorer } from './components/SchematicExplorer';
import { WorkingPrincipleSimulator } from './components/WorkingPrincipleSimulator';
import type { FunctionalGroup } from './data/phMeterData';

export function App() {
  const [selectedGroup, setSelectedGroup] = useState<FunctionalGroup | 'all'>('all');
  const [activeSection, setActiveSection] = useState<string>('inspektur-pcb');

  useEffect(() => {
    const ids = ['inspektur-pcb', 'skematik', 'daftar-komponen', 'cara-kerja'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col pb-16 md:pb-0">
      {/* Strict 3-Zone Top Bar Contract (non-sticky on mobile so combined sticky height stays well under 15%) */}
      <header className="bg-white border-b border-slate-200 md:sticky md:top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between gap-4 md:gap-8">
          <a
            href="#top"
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            LabInstrumen pH-02
          </a>

          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#inspektur-pcb"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Inspektur PCB
            </a>
            <a
              href="#skematik"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Skematik
            </a>
            <a
              href="#daftar-komponen"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Komponen
            </a>
            <a
              href="#cara-kerja"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cara Kerja
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('cara-kerja')}
              className="px-3.5 sm:px-4 py-2 min-h-[40px] md:min-h-0 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Uji Simulator
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Split */}
        <section className="py-6 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-500 mb-3">
                <span>Instrumen Elektrokimia</span>
                <span aria-hidden="true">·</span>
                <span>Arsitektur PCB 2-Sisi</span>
                <span aria-hidden="true">·</span>
                <span>Rangkaian &amp; Prinsip Kerja</span>
              </div>

              <h1 className="text-[1.65rem] sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 tracking-tight leading-[1.18] text-balance">
                Anatomi PCB pH Meter Portable, Rangkaian Komponen &amp; Cara Kerjanya
              </h1>

              <p className="text-sm sm:text-base text-slate-600 mt-3.5 sm:mt-4 leading-relaxed max-w-xl">
                Alat ukur pH saku memadukan sensor kaca berimpedansi ratusan megaohm, penguat
                penyangga CMOS arus picoampere di sisi bawah PCB, dan mikrokontroler COB di sisi
                atas untuk mengubah konsentrasi ion H⁺ menjadi angka presisi 0,01 pH.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('inspektur-pcb')}
                  className="px-4 py-3 sm:py-2.5 min-h-[44px] text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 active:bg-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center"
                >
                  Mulai Inspeksi PCB
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('skematik')}
                  className="px-4 py-3 sm:py-2.5 min-h-[44px] text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 active:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center"
                >
                  Lihat Skematik Lengkap
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                <div className="relative flex-1 min-h-[210px] sm:min-h-[240px] bg-slate-100">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/images__1__d27bf020.jpeg`}
                    alt="Foto teardown PCB pH meter portable sisi atas dengan probe kaca dan LCD"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-3.5 sm:p-5 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] sm:text-xs font-mono text-cyan-300">
                      <span>REFERENSI TEARDOWN AKTUAL</span>
                      <a
                        href="https://www.allaboutcircuits.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-200 hover:text-white underline underline-offset-2"
                      >
                        Kredit: allaboutcircuits.com
                      </a>
                    </div>
                    <div className="text-xs sm:text-base font-semibold mt-1 leading-snug">
                      Probe Kaca Ag/AgCl · COB Controller · Dioda Schottky · LCD 4-Digit
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Key Specification Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8">
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4">
              <div className="text-[11px] sm:text-xs text-slate-500">Impedansi Probe Kaca</div>
              <div className="text-lg sm:text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1 leading-tight">
                10–1000 <span className="text-[11px] sm:text-xs uppercase text-slate-400">MΩ</span>
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-slate-500 mt-1">
                Op-Amp &gt; 1 TΩ
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4">
              <div className="text-[11px] sm:text-xs text-slate-500">Sensitivitas Nernst</div>
              <div className="text-lg sm:text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1 leading-tight">
                -59,16 <span className="text-[11px] sm:text-xs uppercase text-slate-400">mV/pH</span>
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-slate-500 mt-1">
                0,00 mV @ pH 7,00
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4">
              <div className="text-[11px] sm:text-xs text-slate-500">Catu Daya Portabel</div>
              <div className="text-lg sm:text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1 leading-tight">
                3,00 <span className="text-[11px] sm:text-xs uppercase text-slate-400">V DC</span>
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-slate-500 mt-1">
                2× Baterai LR44
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4">
              <div className="text-[11px] sm:text-xs text-slate-500">Rentang &amp; Resolusi</div>
              <div className="text-lg sm:text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1 leading-tight">
                0,00–14,00 <span className="text-[11px] sm:text-xs uppercase text-slate-400">pH</span>
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-slate-500 mt-1">
                Kalibrasi 2–3 Titik
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Interactive PCB Top & Bottom Teardown */}
        <PcbInspector onSelectGroup={(group) => setSelectedGroup(group)} />

        {/* Section 2: Interactive Complete Schematic + BOM Table */}
        <SchematicExplorer
          activeGroup={selectedGroup}
          onGroupChange={(group) => setSelectedGroup(group)}
        />

        {/* Section 3: Working Principle + Nernst Simulator */}
        <WorkingPrincipleSimulator />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8 sm:mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2 text-center sm:text-left">
            <span>
              Sumber Foto PCB:{' '}
              <a
                href="https://www.allaboutcircuits.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 hover:text-slate-900 underline underline-offset-2"
              >
                All About Circuits
              </a>
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#inspektur-pcb" className="hover:text-slate-900">
              Inspektur PCB
            </a>
            <a href="#skematik" className="hover:text-slate-900">
              Skematik
            </a>
            <a href="#cara-kerja" className="hover:text-slate-900">
              Simulator Nernst
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Thumb Navigation Bar */}
      <nav
        aria-label="Navigasi Cepat Seluler"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 h-16">
          {[
            { id: 'inspektur-pcb', label: 'PCB', icon: Cpu },
            { id: 'skematik', label: 'Skematik', icon: Layers },
            { id: 'daftar-komponen', label: 'Komponen', icon: List },
            { id: 'cara-kerja', label: 'Simulator', icon: Activity },
          ].map(({ id, label, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer min-h-[44px] ${
                  isActive ? 'text-blue-600' : 'text-slate-500 active:text-slate-900'
                }`}
                aria-current={isActive ? 'location' : undefined}
              >
                <Icon className="w-5 h-5" />
                <span className="leading-none">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;
