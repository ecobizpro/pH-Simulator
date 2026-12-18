import React, { useState } from 'react';
import { PcbInspector } from './components/PcbInspector';
import { SchematicExplorer } from './components/SchematicExplorer';
import { WorkingPrincipleSimulator } from './components/WorkingPrincipleSimulator';
import type { FunctionalGroup } from './data/phMeterData';

export function App() {
  const [selectedGroup, setSelectedGroup] = useState<FunctionalGroup | 'all'>('all');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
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
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Uji Simulator
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Split */}
        <section className="py-10 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-3">
                <span>Instrumen Elektrokimia</span>
                <span aria-hidden="true">·</span>
                <span>Arsitektur PCB 2-Sisi</span>
                <span aria-hidden="true">·</span>
                <span>Rangkaian & Prinsip Kerja</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 tracking-tight leading-[1.15] text-balance">
                Anatomi PCB pH Meter Portable, Rangkaian Komponen & Cara Kerjanya
              </h1>

              <p className="text-base text-slate-600 mt-4 leading-relaxed max-w-xl">
                Alat ukur pH saku memadukan sensor kaca berimpedansi ratusan megaohm, penguat
                penyangga CMOS arus picoampere di sisi bawah PCB, dan mikrokontroler COB di sisi
                atas untuk mengubah konsentrasi ion H⁺ menjadi angka presisi 0,01 pH.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('inspektur-pcb')}
                  className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Mulai Inspeksi PCB
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('skematik')}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Lihat Skematik Lengkap
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                <div className="relative flex-1 min-h-[240px] bg-slate-100">
                  <img
                    src="/assets/aistudio/images__1__d27bf020.jpeg"
                    alt="Foto teardown PCB pH meter portable sisi atas dengan probe kaca dan LCD"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-5 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-cyan-300">
                      <span>REFERENSI TEARDOWN AKTUAL</span>
                      <a
                        href="https://www.allaboutcircuits.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-200 hover:text-white underline underline-offset-2"
                      >
                        Kredit Gambar: allaboutcircuits.com
                      </a>
                    </div>
                    <div className="text-sm sm:text-base font-semibold mt-0.5">
                      Probe Kaca Ag/AgCl · COB Controller · Dioda Schottky · LCD 4-Digit
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Key Specification Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Impedansi Probe Kaca</div>
              <div className="text-xl sm:text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1">
                10–1000 <span className="text-xs uppercase text-slate-400">MΩ</span>
              </div>
              <div className="text-xs font-mono text-slate-500 mt-1">
                Membutuhkan Op-Amp &gt; 1 TΩ
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Sensitivitas Nernst (25 °C)</div>
              <div className="text-xl sm:text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1">
                -59,16 <span className="text-xs uppercase text-slate-400">mV/pH</span>
              </div>
              <div className="text-xs font-mono text-slate-500 mt-1">
                0,00 mV pada pH 7,00
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Catu Daya Portabel</div>
              <div className="text-xl sm:text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1">
                3,00 <span className="text-xs uppercase text-slate-400">V DC</span>
              </div>
              <div className="text-xs font-mono text-slate-500 mt-1">
                2× Baterai Kancing LR44
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Rentang & Resolusi</div>
              <div className="text-xl sm:text-2xl font-mono font-semibold text-slate-900 tabular-nums mt-1">
                0,00–14,00 <span className="text-xs uppercase text-slate-400">pH</span>
              </div>
              <div className="text-xs font-mono text-slate-500 mt-1">
                Kalibrasi 2–3 Titik Buffer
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
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2 text-center sm:text-left">
            <span className="font-medium text-slate-700">MST Wastewater Service</span>
            <span aria-hidden="true">|</span>
            <a
              href="https://www.mediasarangtawon.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-700 hover:text-slate-900 underline underline-offset-2"
            >
              www.mediasarangtawon.com
            </a>
            <span aria-hidden="true">·</span>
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
          <div className="flex items-center gap-4">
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
    </div>
  );
}

export default App;
