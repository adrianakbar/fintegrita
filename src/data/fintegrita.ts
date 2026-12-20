export interface HeroSlide {
  id: string
  client: string
  title: string
  subtitle: string
  image: string
  mobileImage?: string
  mobileFit?: 'cover' | 'contain'
  desktopWidth: number
  desktopHeight: number
  badge: string
}

export interface ClientShowcaseTab {
  id: string
  client: 'Koperasi Ar-Roudhoh' | 'Strawberry'
  label: string
  roleLabel: string
  title: string
  description: string
  desktopImage: string
  desktopWidth: number
  desktopHeight: number
  mobileImage?: string
  mobileFit?: 'cover' | 'contain'
  highlights: string[]
}

export interface FeatureCardItem {
  title: string
  description: string
  accent: 'magenta' | 'plum' | 'emerald' | 'amber' | 'violet' | 'teal'
  iconName:
    | 'landmark'
    | 'scan-line'
    | 'globe'
    | 'receipt'
    | 'file-spreadsheet'
    | 'graduation-cap'
}

export interface TeamMember {
  name: string
  role: string
  image: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const WHATSAPP_NUMBER = '6282372087771'
export const WHATSAPP_DISPLAY = '+62 823-7208-7771'
export const CONTACT_EMAIL = 'fintegrita@gmail.com'
export const ACADEMY_URL = 'https://academy.fintegrita.com'
export const FINCODE_URL = 'https://coder.fintegrita.com'

export interface FincodeHighlightItem {
  id: string
  badge: string
  title: string
  description: string
  image: string
}

export const FINCODE_HIGHLIGHTS: FincodeHighlightItem[] = [
  {
    id: 'fincode-kid-3d',
    badge: 'Mode Anak · 3D Interaktif',
    title: 'Petualangan Coding 3D & Rintangan',
    description:
      'Anak memilih karakter Hewan atau Orang, menyusun instruksi visual, dan mengarahkan karakter melewati rintangan di peta 3D.',
    image: '/images/fincode/fincode-kid-3d.webp',
  },
  {
    id: 'fincode-login',
    badge: 'Akses 3 Peran · D1 Cloud',
    title: 'Portal Masuk & Daftar FINCODE LMS',
    description:
      'Gerbang login dan pendaftaran untuk Anak, Orang Tua, dan Guru dengan pemantauan progres serta rapor belajar real-time.',
    image: '/images/fincode/fincode-login.webp',
  },
]

export interface AcademyTrackItem {
  badge: string
  title: string
  description: string
  iconName: 'code-2' | 'laptop' | 'graduation-cap'
}

export const ACADEMY_TRACKS: AcademyTrackItem[] = [
  {
    badge: 'Usia 7–17 Tahun',
    title: 'Kids & Teens Coding',
    description:
      'Logika pemrograman, pembuatan game interaktif, dan pengenalan web dasar dengan pendampingan terarah.',
    iconName: 'code-2',
  },
  {
    badge: 'Mahasiswa & Umum',
    title: 'Web & App Bootcamp',
    description:
      'Belajar membangun website dan aplikasi modern berbasis studi kasus nyata bersama tim praktisi IT FINTEGRITA.',
    iconName: 'laptop',
  },
  {
    badge: 'Kemitraan Sekolah',
    title: 'Program Ekstrakurikuler',
    description:
      'Kelas koding dan literasi digital terstruktur untuk sekolah mitra maupun program liburan sekolah.',
    iconName: 'graduation-cap',
  },
]

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'arroudhoh-dashboard',
    client: 'Koperasi Sekolah Ar-Roudhoh',
    title: 'Dashboard Grafik Simpanan, Pinjaman & Penjualan',
    subtitle: 'Visualisasi grafik 6 bulan terakhir untuk simpanan, status pinjaman, penjualan, dan aktivitas real-time.',
    image: '/images/clients/arroudhoh-dashboard.webp',
    desktopWidth: 1024,
    desktopHeight: 640,
    mobileImage: '/images/clients/arroudhoh-mobile-dashboard.webp',
    badge: 'Klien 01 · Dashboard Grafik',
  },
  {
    id: 'strawberry-portal',
    client: 'Strawberry Preschool & Daycare',
    title: 'Portal Wali Murid & Tagihan SPP Strawberry',
    subtitle: 'Laporan aktivitas harian anak, catatan guru, bukti transfer SPP, dan galeri foto.',
    image: '/images/clients/strawberry-parent-portal.webp',
    desktopWidth: 1024,
    desktopHeight: 640,
    mobileImage: '/images/clients/strawberry-parent-mobile.webp',
    mobileFit: 'contain',
    badge: 'Klien 02 · Portal Wali Murid',
  },
  {
    id: 'arroudhoh-orders',
    client: 'Koperasi Sekolah Ar-Roudhoh',
    title: 'Manajemen Pesanan & E-Katalog Koperasi',
    subtitle: 'Daftar pesanan anggota, status pembayaran lunas/menunggu, dan stok unit usaha.',
    image: '/images/clients/arroudhoh-admin-orders.webp',
    desktopWidth: 1280,
    desktopHeight: 900,
    mobileImage: '/images/clients/arroudhoh-mobile-orders.webp',
    badge: 'Klien 01 · Transaksi',
  },
  {
    id: 'strawberry-web',
    client: 'Strawberry Preschool & Daycare',
    title: 'Website Profil & Pendaftaran Strawberry',
    subtitle: 'Informasi program kelas, jadwal school tour, dan pendaftaran langsung ke WhatsApp.',
    image: '/images/clients/strawberry-preschool.webp',
    desktopWidth: 1024,
    desktopHeight: 640,
    badge: 'Klien 02 · Web Sekolah',
  },
]

export const CLIENT_SHOWCASE_TABS: ClientShowcaseTab[] = [
  {
    id: 'arroudhoh-dashboard',
    client: 'Koperasi Ar-Roudhoh',
    label: 'Web Koperasi · Dashboard Grafik',
    roleLabel: 'Ringkasan Eksekutif & Pengurus',
    title: 'Dashboard Grafik Simpanan, Pinjaman & Penjualan Real-Time',
    description:
      'Pengurus memantau grafik tren simpanan 6 bulan terakhir, statistik pinjaman berdasarkan status (Pending, Aktif, Lunas), tren penjualan unit toko, serta log aktivitas terbaru.',
    desktopImage: '/images/clients/arroudhoh-dashboard.webp',
    desktopWidth: 1024,
    desktopHeight: 640,
    mobileImage: '/images/clients/arroudhoh-mobile-dashboard.webp',
    highlights: [
      'Grafik tren simpanan & penjualan 6 bulan terakhir secara otomatis',
      'Bar chart status pinjaman (Pending, Aktif, Lunas, Ditolak, Terlambat)',
      'Terhubung ke Laporan Arus Kas, Barang & Simpan Pinjam',
    ],
  },
  {
    id: 'arroudhoh-admin',
    client: 'Koperasi Ar-Roudhoh',
    label: 'Web Koperasi · Daftar Pesanan',
    roleLabel: 'Pengurus & Admin Koperasi',
    title: 'Manajemen Pesanan, Simpanan & Pengeluaran Koperasi',
    description:
      'Pengurus koperasi Ar-Roudhoh memantau daftar pesanan barang anggota, memverifikasi pembayaran, serta mengelola simpanan, pinjaman, dan pengeluaran dalam satu panel.',
    desktopImage: '/images/clients/arroudhoh-admin-orders.webp',
    desktopWidth: 1280,
    desktopHeight: 900,
    mobileImage: '/images/clients/arroudhoh-mobile-orders.webp',
    highlights: [
      'Daftar pesanan barang real-time dengan filter status pembayaran',
      'Pengaturan simpanan, pinjaman, dan pengeluaran unit usaha',
      'Backup database mandiri dan log aktivitas pengurus',
    ],
  },
  {
    id: 'arroudhoh-products',
    client: 'Koperasi Ar-Roudhoh',
    label: 'Web Koperasi · Produk & Laporan',
    roleLabel: 'Inventaris & Arus Kas',
    title: 'Daftar Produk Toko, Stok & Laporan Simpan Pinjam',
    description:
      'Menu lengkap untuk admin koperasi: Laporan Arus Kas, Laporan Barang & Inventaris, Laporan Simpan Pinjam, hingga manajemen kategori produk dan riwayat stok.',
    desktopImage: '/images/clients/arroudhoh-admin-products.webp',
    desktopWidth: 1280,
    desktopHeight: 900,
    mobileImage: '/images/clients/arroudhoh-mobile-products.webp',
    highlights: [
      'Pencatatan harga beli, harga jual, dan stok tersedia per unit',
      'Laporan Arus Kas & Simpan Pinjam langsung dari data transaksi',
      'Mendukung katalog belanja mandiri bagi anggota koperasi',
    ],
  },
  {
    id: 'arroudhoh-simpanan',
    client: 'Koperasi Ar-Roudhoh',
    label: 'Web Koperasi · Simpanan & Pinjaman',
    roleLabel: 'Portal Anggota Koperasi',
    title: 'Riwayat Simpanan Pokok, Wajib, Sukarela & Pinjaman',
    description:
      'Setiap anggota koperasi dapat login mandiri dari desktop atau HP untuk melihat mutasi setoran simpanan serta mengajukan dan memantau pinjaman secara transparan.',
    desktopImage: '/images/clients/arroudhoh-anggota-simpanan.webp',
    desktopWidth: 1280,
    desktopHeight: 964,
    mobileImage: '/images/clients/arroudhoh-mobile-simpanan.webp',
    highlights: [
      'Nomor transaksi terstruktur per jenis simpanan (SP, SW, SS)',
      'Riwayat nominal dan status verifikasi langsung dari buku besar',
      'Terhubung dengan modul pengajuan pinjaman dan e-katalog',
    ],
  },
  {
    id: 'strawberry-portal',
    client: 'Strawberry',
    label: 'Strawberry · Portal Wali Murid',
    roleLabel: 'Wali Murid & Bendahara Sekolah',
    title: 'Laporan Harian Anak, Catatan Guru & Tagihan SPP',
    description:
      'Orang tua memantau kehadiran, suhu tubuh, makan siang, tidur siang, mood anak, dan galeri foto kelas, sekaligus menerima rincian tagihan SPP dan mengunggah bukti transfer.',
    desktopImage: '/images/clients/strawberry-parent-portal.webp',
    desktopWidth: 1024,
    desktopHeight: 640,
    mobileImage: '/images/clients/strawberry-parent-mobile.webp',
    mobileFit: 'contain',
    highlights: [
      'Kartu status tagihan SPP bulanan + unggah bukti transfer langsung',
      'Catatan guru harian dan timeline aktivitas dengan foto kegiatan',
      'Tampilan smartphone native tanpa perlu instalasi aplikasi tambahan',
    ],
  },
  {
    id: 'strawberry-web',
    client: 'Strawberry',
    label: 'Strawberry · Website Sekolah',
    roleLabel: 'Publik & Calon Wali Murid',
    title: 'Website Profil Lembaga & Booking School Tour',
    description:
      'Website resmi Strawberry Preschool & Daycare menampilkan program kelas, fasilitas sekolah, profil pengajar, FAQ, dan formulir school tour yang terhubung ke WhatsApp.',
    desktopImage: '/images/clients/strawberry-preschool.webp',
    desktopWidth: 1024,
    desktopHeight: 640,
    highlights: [
      'Dukungan dwibahasa (ID / EN) untuk profil sekolah modern',
      'Galeri kegiatan siswa dan rincian program usia dini',
      'Formulir konsultasi & school tour terhubung langsung ke WhatsApp',
    ],
  },
]

export const CORE_FEATURES: FeatureCardItem[] = [
  {
    title: 'Core Simpan Pinjam Koperasi',
    description:
      'Pengelolaan simpanan pokok, wajib, sukarela, pengajuan pinjaman berjenjang, skema bunga flat maupun efektif/anuitas, hingga perhitungan SHU.',
    accent: 'magenta',
    iconName: 'landmark',
  },
  {
    title: 'Kasir POS & QRIS Dinamis',
    description:
      'Operasional unit toko koperasi dan retail multi-outlet lengkap dengan scan barcode, cetak struk thermal, pembayaran QRIS real-time, dan rekonsiliasi shift.',
    accent: 'plum',
    iconName: 'scan-line',
  },
  {
    title: 'Website & Portal Lembaga',
    description:
      'Website profil resmi sekolah, koperasi, dan lembaga dengan SEO rapi, galeri kegiatan, serta alur pendaftaran atau school tour.',
    accent: 'violet',
    iconName: 'globe',
  },
  {
    title: 'Portal Wali Murid & Tagihan SPP',
    description:
      'Ringkasan aktivitas harian siswa, catatan guru, status tagihan SPP bulanan, rekening transfer resmi, dan unggah bukti bayar terverifikasi bendahara.',
    accent: 'emerald',
    iconName: 'receipt',
  },
  {
    title: 'Pelaporan Standar SAK ETAP',
    description:
      'Jurnal otomatis dari transaksi kasir dan simpan pinjam langsung membentuk Neraca, Laba Rugi, dan format laporan Rapat Anggota Tahunan (RAT).',
    accent: 'amber',
    iconName: 'file-spreadsheet',
  },
  {
    title: 'Bimtek & Pendampingan Akuntansi',
    description:
      'Pelatihan langsung pengurus, bendahara, dan kasir mulai dari SOP pencatatan kas, migrasi pembukuan Excel, hingga simulasi audit tutup buku.',
    accent: 'teal',
    iconName: 'graduation-cap',
  },
]

export const ECOSYSTEM_MODULES: string[] = [
  'Simpanan Pokok, Wajib & Sukarela',
  'Pengajuan & Approval Pinjaman',
  'Skema Bunga Flat & Anuitas',
  'Perhitungan SHU Otomatis',
  'E-Katalog & Belanja Anggota',
  'Kasir POS Multi-Outlet',
  'Pembayaran QRIS Dinamis',
  'Rekonsiliasi Kas per Shift',
  'Buku Besar & Jurnal Otomatis',
  'Neraca & Laba Rugi SAK ETAP',
  'Laporan Siap Audit RAT',
  'Immutable Audit Trail Log',
  'Website Profil Lembaga & Sekolah',
  'Portal Wali Murid Harian',
  'Tagihan SPP & Upload Bukti Bayar',
  'Formulir SPMB & School Tour',
  'Integrasi WhatsApp Terarah',
  'Impor Data Pembukuan Excel',
  'Hak Akses Multi-Role',
  'Backup Database Mandiri',
]

export const IMPLEMENTATION_STEPS = [
  {
    step: '01',
    title: 'Konsultasi & Pemetaan SOP',
    description:
      'Tim kami memetakan kebutuhan pembukuan, AD/ART koperasi, alur SPP sekolah, atau struktur website lembaga Anda.',
  },
  {
    step: '02',
    title: 'Setup Sistem & Domain Lembaga',
    description:
      'Konfigurasi sistem, database terisolasi, hak akses peran pengguna, domain resmi, serta sertifikat SSL aktif.',
  },
  {
    step: '03',
    title: 'Migrasi Data & Kustomisasi',
    description:
      'Validasi dan impor data anggota, saldo simpanan, pinjaman berjalan, atau data siswa dari file Excel lama Anda.',
  },
  {
    step: '04',
    title: 'Bimtek Staf & Go-Live',
    description:
      'Onboarding pengurus, bendahara, guru, dan kasir lengkap dengan panduan operasional hingga sistem siap dipakai harian.',
  },
]

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Novita Nurul Islami, S.Pd., M.Pd.',
    role: 'Direktur Utama, Executive Leadership',
    image: '/images/team/novita_v4.webp',
  },
  {
    name: 'Ravika Mutiara Savitrah, SE, M.S.Ak., CPIA., CRP.',
    role: 'Kepala Divisi Finance & Accounting',
    image: '/images/team/ravika_v4.webp',
  },
  {
    name: 'Maulida Dwi Agustiningsih, S.Kom., M.T.I., M.I.M.',
    role: 'Kepala Divisi Tech & Product',
    image: '/images/team/maulida_v4.webp',
  },
  {
    name: 'Adrian Akbar Ramadhani, S.Kom.',
    role: 'Core Architect, IT & App Development',
    image: '/images/team/adrian_v4.webp',
  },
  {
    name: 'Putri Catur Ayu Lestari, S.EI., M.A.',
    role: 'Kepala Divisi Business Dev & Islamic',
    image: '/images/team/putri_v4.webp',
  },
  {
    name: 'Maulana Alfan Fathoni, S.Pd.',
    role: 'Kepala Divisi Brand & Creative',
    image: '/images/team/maulana_v4.webp',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-sop',
    question: 'Apakah software bisa disesuaikan dengan SOP dan AD/ART lembaga?',
    answer:
      'Bisa. Alur persetujuan, skema bunga (flat, efektif, menurun), biaya administrasi, alur tagihan SPP sekolah, dan format laporan RAT disesuaikan dengan SOP serta AD/ART lembaga Anda.',
  },
  {
    id: 'faq-server',
    question: 'Apakah pengelolaan domain dan penyimpanan data dibantu oleh tim FINTEGRITA?',
    answer:
      'Ya. Tim kami membantu seluruh penyiapan domain resmi, sertifikat keamanan SSL, backup berkala, serta pemeliharaan sistem agar pengurus lembaga fokus menjalankan operasional.',
  },
  {
    id: 'faq-security',
    question: 'Bagaimana keamanan dan kerahasiaan data lembaga dijaga?',
    answer:
      'Database setiap lembaga tersimpan terisolasi dengan enkripsi transmisi TLS 1.3 / AES-256, kontrol hak akses per peran, serta immutable audit trail untuk setiap aktivitas.',
  },
  {
    id: 'faq-excel',
    question: 'Apakah bisa migrasi dari pembukuan Excel lama?',
    answer:
      'Bisa. Tim kami mendampingi proses validasi dan impor daftar anggota, saldo simpanan, baki debit pinjaman, maupun data siswa dari spreadsheet Excel.',
  },
  {
    id: 'faq-training',
    question: 'Apakah staf, pengurus, dan bendahara mendapat pelatihan langsung?',
    answer:
      'Ya. Setiap implementasi mencakup sesi onboarding dan bimbingan teknis untuk pengurus, bendahara, kasir, maupun operator sekolah beserta panduan ringkas.',
  },
  {
    id: 'faq-timeline',
    question: 'Berapa lama proses implementasi hingga sistem siap go-live?',
    answer:
      'Paket implementasi standar membutuhkan 3 sampai 7 hari kerja setelah data siap. Untuk sistem custom enterprise berkisar 2 sampai 4 minggu.',
  },
]

export const SERVICE_OPTIONS: string[] = [
  'Pembuatan Software Core Koperasi (Simpan Pinjam & Katalog)',
  'Pengembangan Website Profil Sekolah / Lembaga',
  'Portal Wali Murid & Tagihan SPP Terintegrasi',
  'Paket Bundling (Website Lembaga + Software Keuangan)',
  'Software Kasir POS & QRIS Dinamis',
  'Pelatihan & Bimtek Akuntansi (SAK ETAP / SAK EMKM)',
  'Pendampingan Tutup Buku & Laporan RAT',
  'Program Kemitraan Sekolah & Kelas Koding (Fintegrita Academy)',
  'Custom Software Development & Integrasi Sistem',
]
