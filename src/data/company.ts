export const COMPANY = {
  name: 'PT. ASTA SINERGY INDONESIA',
  brand: 'ASTA EXPRESS',
  tagline: 'Fast • Safe • Reliable',
  kbli: 'KBLI 53201 — Aktivitas Kurir',
  city: 'Kota Bekasi, Jawa Barat',
  address: 'Jl. Ahmad Yani No. 88, Bekasi Selatan, Kota Bekasi, Jawa Barat 17141',
  phone: '+62 812-3456-7890',
  whatsapp: '6281234567890',
  email: 'info@astaexpress.co.id',
  hours: 'Senin – Sabtu, 08.00 – 18.00 WIB',
};

export const HERO_IMG = 'https://d64gsuwffb70l.cloudfront.net/6a213348ecbf486d1381d4bc_1780560839478_849e417f.png';

export const TRUCK_IMGS = [
  'https://d64gsuwffb70l.cloudfront.net/6a213348ecbf486d1381d4bc_1780560863628_53500427.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a213348ecbf486d1381d4bc_1780560857577_c2bb4489.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a213348ecbf486d1381d4bc_1780560857906_7c443ebc.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6a213348ecbf486d1381d4bc_1780560856737_fca44294.jpg',
];
export const AIR_IMG = 'https://d64gsuwffb70l.cloudfront.net/6a213348ecbf486d1381d4bc_1780560903049_1515d74b.png';
export const SEA_IMG = 'https://d64gsuwffb70l.cloudfront.net/6a213348ecbf486d1381d4bc_1780560933732_33c19ce4.png';
export const RAIL_IMG = 'https://d64gsuwffb70l.cloudfront.net/6a213348ecbf486d1381d4bc_1780560978295_923572da.png';
export const WAREHOUSE_IMG = 'https://d64gsuwffb70l.cloudfront.net/6a213348ecbf486d1381d4bc_1780560994670_10b27eda.jpg';

export const SERVICES = [
  {
    id: 'darat', title: 'Pengiriman Darat', en: 'Land Freight', img: TRUCK_IMGS[0],
    desc: 'Distribusi nasional via jalur darat dengan armada lengkap dari Van hingga Tronton.',
    modes: ['Van', 'Pickup', 'CDE', 'CDD', 'Fuso', 'Tronton'],
    benefit: 'Jangkauan luas, fleksibel, dan ekonomis untuk pengiriman regional & antar kota.',
    cargo: 'General cargo, sparepart, alat kesehatan, material proyek.',
  },
  {
    id: 'udara', title: 'Pengiriman Udara', en: 'Air Freight', img: AIR_IMG,
    desc: 'Solusi pengiriman tercepat untuk barang urgent dan kritikal antar pulau.',
    modes: ['Barang urgent', 'Alat kesehatan', 'Sparepart kritikal'],
    benefit: 'Waktu transit tersingkat, ideal untuk kebutuhan mendesak.',
    cargo: 'Alat kesehatan, dokumen penting, sparepart kritikal.',
  },
  {
    id: 'laut', title: 'Pengiriman Laut', en: 'Sea Freight', img: SEA_IMG,
    desc: 'Pengiriman antar pulau dengan kapasitas besar dan biaya efisien.',
    modes: ['LCL', 'FCL', 'Antar pulau'],
    benefit: 'Paling ekonomis untuk volume besar dan jarak jauh.',
    cargo: 'General cargo, mesin industri, material konstruksi.',
  },
  {
    id: 'kereta', title: 'Pengiriman Kereta Api', en: 'Rail Freight', img: RAIL_IMG,
    desc: 'Distribusi ekonomis dengan kapasitas besar dan jadwal yang terprediksi.',
    modes: ['Distribusi ekonomis', 'Kapasitas besar'],
    benefit: 'Hemat biaya, ramah lingkungan, dan minim hambatan lalu lintas.',
    cargo: 'General cargo, barang industri dalam volume besar.',
  },
  {
    id: 'express', title: 'Express Delivery', en: 'Express', img: TRUCK_IMGS[1],
    desc: 'Layanan prioritas dengan penanganan khusus dan pengiriman tercepat.',
    modes: ['Prioritas', 'Same-day', 'Door to door'],
    benefit: 'Penanganan prioritas dengan pelacakan dan jaminan waktu.',
    cargo: 'Dokumen, paket urgent, alat kesehatan.',
  },
  {
    id: 'project', title: 'Project Logistics', en: 'Project Logistics', img: WAREHOUSE_IMG,
    desc: 'Manajemen logistik terintegrasi untuk barang proyek dan mesin industri.',
    modes: ['Barang proyek', 'Mesin industri', 'Material konstruksi'],
    benefit: 'Perencanaan end-to-end untuk muatan berat dan dimensi besar.',
    cargo: 'Mesin berat, alat berat, material konstruksi.',
  },
];

export const CARGO = [
  { title: 'Alat Kesehatan', desc: 'Penanganan steril & prioritas untuk rumah sakit dan distributor alkes.' },
  { title: 'Sparepart Industri', desc: 'Pengiriman komponen kritikal untuk manufaktur dan pabrik.' },
  { title: 'Tools & Equipment', desc: 'Peralatan kerja dan perkakas dengan packing aman.' },
  { title: 'Barang Proyek', desc: 'Material dan perlengkapan untuk proyek konstruksi.' },
  { title: 'Elektronik', desc: 'Penanganan anti-getar untuk perangkat elektronik sensitif.' },
  { title: 'General Cargo', desc: 'Pengiriman umum untuk berbagai kebutuhan bisnis.' },
];

export const FLEET = [
  { name: 'Pesawat', cap: 'Cargo udara antar pulau', img: AIR_IMG },
  { name: 'Kapal', cap: 'LCL & FCL antar pulau', img: SEA_IMG },
  { name: 'Kereta', cap: 'Distribusi kapasitas besar', img: RAIL_IMG },
  { name: 'Van', cap: 's/d 1 ton', img: TRUCK_IMGS[0] },
  { name: 'Truck CDD / Fuso', cap: '4 – 8 ton', img: TRUCK_IMGS[2] },
  { name: 'Tronton & Kontainer', cap: '10 – 30 ton', img: TRUCK_IMGS[3] },
];

export const LEGAL = [
  { label: 'Akta Pendirian', val: 'No. 12 / 2021' },
  { label: 'Perubahan Akta', val: 'Perubahan Kedudukan 2023' },
  { label: 'KBLI', val: '53201 — Aktivitas Kurir' },
  { label: 'NIB', val: 'OSS Terdaftar' },
  { label: 'NPWP Perusahaan', val: 'Terdaftar Aktif' },
];

export const VALUES = [
  { t: 'Integritas', d: 'Transparan dan dapat dipercaya dalam setiap pengiriman.' },
  { t: 'Kecepatan', d: 'Pengiriman tepat waktu dengan rute teroptimasi.' },
  { t: 'Keamanan', d: 'Barang Anda dikelola dengan standar keamanan tinggi.' },
  { t: 'Layanan', d: 'Dukungan pelanggan responsif sepanjang proses.' },
];

export const NAV = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang Kami' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'jenis-barang', label: 'Jenis Barang' },
  { id: 'armada', label: 'Armada' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'kontak', label: 'Hubungi Kami' },
];
