export type PcbSide = 'top' | 'bottom';

export type FunctionalGroup = 'sensor' | 'afe' | 'power' | 'digital';

export interface PcbHotspot {
  id: string;
  code: string;
  side: PcbSide;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  name: string;
  englishLabel: string;
  group: FunctionalGroup;
  summary: string;
  electricalSpec: string;
  howItWorks: string;
  troubleshooting: string;
}

export interface BomComponent {
  designator: string;
  name: string;
  valueOrPart: string;
  packageType: string;
  category: FunctionalGroup;
  qty: number;
  role: string;
}

export interface SchematicBlock {
  id: FunctionalGroup;
  title: string;
  shortTitle: string;
  signalRange: string;
  description: string;
  keyFormula?: string;
  components: string[];
}

export interface WorkingStage {
  step: number;
  title: string;
  domain: string;
  inputSignal: string;
  outputSignal: string;
  explanation: string;
}

export interface SolutionPreset {
  id: string;
  name: string;
  ph: number;
  tempC: number;
  category: 'Asam Kuat' | 'Asam Lemah' | 'Buffer Kalibrasi' | 'Netral' | 'Basa Lemah' | 'Basa Kuat';
}

export const GROUP_LABELS: Record<FunctionalGroup, string> = {
  sensor: 'Sensor Elektroda',
  afe: 'Analog Front-End (AFE)',
  power: 'Catu Daya & Proteksi',
  digital: 'Kontroler & Display',
};

export const PCB_HOTSPOTS: PcbHotspot[] = [
  // TOP SIDE (images__1__d27bf020.jpeg)
  {
    id: 'glass-electrode',
    code: 'T1',
    side: 'top',
    x: 7.5,
    y: 46,
    name: 'Bohlam Kaca Sensitif H⁺',
    englishLabel: 'Glass electrode (filled with solution)',
    group: 'sensor',
    summary: 'Membran kaca tipis (~0,1 mm) berisi larutan penyangga internal HCl/KCl pH 7,00.',
    electricalSpec: 'Impedansi sangat tinggi: 10 MΩ – 1.000 MΩ · Potensial ±414 mV',
    howItWorks:
      'Ketika dicelupkan ke sampel, lapisan gel terhidrasi di permukaan luar kaca bertukar ion Na⁺ dengan ion H⁺ larutan. Perbedaan konsentrasi H⁺ antara sisi luar dan larutan buffer internal menghasilkan beda potensial elektrokimia sesuai persamaan Nernst (-59,16 mV/pH pada 25 °C).',
    troubleshooting:
      'Jika membran kaca retak atau kering terlalu lama, pembacaan menjadi lambat/tidak stabil. Simpan selalu dalam larutan KCl 3M.',
  },
  {
    id: 'internal-electrode',
    code: 'T2',
    side: 'top',
    x: 13.5,
    y: 45.5,
    name: 'Elektroda Internal Ag/AgCl',
    englishLabel: 'Internal electrode (inside glass chamber)',
    group: 'sensor',
    summary: 'Kawat perak berlapis perak klorida (Ag/AgCl) yang terendam di dalam tabung kaca sensor.',
    electricalSpec: 'Kawat Ag/AgCl · Potensial konstan terhadap larutan KCl internal',
    howItWorks:
      'Mengonversi konduksi ionik di dalam larutan buffer pH 7 internal menjadi arus elektron melalui kawat logam menuju kaki input non-inverting (+) Op-Amp di sisi bawah PCB.',
    troubleshooting:
      'Gelembung udara yang terjebak di ujung bohlam kaca dapat memutus kontak larutan dengan kawat Ag/AgCl sehingga angka pH meloncat acak.',
  },
  {
    id: 'reference-electrode',
    code: 'T3',
    side: 'top',
    x: 20.5,
    y: 55,
    name: 'Elektroda Referensi Eksternal',
    englishLabel: 'Reference electrode',
    group: 'sensor',
    summary: 'Kawat referensi yang menyediakan titik potensial acuan tetap (0 V relatif) di dalam larutan uji.',
    electricalSpec: 'Terhubung ke Virtual Ground Vref (+1,50 V DC pada rangkaian single-supply)',
    howItWorks:
      'Pengukuran tegangan tidak mungkin dilakukan hanya dengan satu titik. Elektroda referensi menutup loop rangkaian melalui larutan sampel, memberikan tegangan acuan konstan yang tidak terpengaruh oleh perubahan pH larutan.',
    troubleshooting:
      'Kontaminasi atau oksidasi pada sambungan kawat referensi menyebabkan pergeseran titik nol (zero offset drift) saat kalibrasi pH 6,86.',
  },
  {
    id: 'cob-ic',
    code: 'T4',
    side: 'top',
    x: 44.5,
    y: 59.5,
    name: 'IC Kontroler Utama & ADC (COB Epoxy)',
    englishLabel: 'Secret sauce (Chip-on-Board ASIC/MCU)',
    group: 'digital',
    summary: 'Die silikon mikrokontroler + ADC resolusi tinggi + LCD driver yang dicor epoksi hitam.',
    electricalSpec: 'Tegangan kerja 2,4–3,3 V · ADC ≥ 12-bit · Direct MUX LCD Driver',
    howItWorks:
      'Membaca tegangan analog dari Op-Amp yang sudah disangga impedansinya, menghitung persamaan linear pH berdasarkan data kalibrasi tersimpan (slope & offset), mengompensasi suhu, dan langsung menggerakkan segmen LCD.',
    troubleshooting:
      'COB dicor epoksi untuk melindungi die dari kelembapan dan menekan biaya produksi. Kerusakan pada IC ini tidak dapat diganti secara manual.',
  },
  {
    id: 'schottky-diode',
    code: 'T5',
    side: 'top',
    x: 49.5,
    y: 50,
    name: 'Dioda Schottky SMD',
    englishLabel: 'Schottky diode',
    group: 'power',
    summary: 'Dioda jatuh tegangan rendah (low forward voltage drop ~0,2–0,3 V) dalam kemasan SOT-23.',
    electricalSpec: 'Vf ≈ 0,25 V · Contoh tipe: BAT54 / 1N5819W',
    howItWorks:
      'Berfungsi sebagai proteksi polaritas baterai terbalik dan/atau penyearah pada rangkaian pembangkit tegangan bias/charge-pump internal tanpa memboroskan tegangan baterai kancing 3 V.',
    troubleshooting:
      'Jika baterai dipasang terbalik dan alat mati total, periksa dioda Schottky ini dengan multimeter mode dioda terhadap kondisi hubung singkat (short) atau putus (open).',
  },
  {
    id: 'tactile-buttons',
    code: 'T6',
    side: 'top',
    x: 59,
    y: 56,
    name: 'Tombol Daya (ON/OFF) & Kalibrasi (CAL)',
    englishLabel: 'ON/OFF and calibration buttons',
    group: 'digital',
    summary: 'Dua sakelar taktil mikro SMD untuk menghidupkan alat dan memicu rutinitas kalibrasi otomatis.',
    electricalSpec: 'Momentary SPST SMD · Active-low dengan resistor pull-up internal',
    howItWorks:
      'Tombol ON/OFF mengaktifkan mode tidur/bangun daya ultra-rendah pada MCU. Tombol CAL jika ditekan 3–5 detik masuk ke mode kalibrasi otomatis yang mengenali buffer pH 6,86, 4,01, atau 9,18.',
    troubleshooting:
      'Kemasukan air pada tombol karet casing sering membuat kontak taktil berkarat sehingga tombol terasa keras atau menekan sendiri terus-menerus.',
  },
  {
    id: 'lcd-backlight',
    code: 'T7',
    side: 'top',
    x: 65.5,
    y: 53.5,
    name: 'LED Backlight LCD & Diffuser Kertas',
    englishLabel: 'LED for LCD backlighting (underneath white paper)',
    group: 'digital',
    summary: 'LED SMD putih/hijau di balik lembaran diffuser kertas putih dengan kabel suplai merah-hitam.',
    electricalSpec: 'If ≈ 5–10 mA melalui resistor pembatas seri (220 Ω – 470 Ω)',
    howItWorks:
      'Menyebarkan cahaya secara merata dari sisi samping ke belakang panel LCD transflektif agar angka pH tetap terbaca jelas di kondisi laboratorium minim cahaya.',
    troubleshooting:
      'Kabel merah-hitam yang tipis rentan putus bila PCB sering dikeluarkan dari casing. Jika lampu mati namun angka tetap tampil, periksa solderan kabel ini.',
  },
  {
    id: 'lcd-screen',
    code: 'T8',
    side: 'top',
    x: 78,
    y: 52,
    name: 'Layar LCD Segmen 4-Digit',
    englishLabel: 'LCD screen',
    group: 'digital',
    summary: 'Panel LCD monokrom 4 digit numerik dengan indikator pH, °C, CAL, dan bingkai penjepit logam.',
    electricalSpec: 'Multiplexed AC drive 1/3 bias · Konsumsi daya < 50 µA',
    howItWorks:
      'Digerakkan langsung oleh sinyal AC gelombang kotak dari pin COM dan SEG IC kontroler COB agar kristal cair tidak mengalami polarisasi permanen.',
    troubleshooting:
      'Angka terpotong atau pudar biasanya disebabkan oleh pin solder LCD di sisi bawah (atau karet konduktor zebra strip) yang kurang menekan PCB.',
  },
  {
    id: 'battery-tabs-top',
    code: 'T9',
    side: 'top',
    x: 91,
    y: 41.5,
    name: 'Pad Kontak Baterai (Sisi Atas)',
    englishLabel: 'Battery connection tabs',
    group: 'power',
    summary: 'Dua pad tembaga berlapis emas (ENIG) di ujung PCB untuk kontak pegas baterai kancing.',
    electricalSpec: 'Input 2× LR44 (2 × 1,5 V = 3,0 V DC) atau 1× CR2032',
    howItWorks:
      'Menyalurkan tegangan DC utama dari kompartemen baterai ke jalur daya PCB melalui kontak pegas logam casing.',
    troubleshooting:
      'Oksidasi atau kebocoran elektrolit baterai pada pad emas menyebabkan layar berkedip atau mati saat tombol ditekan. Bersihkan dengan isopropil alkohol.',
  },

  // BOTTOM SIDE (images_a84f5ad8.jpeg)
  {
    id: 'silicone-seal',
    code: 'B1',
    side: 'bottom',
    x: 28,
    y: 43,
    name: 'Penyekat Silikon Kedap Air & Penahan PCB',
    englishLabel: 'Silicone-type material for securing PCB to enclosure',
    group: 'power',
    summary: 'Sealant silikon putih di leher probe dan tepi PCB sebagai pelindung air dan peredam getaran.',
    electricalSpec: 'Isolator listrik tinggi (> 10¹⁴ Ω·cm) · Anti-lembap',
    howItWorks:
      'Mencegah uap air atau cairan sampel merembes ke papan PCB. Pada rangkaian pH, kelembapan sekecil apa pun dapat menciptakan jalur bocor arus (leakage path) yang mengacaukan pembacaan sensor impedansi tinggi.',
    troubleshooting:
      'Jangan mengelupas sealant silikon di pangkal probe kecuali saat perbaikan besar; kebocoran di area ini merusak Op-Amp dan mengoksidasi jalur PCB.',
  },
  {
    id: 'internal-connection',
    code: 'B2',
    side: 'bottom',
    x: 41.5,
    y: 55.5,
    name: 'Titik Solder Elektroda Internal & Jalur Impedansi Tinggi',
    englishLabel: 'Internal electrode connection',
    group: 'afe',
    summary: 'Sambungan langsung kawat elektroda kaca ke input Op-Amp dengan jalur tembaga pendek.',
    electricalSpec: 'Arus sinyal orde picoampere (pA) · Dilindungi celah isolasi/guard trace',
    howItWorks:
      'Membawa sinyal mV dari inti kaca Ag/AgCl sependek mungkin langsung ke pin masukan (+) IC Op-Amp guna meminimalkan derau elektromagnetik (hum 50/60 Hz) dan kebocoran arus permukaan FR4.',
    troubleshooting:
      'Sisa fluks solder yang kotor di sekitar titik ini bersifat higroskopis dan menghantarkan arus bocor yang membuat nilai pH terus melayang (drifting).',
  },
  {
    id: 'opamp-ic',
    code: 'B3',
    side: 'bottom',
    x: 48,
    y: 55.5,
    name: 'IC Op-Amp CMOS/JFET Impedansi Ultra-Tinggi',
    englishLabel: 'Unknown IC (SOIC-8 High-Z Buffer)',
    group: 'afe',
    summary: 'IC SOIC-8 (kelas LMC6482 / TLC272 / MCP6002) sebagai penyangga tegangan input picoampere.',
    electricalSpec: 'Rin > 10¹² Ω (1 TΩ) · Input Bias Current < 1–5 pA · Rail-to-rail',
    howItWorks:
      'Karena elektroda kaca memiliki resistansi dalam ~100 MΩ, ADC mikrokontroler tidak mampu membacanya langsung (tegangan akan drop habis). Op-Amp ini bekerja sebagai Voltage Follower (Gain = 1) + Level Shifter (+1,5 V) sehingga output memiliki impedansi rendah (< 100 Ω) yang aman dibaca ADC.',
    troubleshooting:
      'Ini komponen paling kritis di sisi analog. Jika angka pH mentok di 0,00 atau 14,00 dan tidak berubah saat probe disentuh/dikalibrasi, IC SOIC-8 ini sering menjadi penyebabnya akibat lonjakan ESD.',
  },
  {
    id: 'lcd-pins-bottom',
    code: 'B4',
    side: 'bottom',
    x: 77,
    y: 60.5,
    name: 'Deretan Pin Solder Antarmuka LCD',
    englishLabel: 'LCD driver pins',
    group: 'digital',
    summary: 'Baris pin tembaga (through-hole/SMD) yang menghubungkan jalur segmen dari COB ke panel kaca LCD.',
    electricalSpec: '8–12 jalur sinyal COM & SEG termultipleks',
    howItWorks:
      'Meneruskan sinyal AC frekuensi rendah (~32–64 Hz) untuk menyalakan kombinasi 7-segmen angka pH dan ikon indikator pada layar.',
    troubleshooting:
      'Solderan retak (cold solder joint) akibat alat terjatuh mengakibatkan beberapa segmen angka menghilang.',
  },
  {
    id: 'battery-tabs-bottom',
    code: 'B5',
    side: 'bottom',
    x: 92,
    y: 43,
    name: 'Pad Kontak Baterai (Sisi Bawah)',
    englishLabel: 'Battery connection tabs',
    group: 'power',
    summary: 'Pad kontak kutub baterai pada permukaan bawah PCB untuk koneksi pegas pemegang sel kancing.',
    electricalSpec: 'Jalur GND & VCC 3,0 V DC',
    howItWorks:
      'Melengkapi kontak daya baterai kancing yang dijepit dari dua sisi tepi papan sirkuit agar tetap tipis di dalam bodi pen.',
    troubleshooting:
      'Pastikan pegas baterai tidak melemah sehingga kontak terhadap kedua sisi pad emas tetap rapat.',
  },
];

export const BOM_COMPONENTS: BomComponent[] = [
  {
    designator: 'E1',
    name: 'Elektroda Kaca Sensitif H⁺ + Kawat Ag/AgCl',
    valueOrPart: 'Membran Kaca pH 0–14 (Buffer Internal pH 7)',
    packageType: 'Probe Kaca Silinder',
    category: 'sensor',
    qty: 1,
    role: 'Menghasilkan potensial Nernst -59,16 mV/pH proporsional terhadap aktivitas ion H⁺.',
  },
  {
    designator: 'E2',
    name: 'Elektroda Referensi Eksternal',
    valueOrPart: 'Kawat Ag/AgCl / Junction Berpori',
    packageType: 'Kawat Probe + Seal',
    category: 'sensor',
    qty: 1,
    role: 'Memberikan tegangan acuan konstan terhadap larutan uji dan terhubung ke Vref (+1,5 V).',
  },
  {
    designator: 'U1',
    name: 'IC Op-Amp Impedansi Ultra-Tinggi (Dual CMOS)',
    valueOrPart: 'LMC6482 / TLC272 / MCP6002',
    packageType: 'SOIC-8 (Sisi Bawah)',
    category: 'afe',
    qty: 1,
    role: 'Voltage follower (Rin > 1 TΩ, Ibias < 1 pA) untuk menyangga sinyal probe & menggeser level DC.',
  },
  {
    designator: 'R1, R2',
    name: 'Pembagi Tegangan Virtual Ground (Vref)',
    valueOrPart: '100 kΩ ±0,1% (Precision Metal Film)',
    packageType: 'SMD 0603',
    category: 'afe',
    qty: 2,
    role: 'Membentuk titik acuan tengah +1,50 V DC dari suplai 3,0 V agar sinyal bipolar ±414 mV terbaca ADC.',
  },
  {
    designator: 'R3, R4',
    name: 'Resistor Penguatan & Filter RC Output',
    valueOrPart: '10 kΩ & 100 kΩ ±1%',
    packageType: 'SMD 0603',
    category: 'afe',
    qty: 2,
    role: 'Menyesuaikan rentang tegangan output analog ke masukan ADC dan meredam derau frekuensi tinggi.',
  },
  {
    designator: 'C1, C2',
    name: 'Kapasitor Filter Low-Pass & Guard Bypass',
    valueOrPart: '100 nF / 16 V (X7R/NP0 Low-Leakage)',
    packageType: 'SMD 0603',
    category: 'afe',
    qty: 2,
    role: 'Menstabilkan tegangan referensi Vref dan menyaring interferensi AC 50/60 Hz dari lingkungan.',
  },
  {
    designator: 'R_NTC',
    name: 'Sensor Suhu Kompensasi Otomatis (ATC)',
    valueOrPart: 'Termistor NTC 10 kΩ (B=3950) / Dioda Sense',
    packageType: 'SMD 0603 / Probe Bead',
    category: 'sensor',
    qty: 1,
    role: 'Mengukur suhu sampel untuk mengoreksi kemiringan (slope) persamaan Nernst secara real-time.',
  },
  {
    designator: 'U2',
    name: 'IC Kontroler Utama, ADC & LCD Driver',
    valueOrPart: 'ASIC / 8-bit MCU + ADC 12-bit + MUX LCD',
    packageType: 'COB (Chip-on-Board Epoxy)',
    category: 'digital',
    qty: 1,
    role: 'Mengonversi sinyal analog ke digital, menjalankan algoritma kalibrasi 2-3 titik, & mengontrol LCD.',
  },
  {
    designator: 'D1',
    name: 'Dioda Schottky Proteksi & Bias',
    valueOrPart: 'BAT54 / 1N5819W (Vf ≈ 0,25 V)',
    packageType: 'SOT-23 / SOD-123',
    category: 'power',
    qty: 1,
    role: 'Melindungi rangkaian dari pemasangan baterai terbalik dengan rugi tegangan sangat minimal.',
  },
  {
    designator: 'C3, C4',
    name: 'Kapasitor Decoupling Catu Daya',
    valueOrPart: '10 µF (Tantalum/MLCC) & 100 nF',
    packageType: 'SMD 0805 / 0603',
    category: 'power',
    qty: 2,
    role: 'Menjaga kestabilan rel tegangan 3,0 V saat tombol ditekan atau backlight LCD menyala.',
  },
  {
    designator: 'SW1, SW2',
    name: 'Tombol Taktil ON/OFF & Kalibrasi (CAL)',
    valueOrPart: 'Micro Tactile Switch SPST Momentary',
    packageType: 'SMD 4-Pin (3×4 mm)',
    category: 'digital',
    qty: 2,
    role: 'Antarmuka pengguna untuk menghidupkan alat serta memicu kalibrasi otomatis buffer 4.01 / 6.86 / 9.18.',
  },
  {
    designator: 'LCD1',
    name: 'Modul Layar LCD Segmen Reflektif',
    valueOrPart: '4-Digit 7-Segment Custom Glass + Ikon pH/CAL',
    packageType: 'Through-Hole Pin + Metal Frame',
    category: 'digital',
    qty: 1,
    role: 'Menampilkan nilai pH terukur dengan presisi 0,01 pH serta status kalibrasi dengan daya mikroampere.',
  },
  {
    designator: 'LED1, R5',
    name: 'Lampu Latar Backlight LCD & Resistor Seri',
    valueOrPart: 'LED Putih/Hijau SMD + Resistor 220 Ω',
    packageType: 'SMD + Diffuser Kertas + Kabel',
    category: 'digital',
    qty: 1,
    role: 'Memberikan iluminasi latar pada panel LCD dengan arus terbatas agar baterai tetap awet.',
  },
  {
    designator: 'BT1',
    name: 'Sumber Daya Baterai Kancing & Pad Kontak',
    valueOrPart: '2× LR44 (AG13) 1,5 V Seri → 3,0 V DC',
    packageType: 'Dual Gold-Plated Edge Pads',
    category: 'power',
    qty: 2,
    role: 'Menyuplai energi portabel bertegangan nominal 3,0 V untuk keseluruhan rangkaian analog dan digital.',
  },
];

export const SCHEMATIC_BLOCKS: SchematicBlock[] = [
  {
    id: 'sensor',
    title: '01. Blok Sensor Elektrokimia (Probe Kaca & Referensi)',
    shortTitle: 'Sensor Elektroda',
    signalRange: '-414 mV s.d. +414 mV (@ 25 °C)',
    description:
      'Membran kaca sensitif H⁺ menghasilkan tegangan elektrokimia sangat lemah dengan resistansi dalam 10 MΩ–1000 MΩ. Elektroda referensi menutup rangkaian melalui larutan uji dan terhubung ke titik acuan virtual ground (+1,50 V).',
    keyFormula: 'E = E₀ − (59,16 mV/pH) × (pH − 7,00)',
    components: ['E1 (Glass Bulb Ag/AgCl)', 'E2 (Reference Ag/AgCl)', 'R_NTC (ATC)'],
  },
  {
    id: 'afe',
    title: '02. Blok Analog Front-End (Op-Amp Impedansi Ultra-Tinggi)',
    shortTitle: 'Analog Front-End',
    signalRange: '0,65 V s.d. 2,35 V (Impedansi Output < 100 Ω)',
    description:
      'Op-Amp CMOS/JFET (SOIC-8 di sisi bawah PCB) dikonfigurasikan sebagai Voltage Follower dengan impedansi masukan > 1 Teraohm. Tujuannya agar tidak membebani probe kaca. Sinyal digeser naik +1,50 V (Virtual Ground) supaya tegangan negatif pada pH basa tetap positif dan dapat dibaca oleh ADC 3,0 V.',
    keyFormula: 'V_ADC = V_ref + Gain × (-0,05916 × (pH - 7))',
    components: ['U1 (SOIC-8 Op-Amp)', 'R1/R2 (100 kΩ Divider)', 'C1/C2 (100 nF Filter)'],
  },
  {
    id: 'power',
    title: '03. Blok Catu Daya, Proteksi & Isolasi Kelembapan',
    shortTitle: 'Daya & Proteksi',
    signalRange: '3,0 V DC Nominal (2× LR44) · V_bias = 1,50 V',
    description:
      'Dua baterai kancing LR44 dihubungkan seri ke pad kontak emas PCB. Dioda Schottky (BAT54) melindungi rangkaian jika baterai terpasang terbalik. Sealant silikon putih menyekat area basah probe agar kelembapan tidak merusak jalur impedansi tinggi.',
    keyFormula: 'V_cc = 3,0 V − V_f(Schottky ≈ 0,25 V)',
    components: ['BT1 (2× LR44)', 'D1 (Schottky BAT54)', 'C3/C4 (Decoupling)', 'Silicone Seal'],
  },
  {
    id: 'digital',
    title: '04. Blok Kontroler Utama (COB), Kalibrasi & Display LCD',
    shortTitle: 'Kontroler & LCD',
    signalRange: 'Digital 12-bit (0 – 4095) → Segmen LCD AC Drive',
    description:
      'Die IC di dalam epoksi hitam (COB) menampung ADC beresolusi tinggi, mikrokontroler, serta driver LCD langsung. Saat tombol CAL ditekan, MCU mencocokkan nilai ADC terhadap buffer standar (6,86 / 4,01 / 9,18) untuk menghitung garis kalibrasi, lalu menampilkan hasil ke LCD 4 digit.',
    keyFormula: 'pH = 7,00 − (V_ADC − V_cal7) / Slope(T)',
    components: ['U2 (COB ASIC/MCU)', 'SW1/SW2 (ON/OFF & CAL)', 'LCD1 (4-Digit)', 'LED1 (Backlight)'],
  },
];

export const WORKING_STAGES: WorkingStage[] = [
  {
    step: 1,
    title: 'Pertukaran Ion di Membran Kaca',
    domain: 'Elektrokimia',
    inputSignal: 'Konsentrasi Ion H⁺ (10⁰ s.d. 10⁻¹⁴ mol/L)',
    outputSignal: 'Potensial Permukaan Kaca',
    explanation:
      'Saat ujung bohlam kaca dicelupkan, lapisan gel silika tipis (tebal ~100 nm) mengalami pertukaran ion Na⁺ dengan ion H⁺ dari larutan. Semakin asam larutan (banyak H⁺), semakin positif potensial di sisi luar membran kaca.',
  },
  {
    step: 2,
    title: 'Terbentuknya Tegangan Sel Nernst',
    domain: 'Sensor Probe',
    inputSignal: 'Beda Konsentrasi H⁺ Luar vs Dalam (pH 7)',
    outputSignal: '-414 mV s.d. +414 mV (Rin ≈ 100 MΩ)',
    explanation:
      'Elektroda internal Ag/AgCl dan elektroda referensi menghasilkan beda potensial sekitar +59,16 mV per penurunan 1 pH (atau -59,16 mV per kenaikan 1 pH) pada suhu 25 °C. Pada pH 7,00, beda potensial idealnya tepat 0,00 mV.',
  },
  {
    step: 3,
    title: 'Penyangga Impedansi & Pergeseran Level DC',
    domain: 'Analog Front-End (Op-Amp SOIC-8)',
    inputSignal: '±414 mV (Impedansi Raksasa, Arus Picoampere)',
    outputSignal: '1,086 V – 1,914 V (Impedansi Rendah < 100 Ω)',
    explanation:
      'Karena arus sinyal hampir nol, Op-Amp CMOS di sisi bawah PCB bekerja sebagai buffer (pengikut tegangan) dengan arus bias < 1 pA. Elektroda referensi diangkat ke +1,50 V agar sinyal negatif pada kondisi basa tidak terpotong oleh suplai baterai tunggal 3 V.',
  },
  {
    step: 4,
    title: 'Konversi ADC & Kompensasi Suhu (ATC)',
    domain: 'COB Controller / Mikrokontroler',
    inputSignal: 'Tegangan Analog + Sensor Suhu NTC',
    outputSignal: 'Nilai Digital Terkalibrasi (Resolusi 0,01 pH)',
    explanation:
      'ADC di dalam blob epoksi hitam mengubah tegangan analog menjadi bilangan digital 12-bit. Mikrokontroler mengoreksi perubahan kemiringan (slope) Nernst akibat suhu menggunakan faktor (T + 273,15) / 298,15 serta menerapkan koreksi offset & slope dari memori kalibrasi.',
  },
  {
    step: 5,
    title: 'Tampilan Segmen LCD & Backlight',
    domain: 'Antarmuka Pengguna',
    inputSignal: 'Data BCD 4-Digit dari MCU',
    outputSignal: 'Sinyal AC MUX ke Segmen LCD',
    explanation:
      'Driver LCD di dalam COB mengirimkan pulsa AC frekuensi rendah ke 8–12 pin LCD di tepi PCB sehingga angka pH tampil stabil (misal 6,86 atau 4,01) dengan konsumsi daya total di bawah beberapa ratus mikroampere.',
  },
];

export const SOLUTION_PRESETS: SolutionPreset[] = [
  { id: 'stomach', name: 'Asam Lambung (HCl)', ph: 1.8, tempC: 37, category: 'Asam Kuat' },
  { id: 'vinegar', name: 'Cuka Dapur', ph: 2.9, tempC: 25, category: 'Asam Lemah' },
  { id: 'buf4', name: 'Buffer Kalibrasi 4.01', ph: 4.01, tempC: 25, category: 'Buffer Kalibrasi' },
  { id: 'coffee', name: 'Kopi Seduh', ph: 5.1, tempC: 52, category: 'Asam Lemah' },
  { id: 'buf686', name: 'Buffer Kalibrasi 6.86', ph: 6.86, tempC: 25, category: 'Buffer Kalibrasi' },
  { id: 'water', name: 'Air Murni', ph: 7.0, tempC: 25, category: 'Netral' },
  { id: 'buf918', name: 'Buffer Kalibrasi 9.18', ph: 9.18, tempC: 25, category: 'Buffer Kalibrasi' },
  { id: 'soap', name: 'Larutan Sabun', ph: 10.4, tempC: 25, category: 'Basa Lemah' },
  { id: 'bleach', name: 'Pemutih (NaOCl)', ph: 12.4, tempC: 25, category: 'Basa Kuat' },
];
