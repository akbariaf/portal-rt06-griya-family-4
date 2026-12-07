import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from './lib/supabaseClient';
import { loginWithUsernamePin, restorePortalSession, getPortalProfile, logoutPortal, managePortalAccounts } from './services/portalAuth';
import {
  Home,
  Users,
  Wallet,
  CalendarCheck,
  Image as ImageIcon,
  FileText,
  UserCheck,
  ShieldCheck,
  LogIn,
  LogOut,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Search,
  Printer,
  Download,
  Eye,
  X,
  Menu,
  Lock,
  Megaphone,
  Package,
  Building2,
  MapPin,
  Phone,
  Settings,
  ArrowUp,
  ArrowDown,
  Info,
  ClipboardList
} from 'lucide-react';

// ============================================================================
// KONSTANTA & DATA AWAL PORTAL RT. 06 / RW. 016 GRIYA FAMILY 4
// ============================================================================
const BULAN_INDO = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember'
];

const PERIODE_OPTIONS = [
  'Januari 2026',
  'Februari 2026',
  'Maret 2026',
  'April 2026',
  'Mei 2026',
  'Juni 2026',
  'Juli 2026',
  'Agustus 2026',
  'September 2026',
  'Oktober 2026',
  'November 2026',
  'Desember 2026'
];

const POS_KATEGORI_LIST = [
  'Kas RT',
  'PJU (Penerangan Jalan Umum)',
  'Dana Kematian RT',
  'Iuran Sampah',
  'Keamanan',
  'Dana Kematian RW',
  'Kas RW'
];

const RINCIAN_IURAN_BULANAN = [
  { key: 'sampah', label: 'Iuran Sampah', nominal: 12000 },
  { key: 'keamanan', label: 'Keamanan', nominal: 23000 },
  { key: 'kas_rt', label: 'Kas RT', nominal: 7000 },
  { key: 'pju', label: 'PJU (Penerangan Jalan Umum)', nominal: 6000 },
  { key: 'kematian_rw', label: 'Dana Kematian RW', nominal: 1000 },
  { key: 'kas_rw', label: 'Kas RW', nominal: 1000 }
];

const INITIAL_BLOKS = ['C1', 'C2', 'C3'];

const INITIAL_PROFILE = {
  namaRT: 'RT. 06 / RW. 016',
  perumahan: 'Perumahan Griya Family 4',
  alamat: 'Desa Sarimukti, Kec. Cibitung, Kab. Bekasi, Provinsi Jawa Barat 17520',
  visiMisi:
    'Mewujudkan lingkungan RT. 06 Perumahan Griya Family 4 yang aman, bersih, rukun, gotong royong, dan transparan dalam pengelolaan kas serta pelayanan administrasi warga.',
  pengurus: [
    { id: 'p1', jabatan: 'Ketua RT. 06', nama: 'Bpk. H. Ahmad Fauzi', blok: 'C1 / 01', wa: '0812-8801-1101' },
    { id: 'p2', jabatan: 'Sekretaris RT. 06', nama: 'Bpk. Hendra Wijaya', blok: 'C1 / 03', wa: '0813-8802-1103' },
    { id: 'p3', jabatan: 'Bendahara RT. 06', nama: 'Ibu Siti Aminah, S.E.', blok: 'C2 / 02', wa: '0856-8803-2202' },
    { id: 'p4', jabatan: 'Koordinator Keamanan & Ronda', nama: 'Bpk. Wahyu Hidayat', blok: 'C2 / 03', wa: '0821-8804-2203' },
    { id: 'p5', jabatan: 'Koordinator Kebersihan & Lingkungan', nama: 'Bpk. Joko Susilo', blok: 'C3 / 04', wa: '0878-8805-3304' }
  ]
};

const INITIAL_WARGA = [
  { id: 'w1', noRumah: 'C1 / 01', blok: 'C1', namaKK: 'Bpk. H. Ahmad Fauzi', statusHuni: 'Tetap', iuranWajib: 50000 },
  { id: 'w2', noRumah: 'C1 / 02', blok: 'C1', namaKK: 'Bpk. Budi Santoso', statusHuni: 'Tetap', iuranWajib: 50000 },
  { id: 'w3', noRumah: 'C1 / 03', blok: 'C1', namaKK: 'Bpk. Hendra Wijaya', statusHuni: 'Tetap', iuranWajib: 50000 },
  { id: 'w4', noRumah: 'C1 / 04', blok: 'C1', namaKK: 'Ibu Rina Kusuma', statusHuni: 'Kontrak', iuranWajib: 50000 },
  { id: 'w5', noRumah: 'C2 / 01', blok: 'C2', namaKK: 'Bpk. Eko Purnomo', statusHuni: 'Tetap', iuranWajib: 50000 },
  { id: 'w6', noRumah: 'C2 / 02', blok: 'C2', namaKK: 'Ibu Siti Aminah, S.E.', statusHuni: 'Tetap', iuranWajib: 50000 },
  { id: 'w7', noRumah: 'C2 / 03', blok: 'C2', namaKK: 'Bpk. Wahyu Hidayat', statusHuni: 'Tetap', iuranWajib: 50000 },
  { id: 'w8', noRumah: 'C2 / 04', blok: 'C2', namaKK: 'Bpk. Dedi Kurniawan', statusHuni: 'Kontrak', iuranWajib: 50000 },
  { id: 'w9', noRumah: 'C3 / 01', blok: 'C3', namaKK: 'Bpk. Agus Salim', statusHuni: 'Tetap', iuranWajib: 50000 },
  { id: 'w10', noRumah: 'C3 / 02', blok: 'C3', namaKK: 'Bpk. Rudi Hartono', statusHuni: 'Tetap', iuranWajib: 50000 },
  { id: 'w11', noRumah: 'C3 / 03', blok: 'C3', namaKK: 'Ibu Ratna Sari', statusHuni: 'Tetap', iuranWajib: 50000 },
  { id: 'w12', noRumah: 'C3 / 04', blok: 'C3', namaKK: 'Bpk. Joko Susilo', statusHuni: 'Tetap', iuranWajib: 50000 }
];

const INITIAL_IURAN_PAYMENTS = [
  {
    id: 'IUR-2026-001',
    noRumah: 'C1 / 01',
    namaKK: 'Bpk. H. Ahmad Fauzi',
    tipeTransaksi: 'Iuran Bulanan',
    periode: 'Januari 2026',
    nominal: 50000,
    rincian: { sampah: 12000, keamanan: 23000, kas_rt: 7000, pju: 6000, kematian_rw: 1000, kas_rw: 1000 },
    tglBayar: '2026-01-03',
    metode: 'Transfer Bank',
    statusVerifikasi: 'Terverifikasi',
    diinputOleh: 'Bendahara',
    buktiNama: 'tf_jan_c101.jpg',
    buktiData: ''
  },
  {
    id: 'IUR-2026-002',
    noRumah: 'C1 / 01',
    namaKK: 'Bpk. H. Ahmad Fauzi',
    tipeTransaksi: 'Iuran Bulanan',
    periode: 'Februari 2026',
    nominal: 50000,
    rincian: { sampah: 12000, keamanan: 23000, kas_rt: 7000, pju: 6000, kematian_rw: 1000, kas_rw: 1000 },
    tglBayar: '2026-02-04',
    metode: 'Transfer Bank',
    statusVerifikasi: 'Terverifikasi',
    diinputOleh: 'Bendahara',
    buktiNama: 'tf_feb_c101.jpg',
    buktiData: ''
  },
  {
    id: 'IUR-2026-003',
    noRumah: 'C1 / 02',
    namaKK: 'Bpk. Budi Santoso',
    tipeTransaksi: 'Iuran Bulanan',
    periode: 'Januari 2026',
    nominal: 50000,
    rincian: { sampah: 12000, keamanan: 23000, kas_rt: 7000, pju: 6000, kematian_rw: 1000, kas_rw: 1000 },
    tglBayar: '2026-01-05',
    metode: 'QRIS / E-Wallet',
    statusVerifikasi: 'Terverifikasi',
    diinputOleh: 'Warga (C1 / 02)',
    buktiNama: 'qris_budi_jan26.jpg',
    buktiData: ''
  },
  {
    id: 'IUR-2026-004',
    noRumah: 'C2 / 03',
    namaKK: 'Bpk. Wahyu Hidayat',
    tipeTransaksi: 'Iuran Bulanan',
    periode: 'Januari 2026',
    nominal: 50000,
    rincian: { sampah: 12000, keamanan: 23000, kas_rt: 7000, pju: 6000, kematian_rw: 1000, kas_rw: 1000 },
    tglBayar: '2026-01-06',
    metode: 'Tunai / Cash',
    statusVerifikasi: 'Terverifikasi',
    diinputOleh: 'Bendahara',
    buktiNama: 'kwitansi_tunai_c203.jpg',
    buktiData: ''
  },
  {
    id: 'IUR-2026-005',
    noRumah: 'C3 / 04',
    namaKK: 'Bpk. Joko Susilo',
    tipeTransaksi: 'Iuran Bulanan',
    periode: 'Januari 2026',
    nominal: 50000,
    rincian: { sampah: 12000, keamanan: 23000, kas_rt: 7000, pju: 6000, kematian_rw: 1000, kas_rw: 1000 },
    tglBayar: '2026-01-07',
    metode: 'Transfer Bank',
    statusVerifikasi: 'Terverifikasi',
    diinputOleh: 'Bendahara',
    buktiNama: 'tf_bca_c304.jpg',
    buktiData: ''
  },
  {
    id: 'IUR-2026-006',
    noRumah: 'C2 / 01',
    namaKK: 'Bpk. Eko Purnomo',
    tipeTransaksi: 'Iuran Bulanan',
    periode: 'Januari 2026',
    nominal: 50000,
    rincian: { sampah: 12000, keamanan: 23000, kas_rt: 7000, pju: 6000, kematian_rw: 1000, kas_rw: 1000 },
    tglBayar: '2026-01-12',
    metode: 'Transfer Bank',
    statusVerifikasi: 'Menunggu Verifikasi',
    diinputOleh: 'Warga (C2 / 01)',
    buktiNama: 'bukti_tf_eko_jan.jpg',
    buktiData: ''
  }
];

const INITIAL_KAS_LAINNYA = [
  { id: 'kas1', tanggal: '2026-01-01', keterangan: 'Saldo Awal Kas RT. 06', tipe: 'debet', nominal: 2500000, kategori: 'Kas RT', jenisPengeluaran: '' },
  { id: 'kas2', tanggal: '2026-01-01', keterangan: 'Saldo Awal Dana Kematian RT. 06', tipe: 'debet', nominal: 500000, kategori: 'Dana Kematian RT', jenisPengeluaran: '' },
  { id: 'kas3', tanggal: '2026-01-15', keterangan: 'Pembelian Lampu Sorot LED PJU Gapura & Gang', tipe: 'credit', nominal: 180000, kategori: 'PJU (Penerangan Jalan Umum)', jenisPengeluaran: 'Pembelian Aset / Inventaris' },
  { id: 'kas4', tanggal: '2026-01-20', keterangan: 'Konsumsi Kerja Bakti Pembersihan Saluran Air', tipe: 'credit', nominal: 150000, kategori: 'Kas RT', jenisPengeluaran: 'Biaya Operasional / Rutin' }
];

const INITIAL_PROGRAMS = [
  {
    id: 'prg1',
    judul: 'Kerja Bakti & Normalisasi Saluran Air Blok C1 - C3',
    kategori: 'Kebersihan & Lingkungan',
    jadwal: 'Setiap Hari Minggu Pekan ke-2',
    status: 'Berjalan',
    deskripsi: 'Pembersihan drainase, pemangkasan ranting pohon peneduh, dan pengangkutan sampah warga bersama.'
  },
  {
    id: 'prg2',
    judul: 'Jadwal Ronda Malam & Patroli Lingkungan Per Gang',
    kategori: 'Keamanan',
    jadwal: 'Setiap Malam (22.00 - 04.00 WIB)',
    status: 'Berjalan',
    deskripsi: 'Penjagaan pos ronda dan pengecekan lampu penerangan jalan umum (PJU) di Blok C1, C2, dan C3.'
  },
  {
    id: 'prg3',
    judul: 'Peningkatan Lampu PJU LED Titik Gelap Lingkungan',
    kategori: 'Sarana & Prasarana',
    jadwal: 'Triwulan I - II 2026',
    status: 'Perencanaan',
    deskripsi: 'Pemetaan dan penggantian lampu penerangan jalan umum agar seluruh gang terang dan aman.'
  }
];

const INITIAL_ABSENSI = [
  {
    id: 'abs1',
    tanggal: '2026-02-08',
    jenisKegiatan: 'Kerja Bakti',
    judulKegiatan: 'Kerja Bakti Bersih Saluran Blok C1 - C3',
    hadirList: ['C1 / 01', 'C1 / 02', 'C1 / 03', 'C2 / 01', 'C2 / 02', 'C2 / 03', 'C3 / 02', 'C3 / 04']
  },
  {
    id: 'abs2',
    tanggal: '2026-02-07',
    jenisKegiatan: 'Ronda Gang',
    judulKegiatan: 'Ronda Malam Gang Blok C2',
    hadirList: ['C2 / 01', 'C2 / 02', 'C2 / 03', 'C2 / 04']
  },
  {
    id: 'abs3',
    tanggal: '2026-02-01',
    jenisKegiatan: 'Rapat Warga',
    judulKegiatan: 'Evaluasi Kas & Program Kerja RT. 06',
    hadirList: ['C1 / 01', 'C1 / 02', 'C1 / 03', 'C2 / 02', 'C2 / 03', 'C3 / 01', 'C3 / 04']
  }
];

const INITIAL_GALERI = [
  {
    id: 'gal1',
    judul: 'Kerja Bakti Pembersihan Drainase Blok C1',
    tanggal: '2026-02-08',
    keterangan: 'Warga bergotong royong membersihkan saluran air menjelang musim hujan.',
    fotoData: '',
    fotoNama: ''
  },
  {
    id: 'gal2',
    judul: 'Musyawarah & Silaturahmi Warga RT. 06',
    tanggal: '2026-02-01',
    keterangan: 'Pembahasan transparansi keuangan kas RT dan jadwal ronda malam.',
    fotoData: '',
    fotoNama: ''
  }
];

const INITIAL_INVENTARIS = [
  {
    id: 'inv1',
    nama: 'Tenda Terpal & Rangka RT. 06',
    jumlah: 1,
    kondisi: 'Baik',
    lokasi: 'Gudang Pos Ronda Blok C2',
    fotoData: '',
    fotoNama: ''
  },
  {
    id: 'inv2',
    nama: 'Senter Patroli & Rompi Ronda',
    jumlah: 6,
    kondisi: 'Baik',
    lokasi: 'Pos Keamanan RT. 06',
    fotoData: '',
    fotoNama: ''
  },
  {
    id: 'inv3',
    nama: 'Cangkul, Sekop & Gerobak Sorong',
    jumlah: 4,
    kondisi: 'Baik',
    lokasi: 'Rumah Koordinator Kebersihan (C3 / 04)',
    fotoData: '',
    fotoNama: ''
  }
];

const INITIAL_SURAT = [
  {
    id: 'SRT-2026-001',
    noRumah: 'C1 / 02',
    namaPemohon: 'Bpk. Budi Santoso',
    nik: '3216011205880004',
    jenisSurat: 'Surat Pengantar Pembuatan / Perpanjangan KTP & KK',
    keperluan: 'Pengurusan administrasi kependudukan di Kelurahan/Desa Sarimukti',
    tanggalPengajuan: '2026-02-10',
    status: 'Disetujui'
  },
  {
    id: 'SRT-2026-002',
    noRumah: 'C2 / 01',
    namaPemohon: 'Bpk. Eko Purnomo',
    nik: '3216012309900009',
    jenisSurat: 'Surat Keterangan Domisili',
    keperluan: 'Persyaratan pembukaan rekening bank dan administrasi kerja',
    tanggalPengajuan: '2026-02-14',
    status: 'Menunggu Persetujuan'
  }
];

const INITIAL_PENGUMUMAN = [
  {
    id: 'pg1',
    tanggal: '2026-02-10',
    judul: 'Jadwal Kerja Bakti & Sosialisasi Iuran Bulanan RT. 06',
    isi: 'Diinformasikan kepada seluruh warga RT. 06 / RW. 016 Griya Family 4 bahwa iuran bulanan sebesar Rp 50.000/KK dialokasikan untuk Sampah (Rp 12.000), Keamanan (Rp 23.000), Kas RT (Rp 7.000), PJU (Rp 6.000), Dana Kematian RW (Rp 1.000), dan Kas RW (Rp 1.000).',
    penulis: 'Ketua RT. 06'
  }
];

const INITIAL_MENUS = [
  { id: 'beranda', label: 'Beranda', visible: true, publicOnly: true },
  { id: 'profil', label: 'Profil & Pengurus', visible: true, publicOnly: true },
  { id: 'keuangan', label: 'Keuangan & Iuran', visible: true, publicOnly: true },
  { id: 'program', label: 'Program Kerja', visible: true, publicOnly: true },
  { id: 'absensi', label: 'Absensi Kegiatan', visible: true, requireLogin: true },
  { id: 'galeri', label: 'Galeri Kegiatan', visible: true, publicOnly: true },
  { id: 'inventaris', label: 'Aset Inventaris RT', visible: true, requirePengurus: true },
  { id: 'administrasi', label: 'Administrasi Surat', visible: true, publicOnly: true },
  { id: 'warga', label: 'Database Warga', visible: true, requirePengurus: true },
  { id: 'akun_warga', label: 'Kelola Akun Warga', visible: true, requireKetuaOrAdmin: true }
];

// ============================================================================
// KONEKSI DATABASE SUPABASE (OTOMATIS AKTIF JIKA ENV TERPASANG)
// ============================================================================
const getEnvVar = (key) => {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
      return String(import.meta.env[key]).trim();
    }
  } catch {
    // Abaikan jika bukan konteks Vite
  }
  try {
    if (typeof window !== 'undefined' && window.__RT06_SUPABASE_ENV__?.[key]) {
      return String(window.__RT06_SUPABASE_ENV__[key]).trim();
    }
  } catch {
    // Abaikan error akses window
  }
  return '';
};

const SUPABASE_URL = getEnvVar('VITE_SUPABASE_URL');
const SUPABASE_ANON_KEY = getEnvVar('VITE_SUPABASE_ANON_KEY');
const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const supabaseRest = async (table, { method = 'GET', query = '', body = null } = {}) => {
  if (!isSupabaseConfigured) {
    throw new Error('Konfigurasi VITE_SUPABASE_URL atau VITE_SUPABASE_ANON_KEY belum diatur.');
  }
  const baseUrl = SUPABASE_URL.replace(/\/+$/, '');
  const endpoint = `${baseUrl}/rest/v1/${table}${query ? `?${query}` : ''}`;
  const response = await fetch(endpoint, {
    method,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: method === 'POST' || method === 'PATCH' ? 'return=representation' : 'return=minimal'
    },
    body: body ? JSON.stringify(body) : undefined
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(errText || `HTTP ${response.status} pada tabel ${table}`);
  }

  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
};

// ============================================================================
// FUNGSI BANTUAN FORMAT & TANGGAL
// ============================================================================
const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(Number(angka || 0));
};

const formatMonthValueToPeriode = (monthStr) => {
  if (!monthStr || !/^\d{4}-\d{2}$/.test(monthStr)) return 'Januari 2026';
  const [year, month] = monthStr.split('-');
  const idx = parseInt(month, 10) - 1;
  const namaBulan = BULAN_INDO[idx] || 'Januari';
  return `${namaBulan} ${year}`;
};

const parsePeriodeToMonthValue = (periodeStr) => {
  if (!periodeStr) return '2026-01';
  if (/^\d{4}-\d{2}$/.test(periodeStr.trim())) return periodeStr.trim();
  const parts = periodeStr.trim().split(/\s+/);
  if (parts.length >= 2) {
    const mIdx = BULAN_INDO.findIndex((b) => b.toLowerCase() === parts[0].toLowerCase());
    const year = parts[1];
    if (mIdx >= 0 && /^\d{4}$/.test(year)) {
      return `${year}-${String(mIdx + 1).padStart(2, '0')}`;
    }
  }
  return '2026-01';
};

const getMonthsBetween = (startYm, endYm) => {
  if (!startYm || !endYm || startYm >= endYm) return [];
  const [sYear, sMonth] = startYm.split('-').map(Number);
  const [eYear, eMonth] = endYm.split('-').map(Number);
  const result = [];
  let y = sYear;
  let m = sMonth;
  while (y < eYear || (y === eYear && m < eMonth)) {
    const ymStr = `${y}-${String(m).padStart(2, '0')}`;
    result.push({
      ym: ymStr,
      label: formatMonthValueToPeriode(ymStr)
    });
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return result;
};

// ============================================================================
// KOMPONEN UTAMA APLIKASI
// ============================================================================
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const [activeTab, setActiveTab] = useState('beranda');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    let mounted = true;
    // Hapus cache akun/PIN versi lama dari browser; identitas login kini berasal dari Supabase Auth.
    localStorage.removeItem('rt06_gf4_user');
    localStorage.removeItem('rt06_gf4_akun_warga');
    restorePortalSession().then((profile) => {
      if (mounted) setCurrentUser(profile);
    }).catch((error) => console.error('Gagal memulihkan sesi Portal RT:', error));

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      if (!session) {
        setCurrentUser(null);
        return;
      }
      // Jalankan RPC setelah callback auth selesai agar tidak terjadi deadlock Supabase Auth.
      Promise.resolve().then(async () => {
        try {
          const profile = await getPortalProfile();
          if (mounted) setCurrentUser(profile);
        } catch (error) {
          console.error('Gagal memuat profil Portal RT:', error);
          if (mounted) setCurrentUser(null);
        }
      });
    });
    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const [menuItems, setMenuItems] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_menus_v3');
      return saved ? JSON.parse(saved) : INITIAL_MENUS;
    } catch {
      return INITIAL_MENUS;
    }
  });

  const [bloks, setBloks] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_bloks');
      return saved ? JSON.parse(saved) : INITIAL_BLOKS;
    } catch {
      return INITIAL_BLOKS;
    }
  });

  const [periodeList, setPeriodeList] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_periodes');
      return saved ? JSON.parse(saved) : PERIODE_OPTIONS;
    } catch {
      return PERIODE_OPTIONS;
    }
  });

  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_profile');
      return saved ? JSON.parse(saved) : INITIAL_PROFILE;
    } catch {
      return INITIAL_PROFILE;
    }
  });

  const [wargaList, setWargaList] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_warga');
      return saved ? JSON.parse(saved) : INITIAL_WARGA;
    } catch {
      return INITIAL_WARGA;
    }
  });

  const [iuranPayments, setIuranPayments] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_iuran_v3');
      return saved ? JSON.parse(saved) : INITIAL_IURAN_PAYMENTS;
    } catch {
      return INITIAL_IURAN_PAYMENTS;
    }
  });

  const [kasLainnya, setKasLainnya] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_kas_v3');
      return saved ? JSON.parse(saved) : INITIAL_KAS_LAINNYA;
    } catch {
      return INITIAL_KAS_LAINNYA;
    }
  });

  const [programs, setPrograms] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_programs');
      return saved ? JSON.parse(saved) : INITIAL_PROGRAMS;
    } catch {
      return INITIAL_PROGRAMS;
    }
  });

  const [absensiList, setAbsensiList] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_absensi');
      return saved ? JSON.parse(saved) : INITIAL_ABSENSI;
    } catch {
      return INITIAL_ABSENSI;
    }
  });

  const [galeriList, setGaleriList] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_galeri');
      return saved ? JSON.parse(saved) : INITIAL_GALERI;
    } catch {
      return INITIAL_GALERI;
    }
  });

  const [inventarisList, setInventarisList] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_inventaris');
      return saved ? JSON.parse(saved) : INITIAL_INVENTARIS;
    } catch {
      return INITIAL_INVENTARIS;
    }
  });

  const [suratList, setSuratList] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_surat');
      return saved ? JSON.parse(saved) : INITIAL_SURAT;
    } catch {
      return INITIAL_SURAT;
    }
  });

  const [pengumuman, setPengumuman] = useState(() => {
    try {
      const saved = localStorage.getItem('rt06_gf4_pengumuman');
      return saved ? JSON.parse(saved) : INITIAL_PENGUMUMAN;
    } catch {
      return INITIAL_PENGUMUMAN;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('rt06_gf4_menus_v3', JSON.stringify(menuItems));
      localStorage.setItem('rt06_gf4_bloks', JSON.stringify(bloks));
      localStorage.setItem('rt06_gf4_periodes', JSON.stringify(periodeList));
      localStorage.setItem('rt06_gf4_profile', JSON.stringify(profile));
      localStorage.setItem('rt06_gf4_warga', JSON.stringify(wargaList));
      localStorage.setItem('rt06_gf4_iuran_v3', JSON.stringify(iuranPayments));
      localStorage.setItem('rt06_gf4_kas_v3', JSON.stringify(kasLainnya));
      localStorage.setItem('rt06_gf4_programs', JSON.stringify(programs));
      localStorage.setItem('rt06_gf4_absensi', JSON.stringify(absensiList));
      localStorage.setItem('rt06_gf4_galeri', JSON.stringify(galeriList));
      localStorage.setItem('rt06_gf4_inventaris', JSON.stringify(inventarisList));
      localStorage.setItem('rt06_gf4_surat', JSON.stringify(suratList));
      localStorage.setItem('rt06_gf4_pengumuman', JSON.stringify(pengumuman));
    } catch {
      // Abaikan error penyimpanan kuota browser
    }
  }, [
    menuItems,
    bloks,
    periodeList,
    profile,
    wargaList,
    iuranPayments,
    kasLainnya,
    programs,
    absensiList,
    galeriList,
    inventarisList,
    suratList,
    pengumuman
  ]);

  const [isSyncingDb, setIsSyncingDb] = useState(false);

  // Memuat sinkronisasi awal secara aman jika layanan cloud eksternal tersedia di proyek lokal
  useEffect(() => {
    let isMounted = true;

    async function loadCloudIfAvailable() {
      try {
        setIsSyncingDb(true);
        const customLoader =
          typeof window !== 'undefined' ? window.__RT06_FETCH_PORTAL_DATA__ : null;
        if (typeof customLoader !== 'function') return;

        const db = await customLoader();
        if (!isMounted || !db) return;

        if (Array.isArray(db.blokList) && db.blokList.length > 0) {
          setBloks(db.blokList);
        }

        if (Array.isArray(db.wargaList) && db.wargaList.length > 0) {
          setWargaList(
            db.wargaList.map((w, idx) => ({
              id: w.id || `w-db-${idx}`,
              noRumah: w.noRumah || w.no_rumah,
              blok: w.blok,
              namaKK: w.namaKK || w.nama_kk,
              statusHuni: w.statusHuni || w.status_huni || 'Tetap',
              iuranWajib: Number(w.iuranWajib || 50000)
            }))
          );
        }

        if (Array.isArray(db.pembayaranList) && db.pembayaranList.length > 0) {
          setIuranPayments(
            db.pembayaranList.map((p, idx) => ({
              id: p.id || p.no_kwitansi || `IUR-DB-${idx + 1}`,
              noRumah: p.noRumah || p.no_rumah,
              namaKK: p.namaKK || p.nama_kk,
              tipeTransaksi: p.tipeTransaksi || 'Iuran Bulanan',
              periode: p.periode || 'Januari 2026',
              nominal: Number(p.nominal ?? p.nominal_total ?? 50000),
              rincian: p.rincian || {
                sampah: Number(p.pos_sampah ?? 12000),
                keamanan: Number(p.pos_keamanan ?? 23000),
                kas_rt: Number(p.pos_kas_rt ?? 7000),
                pju: Number(p.pos_pju ?? 6000),
                kematian_rw: Number(p.pos_kematian_rw ?? 1000),
                kas_rw: Number(p.pos_kas_rw ?? 1000)
              },
              tglBayar: p.tglBayar || p.tanggal_bayar,
              metode: p.metode || p.metode_bayar || 'Transfer Bank',
              statusVerifikasi:
                p.statusVerifikasi ||
                (p.status_verifikasi === 'Lunas' ? 'Terverifikasi' : p.status_verifikasi) ||
                'Menunggu Verifikasi',
              diinputOleh: p.diinputOleh || 'Database Cloud',
              buktiNama: p.buktiNama || p.bukti_url || '',
              buktiData: p.buktiData || p.bukti_url || ''
            }))
          );
        }

        if (Array.isArray(db.bukuKasList) && db.bukuKasList.length > 0) {
          setKasLainnya(
            db.bukuKasList.map((k, idx) => ({
              id: k.id || `kas-db-${idx}`,
              tanggal: k.tanggal,
              keterangan: k.keterangan || k.uraian,
              tipe:
                k.tipe ||
                (k.jenis_arus === 'Debet' || k.jenis_arus === 'masuk' ? 'debet' : 'credit'),
              nominal: Number(k.nominal || 0),
              kategori: k.kategori || k.kategori_pos || 'Kas RT',
              jenisPengeluaran: k.jenisPengeluaran || k.tipe_pengeluaran || ''
            }))
          );
        }

        if (Array.isArray(db.inventarisList) && db.inventarisList.length > 0) {
          setInventarisList(
            db.inventarisList.map((inv, idx) => ({
              id: inv.id || `inv-db-${idx}`,
              nama: inv.nama || inv.nama_aset,
              jumlah: Number(inv.jumlah || 1),
              kondisi: inv.kondisi || 'Baik',
              lokasi: inv.lokasi || '',
              fotoData: inv.fotoData || inv.foto_url || '',
              fotoNama: inv.fotoNama || ''
            }))
          );
        }
      } catch (err) {
        console.error('Gagal memuat data cloud:', err);
      } finally {
        if (isMounted) setIsSyncingDb(false);
      }
    }

    loadCloudIfAvailable();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleTambahIuranCloud = async (itemBaru) => {
    setIuranPayments((prev) => [itemBaru, ...prev]);
    try {
      const saver =
        typeof window !== 'undefined' ? window.__RT06_SIMPAN_IURAN__ : null;
      if (typeof saver === 'function') {
        await saver(itemBaru);
        showNotification('Pembayaran iuran tersimpan ke database cloud.');
      } else {
        showNotification('Pembayaran iuran tersimpan di penyimpanan lokal.');
      }
    } catch (err) {
      showNotification(`Tersimpan lokal, gagal sinkron ke cloud: ${err.message}`, 'error');
    }
  };

  const handleTambahKasCloud = async (kasBaru) => {
    setKasLainnya((prev) => [kasBaru, ...prev]);
    try {
      const saver =
        typeof window !== 'undefined' ? window.__RT06_SIMPAN_KAS__ : null;
      if (typeof saver === 'function') {
        await saver(kasBaru);
        showNotification('Transaksi kas tersimpan ke database cloud.');
      } else {
        showNotification('Transaksi kas tersimpan di penyimpanan lokal.');
      }
    } catch (err) {
      showNotification(`Tersimpan lokal, gagal sinkron ke cloud: ${err.message}`, 'error');
    }
  };

  const handleTambahWargaCloud = async (wargaBaru) => {
    setWargaList((prev) => [...prev, wargaBaru]);
    try {
      const saver =
        typeof window !== 'undefined' ? window.__RT06_SIMPAN_WARGA__ : null;
      if (typeof saver === 'function') {
        await saver(wargaBaru);
        showNotification('Data warga berhasil disimpan ke database cloud.');
      } else {
        showNotification('Data warga tersimpan di penyimpanan lokal.');
      }
    } catch (err) {
      showNotification(`Tersimpan lokal, gagal sinkron ke cloud: ${err.message}`, 'error');
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  const isLoggedIn = Boolean(currentUser);
  const isAdmin = currentUser?.role === 'admin';
  const isKetuaRT = currentUser?.role === 'ketua_rt';
  const isBendahara = currentUser?.role === 'bendahara';
  const isWarga = currentUser?.role === 'warga';
  const isPengurus = isAdmin || isKetuaRT || isBendahara;

  const visibleMenus = useMemo(() => {
    return menuItems.filter((m) => {
      if (!m.visible) return false;
      if (m.requireKetuaOrAdmin) return isAdmin || isKetuaRT;
      if (m.requirePengurus) return isPengurus;
      if (m.requireLogin) return isLoggedIn;
      return true;
    });
  }, [menuItems, isAdmin, isKetuaRT, isPengurus, isLoggedIn]);

  useEffect(() => {
    if (!visibleMenus.some((m) => m.id === activeTab)) {
      setActiveTab('beranda');
    }
  }, [visibleMenus, activeTab]);

  const financialSummary = useMemo(() => {
    const verifiedList = iuranPayments.filter((p) => p.statusVerifikasi === 'Terverifikasi');
    const totalIuranTerverifikasi = verifiedList.reduce((acc, item) => acc + Number(item.nominal || 0), 0);
    const totalMenungguVerifikasi = iuranPayments
      .filter((p) => p.statusVerifikasi === 'Menunggu Verifikasi')
      .reduce((acc, item) => acc + Number(item.nominal || 0), 0);

    const getKasDebetByPos = (posName) =>
      kasLainnya
        .filter((k) => (k.tipe === 'debet' || k.tipe === 'masuk') && k.kategori === posName)
        .reduce((acc, item) => acc + Number(item.nominal || 0), 0);

    const getKasCreditByPos = (posName) =>
      kasLainnya
        .filter((k) => (k.tipe === 'credit' || k.tipe === 'keluar') && k.kategori === posName)
        .reduce((acc, item) => acc + Number(item.nominal || 0), 0);

    const iuranMasukByPos = {
      'Iuran Sampah': verifiedList.reduce(
        (acc, item) =>
          acc + Number(item.rincian?.sampah ?? Math.round((Number(item.nominal || 0) / 50000) * 12000)),
        0
      ),
      Keamanan: verifiedList.reduce(
        (acc, item) =>
          acc + Number(item.rincian?.keamanan ?? Math.round((Number(item.nominal || 0) / 50000) * 23000)),
        0
      ),
      'Kas RT': verifiedList.reduce(
        (acc, item) =>
          acc + Number(item.rincian?.kas_rt ?? Math.round((Number(item.nominal || 0) / 50000) * 7000)),
        0
      ),
      'PJU (Penerangan Jalan Umum)': verifiedList.reduce(
        (acc, item) =>
          acc + Number(item.rincian?.pju ?? Math.round((Number(item.nominal || 0) / 50000) * 6000)),
        0
      ),
      'Dana Kematian RW': verifiedList.reduce(
        (acc, item) =>
          acc + Number(item.rincian?.kematian_rw ?? Math.round((Number(item.nominal || 0) / 50000) * 1000)),
        0
      ),
      'Kas RW': verifiedList.reduce(
        (acc, item) =>
          acc + Number(item.rincian?.kas_rw ?? Math.round((Number(item.nominal || 0) / 50000) * 1000)),
        0
      ),
      'Dana Kematian RT': 0
    };

    let totalBulanTunggakan = 0;
    wargaList.forEach((w) => {
      PERIODE_OPTIONS.forEach((periodeStr) => {
        const ym = parsePeriodeToMonthValue(periodeStr);
        const sudahLunas = verifiedList.some(
          (p) =>
            p.noRumah.toLowerCase() === w.noRumah.toLowerCase() &&
            p.tipeTransaksi === 'Iuran Bulanan' &&
            (p.periode === periodeStr || parsePeriodeToMonthValue(p.periode) === ym)
        );
        if (!sudahLunas) totalBulanTunggakan += 1;
      });
    });

    const tarifPerPos = {
      'Iuran Sampah': 12000,
      Keamanan: 23000,
      'Kas RT': 7000,
      'PJU (Penerangan Jalan Umum)': 6000,
      'Dana Kematian RW': 1000,
      'Kas RW': 1000,
      'Dana Kematian RT': 0
    };

    const posBreakdown = POS_KATEGORI_LIST.map((posName) => {
      const pemasukanIuran = iuranMasukByPos[posName] || 0;
      const pemasukanKas = getKasDebetByPos(posName);
      const pemasukan = pemasukanIuran + pemasukanKas;
      const pengeluaran = getKasCreditByPos(posName);
      const saldo = pemasukan - pengeluaran;
      const outstanding = totalBulanTunggakan * (tarifPerPos[posName] || 0);
      return {
        nama: posName,
        tarif: tarifPerPos[posName] || 0,
        pemasukanIuran,
        pemasukanKas,
        pemasukan,
        pengeluaran,
        saldo,
        outstanding
      };
    });

    const getPosDetail = (name) =>
      posBreakdown.find((p) => p.nama === name) || {
        nama: name,
        pemasukan: 0,
        pengeluaran: 0,
        saldo: 0,
        outstanding: 0
      };

    const posKasRT = getPosDetail('Kas RT');
    const posPJU = getPosDetail('PJU (Penerangan Jalan Umum)');
    const posKematianRT = getPosDetail('Dana Kematian RT');

    const totalDebetKasLain = kasLainnya
      .filter((k) => k.tipe === 'debet' || k.tipe === 'masuk')
      .reduce((acc, item) => acc + Number(item.nominal || 0), 0);

    const totalCreditKasLain = kasLainnya
      .filter((k) => k.tipe === 'credit' || k.tipe === 'keluar')
      .reduce((acc, item) => acc + Number(item.nominal || 0), 0);

    const totalPemasukan = totalIuranTerverifikasi + totalDebetKasLain;
    const totalKeluar = totalCreditKasLain;
    const saldoAkhir = totalPemasukan - totalKeluar;

    return {
      jumlahTransaksiVerified: verifiedList.length,
      totalIuranTerverifikasi,
      totalMenungguVerifikasi,
      totalPemasukan,
      totalKeluar,
      saldoAkhir,
      totalBulanTunggakan,
      posKasRT,
      posPJU,
      posKematianRT,
      posBreakdown
    };
  }, [iuranPayments, kasLainnya, wargaList]);

  const roleBadgeLabel = () => {
    if (!currentUser) return 'Pengunjung Umum';
    if (currentUser.role === 'admin') return 'Admin Sistem';
    if (currentUser.role === 'ketua_rt') return 'Ketua RT. 06';
    if (currentUser.role === 'bendahara') return 'Bendahara RT. 06';
    return `Warga (${currentUser.noRumah})`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col">
      {/* HEADER */}
      <header className="bg-[#0F4C81] text-white sticky top-0 z-30 border-b border-blue-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white shrink-0"
              aria-label="Buka Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-xl bg-white text-[#0F4C81] flex items-center justify-center font-extrabold text-sm shrink-0">
              RT06
            </div>
            <div className="truncate">
              <div className="font-bold text-sm sm:text-base tracking-tight truncate">
                Portal Warga RT. 06 / RW. 016
              </div>
              <div className="text-[11px] text-blue-100 truncate">
                Perumahan Griya Family 4 • Ds. Sarimukti, Cibitung, Kab. Bekasi
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden md:inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-white border border-white/20">
              {roleBadgeLabel()}
            </span>
            {isLoggedIn ? (
              <button
                type="button"
                onClick={async () => {
                  try {
                    await logoutPortal();
                    setCurrentUser(null);
                    showNotification('Anda telah keluar dari akun.', 'info');
                  } catch (error) {
                    showNotification(error.message || 'Gagal keluar dari akun.', 'error');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowLoginModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-semibold transition"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Masuk</span>
              </button>
            )}
          </div>
        </div>

        {/* NAVIGASI DESKTOP */}
        <nav className="hidden lg:block bg-[#0B3961] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 flex items-center gap-1 overflow-x-auto">
            {visibleMenus.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 transition ${
                    active
                      ? 'border-emerald-400 text-white bg-white/10'
                      : 'border-transparent text-blue-100 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* NAVIGASI MOBILE */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B3961] border-t border-white/15 px-4 py-3 space-y-1">
            {visibleMenus.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold transition ${
                    active ? 'bg-[#047857] text-white' : 'text-blue-100 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* TOAST NOTIFIKASI */}
      {notification && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-4">
          <div
            className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between gap-3 ${
              notification.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-800'
                : notification.type === 'info'
                ? 'bg-blue-50 border-blue-200 text-blue-900'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            <div className="flex items-center gap-2">
              {notification.type === 'error' ? (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" />
              )}
              <span>{notification.message}</span>
            </div>
            <button type="button" onClick={() => setNotification(null)} className="p-1">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* KONTEN UTAMA */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'beranda' && (
          <DashboardView
            isLoggedIn={isLoggedIn}
            isWarga={isWarga}
            isPengurus={isPengurus}
            isKetuaRT={isKetuaRT}
            isAdmin={isAdmin}
            currentUser={currentUser}
            profile={profile}
            wargaList={wargaList}
            iuranPayments={iuranPayments}
            financialSummary={financialSummary}
            programs={programs}
            pengumuman={pengumuman}
            setPengumuman={setPengumuman}
            inventarisList={inventarisList}
            onNavigate={setActiveTab}
            onOpenLogin={() => setShowLoginModal(true)}
            showNotification={showNotification}
          />
        )}

        {activeTab === 'profil' && (
          <ProfilView
            profile={profile}
            setProfile={setProfile}
            isAdmin={isAdmin}
            isLoggedIn={isLoggedIn}
            onOpenLogin={() => setShowLoginModal(true)}
            showNotification={showNotification}
          />
        )}

        {activeTab === 'keuangan' && (
          <KeuanganView
            currentUser={currentUser}
            isLoggedIn={isLoggedIn}
            isPengurus={isPengurus}
            isAdmin={isAdmin}
            isKetuaRT={isKetuaRT}
            isBendahara={isBendahara}
            isWarga={isWarga}
            wargaList={wargaList}
            bloks={bloks}
            periodeList={periodeList}
            setPeriodeList={setPeriodeList}
            iuranPayments={iuranPayments}
            setIuranPayments={setIuranPayments}
            onTambahIuranCloud={handleTambahIuranCloud}
            kasLainnya={kasLainnya}
            setKasLainnya={setKasLainnya}
            onTambahKasCloud={handleTambahKasCloud}
            inventarisList={inventarisList}
            setInventarisList={setInventarisList}
            financialSummary={financialSummary}
            pengumuman={pengumuman}
            setPengumuman={setPengumuman}
            onOpenLogin={() => setShowLoginModal(true)}
            showNotification={showNotification}
          />
        )}

        {activeTab === 'program' && (
          <ProgramView
            programs={programs}
            setPrograms={setPrograms}
            isPengurus={isPengurus}
            showNotification={showNotification}
          />
        )}

        {activeTab === 'absensi' &&
          (isLoggedIn ? (
            <AbsensiView
              absensiList={absensiList}
              setAbsensiList={setAbsensiList}
              wargaList={wargaList}
              isPengurus={isPengurus}
              showNotification={showNotification}
            />
          ) : (
            <RestrictedAccessView
              title="Akses Absensi Kegiatan Dibatasi"
              description="Silakan login menggunakan akun warga atau pengurus untuk melihat dan mencatat rekap absensi kerja bakti, ronda malam, dan rapat warga."
              onOpenLogin={() => setShowLoginModal(true)}
            />
          ))}

        {activeTab === 'galeri' && (
          <GaleriView
            galeriList={galeriList}
            setGaleriList={setGaleriList}
            isPengurus={isPengurus}
            showNotification={showNotification}
          />
        )}

        {activeTab === 'inventaris' &&
          (isPengurus ? (
            <InventarisView
              inventarisList={inventarisList}
              setInventarisList={setInventarisList}
              showNotification={showNotification}
            />
          ) : (
            <RestrictedAccessView
              title="Menu Khusus Pengurus RT. 06"
              description="Pengelolaan aset inventaris RT hanya dapat diakses oleh pengurus RT. 06."
              onOpenLogin={() => setShowLoginModal(true)}
            />
          ))}

        {activeTab === 'administrasi' && (
          <AdministrasiView
            suratList={suratList}
            setSuratList={setSuratList}
            wargaList={wargaList}
            currentUser={currentUser}
            isLoggedIn={isLoggedIn}
            isWarga={isWarga}
            isPengurus={isPengurus}
            profile={profile}
            onOpenLogin={() => setShowLoginModal(true)}
            showNotification={showNotification}
          />
        )}

        {activeTab === 'warga' && (
          <DatabaseWargaView
            wargaList={wargaList}
            setWargaList={setWargaList}
            onTambahWargaCloud={handleTambahWargaCloud}
            bloks={bloks}
            setBloks={setBloks}
            isAdmin={isAdmin}
            isPengurus={isPengurus}
            showNotification={showNotification}
          />
        )}

        {activeTab === 'akun_warga' &&
          (isAdmin || isKetuaRT ? (
            <KelolaAkunWargaView
              wargaList={wargaList}
              currentUser={currentUser}
              showNotification={showNotification}
            />
          ) : (
            <RestrictedAccessView
              title="Kelola Akun Warga Khusus Ketua RT & Admin"
              description="Pembuatan dan pengaturan akun login warga dilakukan oleh Ketua RT. 06 atau Admin."
              onOpenLogin={() => setShowLoginModal(true)}
            />
          ))}
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div>
            <strong>{profile.namaRT}</strong> • {profile.perumahan} • {profile.alamat}
          </div>
          <div>Portal Informasi & Administrasi Warga RT. 06</div>
        </div>
      </footer>

      {/* MODAL LOGIN */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={(userObj) => {
            setCurrentUser(userObj);
            setShowLoginModal(false);
            showNotification(`Selamat datang, ${userObj.name}!`);
          }}
        />
      )}
    </div>
  );
}

// ============================================================================
// BERANDA / DASHBOARD
// ============================================================================
function DashboardView({
  isLoggedIn,
  isWarga,
  isPengurus,
  isKetuaRT,
  isAdmin,
  currentUser,
  profile,
  wargaList,
  iuranPayments,
  financialSummary,
  programs,
  pengumuman,
  setPengumuman,
  inventarisList,
  onNavigate,
  onOpenLogin,
  showNotification
}) {
  const [judulPengumuman, setJudulPengumuman] = useState('');
  const [isiPengumuman, setIsiPengumuman] = useState('');

  const handleAddPengumuman = (e) => {
    e.preventDefault();
    if (!judulPengumuman.trim() || !isiPengumuman.trim()) return;
    const item = {
      id: `pg-${Date.now()}`,
      tanggal: new Date().toISOString().split('T')[0],
      judul: judulPengumuman.trim(),
      isi: isiPengumuman.trim(),
      penulis: currentUser?.name || 'Ketua RT. 06'
    };
    setPengumuman([item, ...pengumuman]);
    setJudulPengumuman('');
    setIsiPengumuman('');
    showNotification('Pengumuman baru berhasil dipublikasikan.');
  };

  const statusWargaLogin = useMemo(() => {
    if (!isWarga || !currentUser?.noRumah) return null;
    const paidMonths = iuranPayments
      .filter((p) => p.noRumah === currentUser.noRumah && p.tipeTransaksi === 'Iuran Bulanan')
      .map((p) => ({ periode: p.periode, status: p.statusVerifikasi, nominal: p.nominal }));
    return paidMonths;
  }, [isWarga, currentUser, iuranPayments]);

  return (
    <div className="space-y-6">
      {/* Banner Selamat Datang */}
      <div className="bg-[#0F4C81] text-white rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-blue-100 text-[11px] font-bold uppercase tracking-wider">
            {profile.namaRT} • {profile.perumahan}
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Sistem Informasi, Kas & Layanan Warga RT. 06
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">{profile.alamat}</p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('keuangan')}
            className="px-4 py-2.5 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-bold transition"
          >
            Lihat Keuangan & Iuran
          </button>
          <button
            type="button"
            onClick={() => onNavigate('administrasi')}
            className="px-4 py-2.5 rounded-xl bg-white text-[#0F4C81] hover:bg-blue-50 text-xs font-bold transition"
          >
            Pengurusan Surat
          </button>
        </div>
      </div>

      {/* Status Tagihan Pribadi Jika Login Sebagai Warga */}
      {isWarga && statusWargaLogin && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#047857] uppercase">Status Iuran Rumah {currentUser.noRumah}</p>
            <p className="text-sm font-bold text-slate-900 mt-0.5">
              {currentUser.name} • {statusWargaLogin.length} Periode Tercatat
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {statusWargaLogin.length > 0
                ? `Periode tercatat: ${statusWargaLogin.map((s) => `${s.periode} (${s.status})`).join(', ')}`
                : 'Belum ada pembayaran iuran yang tercatat untuk rumah ini.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('keuangan')}
            className="px-4 py-2 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-bold shrink-0"
          >
            Input / Cek Iuran Saya
          </button>
        </div>
      )}

      {/* 3 Pos Utama Keuangan */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#0F4C81] uppercase">Saldo Kas RT. 06</span>
            <Wallet className="w-5 h-5 text-[#0F4C81]" />
          </div>
          {isLoggedIn ? (
            <>
              <div className="text-xl font-extrabold text-slate-900">{formatRupiah(financialSummary.posKasRT.saldo)}</div>
              <p className="text-[11px] text-slate-600 mt-1">
                Masuk <span className="text-emerald-700 font-semibold">{formatRupiah(financialSummary.posKasRT.pemasukan)}</span> • Keluar{' '}
                <span className="text-red-600 font-semibold">{formatRupiah(financialSummary.posKasRT.pengeluaran)}</span>
              </p>
              <p className="text-[11px] text-amber-700 font-semibold mt-0.5">
                Outstanding: {formatRupiah(financialSummary.posKasRT.outstanding)}
              </p>
            </>
          ) : (
            <>
              <div className="text-sm font-bold text-slate-400 flex items-center gap-1.5 mt-1">
                <Lock className="w-4 h-4 text-amber-600" /> Khusus Warga Login
              </div>
              <button
                type="button"
                onClick={onOpenLogin}
                className="text-xs text-[#0F4C81] font-semibold hover:underline mt-1"
              >
                Masuk untuk melihat kas →
              </button>
            </>
          )}
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-amber-800 uppercase">Saldo Kas PJU</span>
            <Info className="w-5 h-5 text-amber-600" />
          </div>
          {isLoggedIn ? (
            <>
              <div className="text-xl font-extrabold text-slate-900">{formatRupiah(financialSummary.posPJU.saldo)}</div>
              <p className="text-[11px] text-slate-600 mt-1">
                Masuk <span className="text-emerald-700 font-semibold">{formatRupiah(financialSummary.posPJU.pemasukan)}</span> • Keluar{' '}
                <span className="text-red-600 font-semibold">{formatRupiah(financialSummary.posPJU.pengeluaran)}</span>
              </p>
              <p className="text-[11px] text-amber-700 font-semibold mt-0.5">
                Outstanding: {formatRupiah(financialSummary.posPJU.outstanding)}
              </p>
            </>
          ) : (
            <>
              <div className="text-sm font-bold text-slate-400 flex items-center gap-1.5 mt-1">
                <Lock className="w-4 h-4 text-amber-600" /> Khusus Warga Login
              </div>
              <p className="text-xs text-slate-500 mt-1">Alokasi Rp 6.000 / rumah / bulan</p>
            </>
          )}
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#047857] uppercase">Saldo Kas Dana Kematian RT</span>
            <ShieldCheck className="w-5 h-5 text-[#047857]" />
          </div>
          {isLoggedIn ? (
            <>
              <div className="text-xl font-extrabold text-slate-900">
                {formatRupiah(financialSummary.posKematianRT.saldo)}
              </div>
              <p className="text-[11px] text-slate-600 mt-1">
                Masuk <span className="text-emerald-700 font-semibold">{formatRupiah(financialSummary.posKematianRT.pemasukan)}</span> • Keluar{' '}
                <span className="text-red-600 font-semibold">{formatRupiah(financialSummary.posKematianRT.pengeluaran)}</span>
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Dana sosial santunan warga RT. 06</p>
            </>
          ) : (
            <>
              <div className="text-sm font-bold text-slate-400 flex items-center gap-1.5 mt-1">
                <Lock className="w-4 h-4 text-amber-600" /> Khusus Warga Login
              </div>
              <p className="text-xs text-slate-500 mt-1">{wargaList.length} KK Terdata di RT. 06</p>
            </>
          )}
        </div>
      </div>

      {/* Transparansi Alokasi Iuran Rp 50.000 */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Transparansi Alokasi Iuran Bulanan (Rp 50.000 / KK)
            </h2>
            <p className="text-xs text-slate-500">Pembagian pos iuran rutin bulanan warga RT. 06 / RW. 016</p>
          </div>
          <span className="text-xs font-bold text-[#0F4C81] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Total: Rp 50.000 / Bulan
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {RINCIAN_IURAN_BULANAN.map((pos) => (
            <div key={pos.key} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-[11px] font-semibold text-slate-600 truncate" title={pos.label}>
                {pos.label}
              </p>
              <p className="text-sm font-extrabold text-slate-900 mt-1">{formatRupiah(pos.nominal)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pengumuman & Program Kerja */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-[#0F4C81]" />
            <h2 className="text-base font-bold text-slate-900">Papan Pengumuman Warga</h2>
          </div>

          {(isKetuaRT || isAdmin) && (
            <form onSubmit={handleAddPengumuman} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2.5">
              <p className="text-xs font-bold text-[#0F4C81]">Buat Pengumuman Baru</p>
              <input
                type="text"
                required
                value={judulPengumuman}
                onChange={(e) => setJudulPengumuman(e.target.value)}
                placeholder="Judul pengumuman"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              />
              <textarea
                rows={2}
                required
                value={isiPengumuman}
                onChange={(e) => setIsiPengumuman(e.target.value)}
                placeholder="Isi pengumuman untuk warga..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-bold"
              >
                Publikasikan Pengumuman
              </button>
            </form>
          )}

          <div className="space-y-3">
            {pengumuman.map((pg) => (
              <div key={pg.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{pg.judul}</h3>
                  <span className="text-[11px] font-semibold text-slate-500">{pg.tanggal}</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">{pg.isi}</p>
                <p className="text-[11px] font-semibold text-[#0F4C81]">Oleh: {pg.penulis}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Program Kerja RT. 06</h2>
            <button
              type="button"
              onClick={() => onNavigate('program')}
              className="text-xs font-semibold text-[#0F4C81] hover:underline"
            >
              Semua →
            </button>
          </div>
          <div className="space-y-3">
            {programs.slice(0, 3).map((prg) => (
              <div key={prg.id} className="p-3.5 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-50 text-[#0F4C81]">
                    {prg.kategori}
                  </span>
                  <span className="text-[11px] font-semibold text-[#047857]">{prg.status}</span>
                </div>
                <p className="text-xs font-bold text-slate-900 pt-1">{prg.judul}</p>
                <p className="text-[11px] text-slate-500">{prg.jadwal}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Aset Inventaris RT untuk Warga yang Sudah Login */}
      {isLoggedIn && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Aset & Inventaris Milik RT. 06</h2>
              <p className="text-xs text-slate-500">Daftar perlengkapan & inventaris lingkungan untuk warga terdaftar</p>
            </div>
            {isPengurus && (
              <button
                type="button"
                onClick={() => onNavigate('inventaris')}
                className="text-xs font-semibold text-[#0F4C81] hover:underline"
              >
                Kelola Aset →
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {inventarisList.map((aset) => (
              <div key={aset.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                {aset.fotoData && (
                  <img
                    src={aset.fotoData}
                    alt={aset.nama}
                    className="w-full h-32 object-cover rounded-lg border border-slate-200 mb-2"
                  />
                )}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{aset.nama}</span>
                  <span className="text-xs font-extrabold text-[#047857]">{aset.jumlah} Unit</span>
                </div>
                <p className="text-[11px] text-slate-600">Kondisi: {aset.kondisi}</p>
                <p className="text-[11px] text-slate-500">Lokasi: {aset.lokasi}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PROFIL & STRUKTUR PENGURUS
// ============================================================================
function ProfilView({ profile, setProfile, isAdmin, isLoggedIn, onOpenLogin, showNotification }) {
  const [editingProfile, setEditingProfile] = useState(false);
  const [formProfile, setFormProfile] = useState(profile);
  const [newPengurus, setNewPengurus] = useState({ jabatan: '', nama: '', blok: '', wa: '' });

  useEffect(() => {
    setFormProfile(profile);
  }, [profile]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile(formProfile);
    setEditingProfile(false);
    showNotification('Profil RT & struktur pengurus berhasil diperbarui.');
  };

  const handleAddPengurus = () => {
    if (!newPengurus.jabatan.trim() || !newPengurus.nama.trim()) return;
    setFormProfile((prev) => ({
      ...prev,
      pengurus: [...prev.pengurus, { ...newPengurus, id: `p-${Date.now()}` }]
    }));
    setNewPengurus({ jabatan: '', nama: '', blok: '', wa: '' });
  };

  const handleRemovePengurus = (id) => {
    setFormProfile((prev) => ({
      ...prev,
      pengurus: prev.pengurus.filter((item) => item.id !== id)
    }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Profil {profile.namaRT} — {profile.perumahan}
            </h2>
            <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#0F4C81]" /> {profile.alamat}
            </p>
          </div>
          {isAdmin && !editingProfile && (
            <button
              type="button"
              onClick={() => setEditingProfile(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-bold"
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit Profil & Pengurus
            </button>
          )}
        </div>

        {!editingProfile ? (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="text-xs font-bold text-[#0F4C81] uppercase mb-1">Visi & Misi Lingkungan</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{profile.visiMisi}</p>
          </div>
        ) : (
          <form onSubmit={handleSaveProfile} className="space-y-4 pt-2 border-t border-slate-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama RT / RW</label>
                <input
                  type="text"
                  value={formProfile.namaRT}
                  onChange={(e) => setFormProfile({ ...formProfile, namaRT: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Perumahan</label>
                <input
                  type="text"
                  value={formProfile.perumahan}
                  onChange={(e) => setFormProfile({ ...formProfile, perumahan: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Alamat Lengkap</label>
                <input
                  type="text"
                  value={formProfile.alamat}
                  onChange={(e) => setFormProfile({ ...formProfile, alamat: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Visi & Misi</label>
                <textarea
                  rows={2}
                  value={formProfile.visiMisi}
                  onChange={(e) => setFormProfile({ ...formProfile, visiMisi: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-800">Daftar Pengurus</p>
              {formProfile.pengurus.map((pg, idx) => (
                <div key={pg.id} className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-center bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <input
                    type="text"
                    value={pg.jabatan}
                    onChange={(e) => {
                      const copy = [...formProfile.pengurus];
                      copy[idx] = { ...copy[idx], jabatan: e.target.value };
                      setFormProfile({ ...formProfile, pengurus: copy });
                    }}
                    className="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="text"
                    value={pg.nama}
                    onChange={(e) => {
                      const copy = [...formProfile.pengurus];
                      copy[idx] = { ...copy[idx], nama: e.target.value };
                      setFormProfile({ ...formProfile, pengurus: copy });
                    }}
                    className="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="text"
                    value={pg.blok}
                    onChange={(e) => {
                      const copy = [...formProfile.pengurus];
                      copy[idx] = { ...copy[idx], blok: e.target.value };
                      setFormProfile({ ...formProfile, pengurus: copy });
                    }}
                    className="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="text"
                    value={pg.wa}
                    onChange={(e) => {
                      const copy = [...formProfile.pengurus];
                      copy[idx] = { ...copy[idx], wa: e.target.value };
                      setFormProfile({ ...formProfile, pengurus: copy });
                    }}
                    className="px-2.5 py-1.5 rounded border border-slate-300 text-xs bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemovePengurus(pg.id)}
                    className="px-2.5 py-1.5 rounded bg-red-50 text-red-600 text-xs font-semibold"
                  >
                    Hapus
                  </button>
                </div>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Jabatan baru"
                  value={newPengurus.jabatan}
                  onChange={(e) => setNewPengurus({ ...newPengurus, jabatan: e.target.value })}
                  className="px-2.5 py-1.5 rounded border border-slate-300 text-xs"
                />
                <input
                  type="text"
                  placeholder="Nama pengurus"
                  value={newPengurus.nama}
                  onChange={(e) => setNewPengurus({ ...newPengurus, nama: e.target.value })}
                  className="px-2.5 py-1.5 rounded border border-slate-300 text-xs"
                />
                <input
                  type="text"
                  placeholder="Blok / No"
                  value={newPengurus.blok}
                  onChange={(e) => setNewPengurus({ ...newPengurus, blok: e.target.value })}
                  className="px-2.5 py-1.5 rounded border border-slate-300 text-xs"
                />
                <input
                  type="text"
                  placeholder="No. WA"
                  value={newPengurus.wa}
                  onChange={(e) => setNewPengurus({ ...newPengurus, wa: e.target.value })}
                  className="px-2.5 py-1.5 rounded border border-slate-300 text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddPengurus}
                  className="px-3 py-1.5 rounded bg-[#047857] text-white text-xs font-bold"
                >
                  + Tambah Pengurus
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setFormProfile(profile);
                  setEditingProfile(false);
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-bold"
              >
                Simpan Profil
              </button>
            </div>
          </form>
        )}

        <div className="space-y-3 pt-2 border-t border-slate-200">
          <h3 className="text-sm font-bold text-slate-900">Susunan Pengurus {profile.namaRT}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {profile.pengurus.map((pg) => (
              <div key={pg.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1">
                <span className="text-[11px] font-bold text-[#0F4C81] uppercase">{pg.jabatan}</span>
                <p className="text-sm font-bold text-slate-900">{pg.nama}</p>
                <p className="text-xs text-slate-600">Rumah: {pg.blok}</p>
                <p className="text-xs text-slate-500">WA: {pg.wa}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// KEUANGAN & IURAN
// ============================================================================
function KeuanganView({
  currentUser,
  isLoggedIn,
  isPengurus,
  isAdmin,
  isKetuaRT,
  isBendahara,
  isWarga,
  wargaList,
  bloks,
  periodeList,
  setPeriodeList,
  iuranPayments,
  setIuranPayments,
  onTambahIuranCloud,
  kasLainnya,
  setKasLainnya,
  onTambahKasCloud,
  setInventarisList,
  financialSummary,
  pengumuman,
  setPengumuman,
  onOpenLogin,
  showNotification
}) {
  const canManageFinance = isPengurus;
  const [subTab, setSubTab] = useState('status_iuran');
  const [selectedPeriode, setSelectedPeriode] = useState(() => {
    return periodeList[0] || 'Januari 2026';
  });
  const [filterBlok, setFilterBlok] = useState('SEMUA');
  const [filterStatusIuran, setFilterStatusIuran] = useState('SEMUA');

  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [editingPaymentId, setEditingPaymentId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [previewBukti, setPreviewBukti] = useState(null);
  const [detailLunasModal, setDetailLunasModal] = useState(null);
  const [kwitansiModal, setKwitansiModal] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportScope, setReportScope] = useState('bulanan');
  const [reportMonthYm, setReportMonthYm] = useState(() => parsePeriodeToMonthValue(periodeList[0] || 'Januari 2026'));
  const [reportYearStr, setReportYearStr] = useState('2026');
  const [validationError, setValidationError] = useState('');

  const [formNoRumah, setFormNoRumah] = useState(isWarga ? currentUser.noRumah : '');
  const [formNamaKK, setFormNamaKK] = useState(isWarga ? currentUser.name : '');
  const [formPeriodeMonth, setFormPeriodeMonth] = useState(() =>
    parsePeriodeToMonthValue(periodeList[0] || 'Januari 2026')
  );
  const [formRincian, setFormRincian] = useState({
    sampah: 12000,
    keamanan: 23000,
    kas_rt: 7000,
    pju: 6000,
    kematian_rw: 1000,
    kas_rw: 1000
  });
  const [formTglBayar, setFormTglBayar] = useState(new Date().toISOString().split('T')[0]);
  const [formMetode, setFormMetode] = useState('Transfer Bank');
  const [formBuktiNama, setFormBuktiNama] = useState('');
  const [formBuktiData, setFormBuktiData] = useState('');

  const [searchRiwayat, setSearchRiwayat] = useState('');
  const [filterRiwayatPeriode, setFilterRiwayatPeriode] = useState('SEMUA');
  const [filterRiwayatStatus, setFilterRiwayatStatus] = useState('SEMUA');
  const [filterRiwayatMetode, setFilterRiwayatMetode] = useState('SEMUA');

  const [editingKasId, setEditingKasId] = useState(null);
  const [confirmDeleteKasId, setConfirmDeleteKasId] = useState(null);
  const [kasKeterangan, setKasKeterangan] = useState('');
  const [kasTipe, setKasTipe] = useState('credit');
  const [kasKategori, setKasKategori] = useState('Kas RT');
  const [kasJenisPengeluaran, setKasJenisPengeluaran] = useState('Biaya Operasional / Rutin');
  const [kasAsetNama, setKasAsetNama] = useState('');
  const [kasAsetJumlah, setKasAsetJumlah] = useState('1');
  const [kasNominal, setKasNominal] = useState('');
  const [kasTanggal, setKasTanggal] = useState(new Date().toISOString().split('T')[0]);

  const [searchKas, setSearchKas] = useState('');
  const [filterKasTipe, setFilterKasTipe] = useState('SEMUA');
  const [filterKasKategori, setFilterKasKategori] = useState('SEMUA');
  const [filterKasBulan, setFilterKasBulan] = useState('');

  const [matriksTahun, setMatriksTahun] = useState('2026');
  const [matriksBulanFilter, setMatriksBulanFilter] = useState('SEMUA');
  const [matriksBlokFilter, setMatriksBlokFilter] = useState('SEMUA');
  const [matriksSearch, setMatriksSearch] = useState('');

  useEffect(() => {
    if (isWarga && currentUser) {
      setFormNoRumah(currentUser.noRumah || '');
      setFormNamaKK(currentUser.name || '');
    }
  }, [isWarga, currentUser]);

  const formNominal = useMemo(() => {
    return Object.values(formRincian).reduce((acc, v) => acc + Number(v || 0), 0);
  }, [formRincian]);

  const formattedFormPeriode = useMemo(() => {
    return formatMonthValueToPeriode(formPeriodeMonth);
  }, [formPeriodeMonth]);

  const existingDuplicatePayment = useMemo(() => {
    if (!formNoRumah.trim() || !formPeriodeMonth) return null;
    const targetLabel = formatMonthValueToPeriode(formPeriodeMonth);
    return (
      iuranPayments.find(
        (p) =>
          p.id !== editingPaymentId &&
          p.noRumah.toLowerCase() === formNoRumah.trim().toLowerCase() &&
          p.tipeTransaksi === 'Iuran Bulanan' &&
          (p.periode.toLowerCase() === targetLabel.toLowerCase() ||
            parsePeriodeToMonthValue(p.periode) === formPeriodeMonth)
      ) || null
    );
  }, [formNoRumah, formPeriodeMonth, iuranPayments, editingPaymentId]);

  const unpaidPreviousPeriods = useMemo(() => {
    if (!formNoRumah.trim() || !formPeriodeMonth || editingPaymentId) return [];
    const sortedPaidMonths = iuranPayments
      .filter(
        (p) =>
          p.noRumah.toLowerCase() === formNoRumah.trim().toLowerCase() &&
          p.tipeTransaksi === 'Iuran Bulanan'
      )
      .map((p) => parsePeriodeToMonthValue(p.periode))
      .filter(Boolean)
      .sort();

    if (sortedPaidMonths.length === 0) return [];
    const lastPaidYm = sortedPaidMonths[sortedPaidMonths.length - 1];
    if (formPeriodeMonth <= lastPaidYm) return [];
    return getMonthsBetween(lastPaidYm, formPeriodeMonth);
  }, [formNoRumah, formPeriodeMonth, iuranPayments, editingPaymentId]);

  const handleSelectRumahForm = (val) => {
    setFormNoRumah(val);
    setValidationError('');
    const matched = wargaList.find((w) => w.noRumah.toLowerCase() === val.trim().toLowerCase());
    if (matched) {
      setFormNamaKK(matched.namaKK);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormBuktiNama(file.name);
    const reader = new FileReader();
    reader.onload = () => setFormBuktiData(reader.result);
    reader.readAsDataURL(file);
  };

  const resetPaymentForm = () => {
    setEditingPaymentId(null);
    setFormNoRumah(isWarga ? currentUser.noRumah : '');
    setFormNamaKK(isWarga ? currentUser.name : '');
    setFormPeriodeMonth(parsePeriodeToMonthValue(selectedPeriode));
    setFormRincian({
      sampah: 12000,
      keamanan: 23000,
      kas_rt: 7000,
      pju: 6000,
      kematian_rw: 1000,
      kas_rw: 1000
    });
    setFormTglBayar(new Date().toISOString().split('T')[0]);
    setFormMetode('Transfer Bank');
    setFormBuktiNama('');
    setFormBuktiData('');
    setValidationError('');
    setShowPaymentForm(false);
  };

  const handleSavePayment = async (e) => {
    e.preventDefault();
    setValidationError('');
    if (!formNoRumah.trim() || !formNamaKK.trim() || formNominal <= 0 || !formPeriodeMonth) return;

    const periodeLabel = formatMonthValueToPeriode(formPeriodeMonth);
    if (!periodeList.some((p) => p.toLowerCase() === periodeLabel.toLowerCase())) {
      setPeriodeList((prev) => [...prev, periodeLabel]);
    }

    if (existingDuplicatePayment) {
      const msg = `Pembayaran Ganda Ditolak! Rumah ${existingDuplicatePayment.noRumah} sudah memiliki pembayaran Iuran Bulanan periode ${existingDuplicatePayment.periode} (ID: ${existingDuplicatePayment.id}).`;
      setValidationError(msg);
      showNotification(msg, 'error');
      return;
    }

    if (unpaidPreviousPeriods.length > 0) {
      const tunggakanStr = unpaidPreviousPeriods.map((m) => m.label).join(', ');
      const msg = `Tidak dapat menginput periode ${periodeLabel} karena periode sebelumnya belum dibayarkan: ${tunggakanStr}.`;
      setValidationError(msg);
      showNotification(msg, 'error');
      return;
    }

    if (editingPaymentId) {
      const updatedRecord = {
        id: editingPaymentId,
        noRumah: formNoRumah.trim(),
        namaKK: formNamaKK.trim(),
        tipeTransaksi: 'Iuran Bulanan',
        periode: periodeLabel,
        nominal: Number(formNominal),
        rincian: { ...formRincian },
        tglBayar: formTglBayar,
        metode: formMetode,
        statusVerifikasi: canManageFinance ? 'Terverifikasi' : 'Menunggu Verifikasi',
        diinputOleh: canManageFinance
          ? isBendahara
            ? 'Bendahara'
            : 'Admin'
          : `Warga (${currentUser.noRumah})`,
        buktiNama: formBuktiNama,
        buktiData: formBuktiData
      };
      setIuranPayments((prev) =>
        prev.map((item) => (item.id === editingPaymentId ? updatedRecord : item))
      );
      showNotification(`Pembayaran ${editingPaymentId} berhasil diperbarui.`);
    } else {
      const newRecord = {
        id: `IUR-${new Date().getFullYear()}-${String(iuranPayments.length + 1).padStart(3, '0')}`,
        noRumah: formNoRumah.trim(),
        namaKK: formNamaKK.trim(),
        tipeTransaksi: 'Iuran Bulanan',
        periode: periodeLabel,
        nominal: Number(formNominal),
        rincian: { ...formRincian },
        tglBayar: formTglBayar,
        metode: formMetode,
        statusVerifikasi: canManageFinance ? 'Terverifikasi' : 'Menunggu Verifikasi',
        diinputOleh: canManageFinance
          ? isBendahara
            ? 'Bendahara'
            : 'Admin'
          : `Warga (${currentUser.noRumah})`,
        buktiNama: formBuktiNama,
        buktiData: formBuktiData
      };
      if (typeof onTambahIuranCloud === 'function') {
        await onTambahIuranCloud(newRecord);
      } else {
        setIuranPayments((prev) => [newRecord, ...prev]);
      }
      showNotification(
        canManageFinance
          ? 'Pembayaran iuran bulanan berhasil dicatat & terverifikasi.'
          : 'Konfirmasi pembayaran terkirim! Menunggu verifikasi Bendahara RT.'
      );
    }
    resetPaymentForm();
  };

  const handleEditPayment = (item) => {
    setEditingPaymentId(item.id);
    setFormNoRumah(item.noRumah);
    setFormNamaKK(item.namaKK);
    setFormPeriodeMonth(parsePeriodeToMonthValue(item.periode));
    setFormRincian(
      item.rincian || {
        sampah: 12000,
        keamanan: 23000,
        kas_rt: 7000,
        pju: 6000,
        kematian_rw: 1000,
        kas_rw: 1000
      }
    );
    setFormTglBayar(item.tglBayar);
    setFormMetode(item.metode);
    setFormBuktiNama(item.buktiNama || '');
    setFormBuktiData(item.buktiData || '');
    setValidationError('');
    setShowPaymentForm(true);
    setSubTab('riwayat_bayar');
  };

  const handleDeletePayment = (id) => {
    setIuranPayments((prev) => prev.filter((item) => item.id !== id));
    setConfirmDeleteId(null);
    showNotification('Data pembayaran berhasil dihapus.', 'info');
  };

  const handleVerifyPayment = (id) => {
    setIuranPayments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, statusVerifikasi: 'Terverifikasi' } : item))
    );
    showNotification('Pembayaran iuran telah diverifikasi dan masuk ke kas.');
  };

  const statusIuranRows = useMemo(() => {
    const targetYm = parsePeriodeToMonthValue(selectedPeriode);
    return wargaList
      .filter((w) => filterBlok === 'SEMUA' || w.blok === filterBlok)
      .map((warga) => {
        const payment = iuranPayments.find(
          (p) =>
            p.noRumah.toLowerCase() === warga.noRumah.toLowerCase() &&
            p.tipeTransaksi === 'Iuran Bulanan' &&
            (p.periode.toLowerCase() === selectedPeriode.toLowerCase() ||
              parsePeriodeToMonthValue(p.periode) === targetYm)
        );

        let statusBayar = 'BELUM LUNAS';
        if (payment) {
          statusBayar = payment.statusVerifikasi === 'Terverifikasi' ? 'LUNAS' : 'MENUNGGU VERIFIKASI';
        }

        return { ...warga, payment, statusBayar };
      })
      .filter((row) => filterStatusIuran === 'SEMUA' || row.statusBayar === filterStatusIuran);
  }, [wargaList, iuranPayments, selectedPeriode, filterBlok, filterStatusIuran]);

  const totalLunasPeriode = statusIuranRows.filter((r) => r.statusBayar === 'LUNAS').length;
  const totalBelumLunasPeriode = statusIuranRows.filter((r) => r.statusBayar === 'BELUM LUNAS').length;

  const handlePostBelumLunasKePengumuman = () => {
    const belumList = statusIuranRows.filter((r) => r.statusBayar === 'BELUM LUNAS');
    if (belumList.length === 0) {
      showNotification(`Seluruh warga pada periode ${selectedPeriode} sudah lunas.`, 'info');
      return;
    }
    const daftarNama = belumList.map((r) => `• ${r.noRumah} — ${r.namaKK}`).join('\n');
    const newPeng = {
      id: `pg-${Date.now()}`,
      tanggal: new Date().toISOString().split('T')[0],
      judul: `Daftar Warga Belum Melunasi Iuran Periode ${selectedPeriode} (${belumList.length} KK)`,
      isi: `Berikut daftar rumah/warga yang belum tercatat lunas iuran bulanan periode ${selectedPeriode}:\n${daftarNama}\n\nMohon konfirmasi pembayaran kepada Bendahara RT. 06.`,
      penulis: currentUser?.name || 'Ketua RT. 06'
    };
    setPengumuman([newPeng, ...pengumuman]);
    showNotification(`Daftar ${belumList.length} warga belum lunas periode ${selectedPeriode} diposting ke Beranda.`);
  };

  const filteredRiwayatPayments = useMemo(() => {
    return [...iuranPayments]
      .sort((a, b) => (b.tglBayar || '').localeCompare(a.tglBayar || ''))
      .filter((item) => {
        const matchSearch =
          !searchRiwayat.trim() ||
          item.noRumah.toLowerCase().includes(searchRiwayat.toLowerCase()) ||
          item.namaKK.toLowerCase().includes(searchRiwayat.toLowerCase()) ||
          item.id.toLowerCase().includes(searchRiwayat.toLowerCase());
        const matchPeriode = filterRiwayatPeriode === 'SEMUA' || item.periode === filterRiwayatPeriode;
        const matchStatus = filterRiwayatStatus === 'SEMUA' || item.statusVerifikasi === filterRiwayatStatus;
        const matchMetode = filterRiwayatMetode === 'SEMUA' || item.metode === filterRiwayatMetode;
        return matchSearch && matchPeriode && matchStatus && matchMetode;
      });
  }, [iuranPayments, searchRiwayat, filterRiwayatPeriode, filterRiwayatStatus, filterRiwayatMetode]);

  const bukuKasTransactions = useMemo(() => {
    const iuranEntries = iuranPayments
      .filter((p) => p.statusVerifikasi === 'Terverifikasi')
      .map((p) => ({
        id: p.id,
        source: 'iuran',
        rawIuran: p,
        tanggal: p.tglBayar,
        keterangan: `Iuran Bulanan ${p.periode} — Rumah ${p.noRumah} (${p.namaKK})`,
        kategori: 'Semua Pos Iuran (Rp 50rb)',
        jenisPengeluaran: '',
        debet: Number(p.nominal || 0),
        credit: 0
      }));

    const kasEntries = kasLainnya.map((k) => {
      const isDebet = k.tipe === 'debet' || k.tipe === 'masuk';
      return {
        id: k.id,
        source: 'kas',
        rawKas: k,
        tanggal: k.tanggal,
        keterangan: k.keterangan,
        kategori: k.kategori || 'Kas RT',
        jenisPengeluaran: !isDebet ? k.jenisPengeluaran || 'Biaya Operasional / Rutin' : '',
        debet: isDebet ? Number(k.nominal || 0) : 0,
        credit: !isDebet ? Number(k.nominal || 0) : 0
      };
    });

    const chronological = [...iuranEntries, ...kasEntries].sort((a, b) => {
      if ((a.tanggal || '') !== (b.tanggal || '')) return (a.tanggal || '').localeCompare(b.tanggal || '');
      return String(a.id).localeCompare(String(b.id));
    });

    let runningSaldo = 0;
    const withRunningBalance = chronological.map((row) => {
      runningSaldo += row.debet - row.credit;
      return { ...row, saldoBerjalan: runningSaldo };
    });

    return withRunningBalance
      .filter((row) => {
        const matchSearch =
          !searchKas.trim() ||
          row.keterangan.toLowerCase().includes(searchKas.toLowerCase()) ||
          row.id.toLowerCase().includes(searchKas.toLowerCase()) ||
          row.kategori.toLowerCase().includes(searchKas.toLowerCase());
        const matchTipe =
          filterKasTipe === 'SEMUA' ||
          (filterKasTipe === 'debet' && row.debet > 0) ||
          (filterKasTipe === 'credit' && row.credit > 0);
        const matchKategori = filterKasKategori === 'SEMUA' || row.kategori === filterKasKategori;
        const matchBulan = !filterKasBulan || (row.tanggal && row.tanggal.startsWith(filterKasBulan));
        return matchSearch && matchTipe && matchKategori && matchBulan;
      })
      .reverse();
  }, [iuranPayments, kasLainnya, searchKas, filterKasTipe, filterKasKategori, filterKasBulan]);

  const tahunOptions = useMemo(() => {
    const years = new Set(['2026', '2027']);
    periodeList.forEach((p) => {
      const ym = parsePeriodeToMonthValue(p);
      if (ym) years.add(ym.slice(0, 4));
    });
    iuranPayments.forEach((p) => {
      const ym = parsePeriodeToMonthValue(p.periode);
      if (ym) years.add(ym.slice(0, 4));
    });
    return Array.from(years).sort();
  }, [periodeList, iuranPayments]);

  const matriksTahunanData = useMemo(() => {
    const allMonths = BULAN_INDO.map((nama, idx) => ({
      num: String(idx + 1).padStart(2, '0'),
      nama,
      singkat: nama.slice(0, 3)
    }));

    const monthsToDisplay =
      matriksBulanFilter === 'SEMUA' ? allMonths : allMonths.filter((m) => m.num === matriksBulanFilter);

    const rows = wargaList
      .filter((w) => {
        const matchBlok = matriksBlokFilter === 'SEMUA' || w.blok === matriksBlokFilter;
        const matchSearch =
          !matriksSearch.trim() ||
          w.noRumah.toLowerCase().includes(matriksSearch.toLowerCase()) ||
          w.namaKK.toLowerCase().includes(matriksSearch.toLowerCase());
        return matchBlok && matchSearch;
      })
      .map((warga) => {
        const monthStatuses = monthsToDisplay.map((m) => {
          const targetYm = `${matriksTahun}-${m.num}`;
          const targetLabel = `${m.nama} ${matriksTahun}`;
          const payment = iuranPayments.find(
            (p) =>
              p.noRumah.toLowerCase() === warga.noRumah.toLowerCase() &&
              p.tipeTransaksi === 'Iuran Bulanan' &&
              (p.periode.toLowerCase() === targetLabel.toLowerCase() ||
                parsePeriodeToMonthValue(p.periode) === targetYm)
          );

          let status = 'BELUM';
          if (payment) {
            status = payment.statusVerifikasi === 'Terverifikasi' ? 'LUNAS' : 'MENUNGGU';
          }

          return { ...m, targetYm, targetLabel, status, payment };
        });

        const totalNominalDibayar = monthStatuses.reduce(
          (acc, ms) => (ms.status === 'LUNAS' ? acc + Number(ms.payment?.nominal || warga.iuranWajib || 50000) : acc),
          0
        );
        const totalNominalBelumDibayar = monthStatuses.reduce(
          (acc, ms) => (ms.status !== 'LUNAS' ? acc + Number(warga.iuranWajib || 50000) : acc),
          0
        );

        return {
          ...warga,
          monthStatuses,
          totalNominalDibayar,
          totalNominalBelumDibayar
        };
      });

    const grandTotalDibayar = rows.reduce((acc, r) => acc + r.totalNominalDibayar, 0);
    const grandTotalBelumDibayar = rows.reduce((acc, r) => acc + r.totalNominalBelumDibayar, 0);

    return { monthsToDisplay, rows, grandTotalDibayar, grandTotalBelumDibayar };
  }, [wargaList, iuranPayments, matriksTahun, matriksBulanFilter, matriksBlokFilter, matriksSearch]);

  const laporanKeuanganData = useMemo(() => {
    const isBulanan = reportScope === 'bulanan';
    const targetPrefix = isBulanan ? reportMonthYm : reportYearStr;
    const periodeTitle = isBulanan
      ? `Bulan ${formatMonthValueToPeriode(reportMonthYm)}`
      : `Tahun ${reportYearStr}`;

    const verifiedIuran = iuranPayments.filter((p) => p.statusVerifikasi === 'Terverifikasi');

    const getPosAmountFromIuran = (item, posName) => {
      const nom = Number(item.nominal || 0);
      if (posName === 'Iuran Sampah') return Number(item.rincian?.sampah ?? Math.round((nom / 50000) * 12000));
      if (posName === 'Keamanan') return Number(item.rincian?.keamanan ?? Math.round((nom / 50000) * 23000));
      if (posName === 'Kas RT') return Number(item.rincian?.kas_rt ?? Math.round((nom / 50000) * 7000));
      if (posName === 'PJU (Penerangan Jalan Umum)') return Number(item.rincian?.pju ?? Math.round((nom / 50000) * 6000));
      if (posName === 'Dana Kematian RW') return Number(item.rincian?.kematian_rw ?? Math.round((nom / 50000) * 1000));
      if (posName === 'Kas RW') return Number(item.rincian?.kas_rw ?? Math.round((nom / 50000) * 1000));
      return 0;
    };

    const isBeforePeriod = (dateStr) => {
      if (!dateStr) return false;
      return isBulanan ? dateStr.slice(0, 7) < targetPrefix : dateStr.slice(0, 4) < targetPrefix;
    };

    const isInPeriod = (dateStr) => {
      if (!dateStr) return false;
      return isBulanan ? dateStr.startsWith(targetPrefix) : dateStr.startsWith(targetPrefix);
    };

    const calcPosReport = (posName) => {
      const prevIuranMasuk = verifiedIuran
        .filter((p) => isBeforePeriod(p.tglBayar))
        .reduce((acc, p) => acc + getPosAmountFromIuran(p, posName), 0);
      const prevKasDebet = kasLainnya
        .filter((k) => (k.tipe === 'debet' || k.tipe === 'masuk') && k.kategori === posName && isBeforePeriod(k.tanggal))
        .reduce((acc, k) => acc + Number(k.nominal || 0), 0);
      const prevKasCredit = kasLainnya
        .filter((k) => (k.tipe === 'credit' || k.tipe === 'keluar') && k.kategori === posName && isBeforePeriod(k.tanggal))
        .reduce((acc, k) => acc + Number(k.nominal || 0), 0);

      const saldoSebelumnya = prevIuranMasuk + prevKasDebet - prevKasCredit;

      const curIuranMasuk = verifiedIuran
        .filter((p) => isInPeriod(p.tglBayar))
        .reduce((acc, p) => acc + getPosAmountFromIuran(p, posName), 0);
      const curKasDebet = kasLainnya
        .filter((k) => (k.tipe === 'debet' || k.tipe === 'masuk') && k.kategori === posName && isInPeriod(k.tanggal))
        .reduce((acc, k) => acc + Number(k.nominal || 0), 0);
      const curKasCredit = kasLainnya
        .filter((k) => (k.tipe === 'credit' || k.tipe === 'keluar') && k.kategori === posName && isInPeriod(k.tanggal))
        .reduce((acc, k) => acc + Number(k.nominal || 0), 0);

      const pemasukan = curIuranMasuk + curKasDebet;
      const pengeluaran = curKasCredit;
      const saldoAkhir = saldoSebelumnya + pemasukan - pengeluaran;

      return {
        nama: posName,
        saldoSebelumnya,
        pemasukanIuran: curIuranMasuk,
        pemasukanLain: curKasDebet,
        pemasukan,
        pengeluaran,
        saldoAkhir
      };
    };

    const kasRT = calcPosReport('Kas RT');
    const kasPJU = calcPosReport('PJU (Penerangan Jalan Umum)');
    const danaKematianRT = calcPosReport('Dana Kematian RT');

    const rwItems = ['Iuran Sampah', 'Keamanan', 'Dana Kematian RW', 'Kas RW'].map((name) => calcPosReport(name));
    const totalSetoranRW = {
      nama: 'Subtotal Setoran Rutin RW',
      saldoSebelumnya: rwItems.reduce((a, b) => a + b.saldoSebelumnya, 0),
      pemasukanIuran: rwItems.reduce((a, b) => a + b.pemasukanIuran, 0),
      pemasukanLain: rwItems.reduce((a, b) => a + b.pemasukanLain, 0),
      pemasukan: rwItems.reduce((a, b) => a + b.pemasukan, 0),
      pengeluaran: rwItems.reduce((a, b) => a + b.pengeluaran, 0),
      saldoAkhir: rwItems.reduce((a, b) => a + b.saldoAkhir, 0)
    };

    const allRows = [kasRT, kasPJU, danaKematianRT, ...rwItems];
    const grandTotal = {
      saldoSebelumnya: allRows.reduce((a, b) => a + b.saldoSebelumnya, 0),
      pemasukan: allRows.reduce((a, b) => a + b.pemasukan, 0),
      pengeluaran: allRows.reduce((a, b) => a + b.pengeluaran, 0),
      saldoAkhir: allRows.reduce((a, b) => a + b.saldoAkhir, 0)
    };

    const rincianTransaksiPeriode = [
      ...verifiedIuran
        .filter((p) => isInPeriod(p.tglBayar))
        .map((p) => ({
          tanggal: p.tglBayar,
          kode: p.id,
          uraian: `Iuran Bulanan ${p.periode} - Rumah ${p.noRumah} (${p.namaKK})`,
          pos: 'Semua Pos Iuran',
          pemasukan: Number(p.nominal || 0),
          pengeluaran: 0
        })),
      ...kasLainnya
        .filter((k) => isInPeriod(k.tanggal))
        .map((k) => {
          const isDebet = k.tipe === 'debet' || k.tipe === 'masuk';
          return {
            tanggal: k.tanggal,
            kode: k.id,
            uraian: k.keterangan,
            pos: k.kategori || 'Kas RT',
            pemasukan: isDebet ? Number(k.nominal || 0) : 0,
            pengeluaran: !isDebet ? Number(k.nominal || 0) : 0
          };
        })
    ].sort((a, b) => (a.tanggal || '').localeCompare(b.tanggal || ''));

    return {
      periodeTitle,
      kasRT,
      kasPJU,
      danaKematianRT,
      rwItems,
      totalSetoranRW,
      grandTotal,
      rincianTransaksiPeriode
    };
  }, [reportScope, reportMonthYm, reportYearStr, iuranPayments, kasLainnya]);

  const handleExportExcelLaporan = () => {
    const lap = laporanKeuanganData;
    const formatRow = (r) =>
      [
        `"${r.nama}"`,
        r.saldoSebelumnya,
        r.pemasukanIuran,
        r.pemasukanLain,
        r.pemasukan,
        r.pengeluaran,
        r.saldoAkhir
      ].join(',');

    const csvLines = [
      `"LAPORAN KEUANGAN ${lap.periodeTitle.toUpperCase()}"`,
      `"RT. 06 / RW. 016 PERUMAHAN GRIYA FAMILY 4, DESA SARIMUKTI, CIBITUNG, BEKASI"`,
      '',
      [
        'Pos Keuangan',
        'Saldo Sebelumnya',
        'Pemasukan Iuran',
        'Pemasukan Lain',
        'Total Pemasukan',
        'Total Pengeluaran',
        'Saldo Akhir'
      ].join(','),
      formatRow({ ...lap.kasRT, nama: '1. Kas RT. 06' }),
      formatRow({ ...lap.kasPJU, nama: '2. Kas PJU (Penerangan Jalan Umum)' }),
      formatRow({ ...lap.danaKematianRT, nama: '3. Dana Kematian RT' }),
      '"4. SETORAN RUTIN RW"',
      ...lap.rwItems.map((item) => formatRow({ ...item, nama: `   - ${item.nama}` })),
      formatRow(lap.totalSetoranRW),
      [
        '"TOTAL SELURUH SALDO KAS"',
        lap.grandTotal.saldoSebelumnya,
        '',
        '',
        lap.grandTotal.pemasukan,
        lap.grandTotal.pengeluaran,
        lap.grandTotal.saldoAkhir
      ].join(',')
    ];

    const blob = new Blob(['\uFEFF' + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `Laporan_Keuangan_RT06_${lap.periodeTitle.replace(/\s+/g, '_')}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showNotification(`Excel ${lap.periodeTitle} berhasil diunduh.`);
  };

  const openPrintDocument = (title, bodyHtml) => {
    const htmlDoc = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; padding: 16px; font-size: 12px; line-height: 1.45; }
    .header { border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 14px; }
    .header .org { font-size: 11px; font-weight: 700; color: #0F4C81; text-transform: uppercase; letter-spacing: 0.4px; }
    .header .addr { font-size: 10px; color: #475569; margin-top: 2px; }
    .header h1 { font-size: 16px; margin: 6px 0 2px; text-transform: uppercase; }
    .header .sub { font-size: 11px; color: #334155; }
    .meta-grid { display: table; width: 100%; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; margin-bottom: 14px; }
    .meta-row { display: table-row; }
    .meta-cell { display: table-cell; width: 50%; padding: 4px 6px; vertical-align: top; }
    .meta-label { display: block; font-size: 10px; color: #64748b; }
    table.data { width: 100%; border-collapse: collapse; margin-bottom: 14px; }
    table.data th, table.data td { border: 1px solid #94a3b8; padding: 6px 8px; font-size: 11px; }
    table.data th { background: #f1f5f9; text-transform: uppercase; font-weight: 700; text-align: left; }
    .right { text-align: right !important; }
    .bold { font-weight: 700; }
    .green { color: #047857; }
    .red { color: #dc2626; }
    .blue { color: #0F4C81; }
    .group-row td { background: #f8fafc; font-weight: 700; text-transform: uppercase; }
    .sub-row td { background: #eff6ff; font-weight: 700; color: #0F4C81; }
    .total-row td { background: #ecfdf5; font-weight: 800; border-top: 2px solid #0f172a; }
    .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; background: #d1fae5; color: #065f46; }
    .sign-grid { display: table; width: 100%; margin-top: 24px; text-align: center; }
    .sign-col { display: table-cell; width: 50%; vertical-align: top; }
    .sign-name { font-weight: 700; text-decoration: underline; margin-top: 48px; }
    .no-print { margin-bottom: 14px; padding: 10px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
    .btn-print { background: #0F4C81; color: #fff; border: none; padding: 7px 14px; border-radius: 6px; font-weight: 700; cursor: pointer; font-size: 12px; }
    @media print { .no-print { display: none !important; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print">
    <span>Gunakan dialog cetak browser lalu pilih <strong>Simpan sebagai PDF / Save as PDF</strong>.</span>
    <button class="btn-print" onclick="window.print()">Cetak / Simpan PDF</button>
  </div>
  ${bodyHtml}
  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 250);
    };
  </script>
</body>
</html>`;

    const printWin = window.open('', '_blank', 'width=900,height=720');
    if (printWin) {
      printWin.document.open();
      printWin.document.write(htmlDoc);
      printWin.document.close();
      return;
    }

    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(htmlDoc);
      doc.close();
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        setTimeout(() => document.body.removeChild(iframe), 1500);
      }, 300);
    }
  };

  const handlePrintKwitansiPDF = (kw) => {
    const r = kw.rincian || {
      sampah: 12000,
      keamanan: 23000,
      kas_rt: 7000,
      pju: 6000,
      kematian_rw: 1000,
      kas_rw: 1000
    };
    const rowsHtml = RINCIAN_IURAN_BULANAN.map((pos) => {
      const val = r[pos.key] ?? pos.nominal;
      return `<tr><td>${pos.label}</td><td class="right bold">${formatRupiah(val)}</td></tr>`;
    }).join('');

    const statusText = kw.statusVerifikasi === 'Terverifikasi' ? 'LUNAS / SAH' : 'MENUNGGU VERIFIKASI';
    const bodyHtml = `
      <div class="header">
        <div class="org">Pengurus RT. 06 / RW. 016 • Perumahan Griya Family 4</div>
        <div class="addr">Desa Sarimukti, Kec. Cibitung, Kab. Bekasi, Provinsi Jawa Barat 17520</div>
        <h1>Kwitansi Pembayaran Iuran Warga</h1>
        <div class="sub">No. Kwitansi: <strong>${kw.id}</strong></div>
      </div>
      <div class="meta-grid">
        <div class="meta-row">
          <div class="meta-cell"><span class="meta-label">Telah Diterima Dari:</span><strong>${kw.namaKK}</strong></div>
          <div class="meta-cell"><span class="meta-label">Blok / No. Rumah:</span><strong>${kw.noRumah}</strong></div>
        </div>
        <div class="meta-row">
          <div class="meta-cell"><span class="meta-label">Periode Pembayaran:</span><strong class="blue">${kw.periode}</strong></div>
          <div class="meta-cell"><span class="meta-label">Tanggal & Metode Bayar:</span><strong>${kw.tglBayar} (${kw.metode})</strong></div>
        </div>
      </div>
      <table class="data">
        <thead>
          <tr><th>Rincian Alokasi Pos Iuran</th><th class="right">Nominal</th></tr>
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="total-row">
            <td>TOTAL DITERIMA</td>
            <td class="right green">${formatRupiah(kw.nominal)}</td>
          </tr>
        </tbody>
      </table>
      <div><span class="badge">Status: ${statusText}</span></div>
      <div class="sign-grid">
        <div class="sign-col">
          <div>Pembayar / Warga,</div>
          <div class="sign-name">${kw.namaKK}</div>
        </div>
        <div class="sign-col">
          <div>Cibitung, ${kw.tglBayar}<br/>Bendahara RT. 06</div>
          <div class="sign-name">Erwin Sulistyo</div>
        </div>
      </div>
    `;
    openPrintDocument(`Kwitansi_${kw.id}_${kw.noRumah}`, bodyHtml);
  };

  const handlePrintLaporanPDF = () => {
    const lap = laporanKeuanganData;
    const rwRowsHtml = lap.rwItems
      .map(
        (rw) => `
        <tr>
          <td style="padding-left:20px;">• ${rw.nama}</td>
          <td class="right">${formatRupiah(rw.saldoSebelumnya)}</td>
          <td class="right green">${formatRupiah(rw.pemasukan)}</td>
          <td class="right red">${formatRupiah(rw.pengeluaran)}</td>
          <td class="right bold">${formatRupiah(rw.saldoAkhir)}</td>
        </tr>`
      )
      .join('');

    const bodyHtml = `
      <div class="header">
        <div class="org">Pengurus RT. 06 / RW. 016 • Perumahan Griya Family 4</div>
        <div class="addr">Desa Sarimukti, Kec. Cibitung, Kab. Bekasi, Provinsi Jawa Barat 17520</div>
        <h1>Laporan Keuangan ${lap.periodeTitle}</h1>
      </div>
      <table class="data">
        <thead>
          <tr>
            <th>Pos Keuangan</th>
            <th class="right">Saldo Sebelumnya</th>
            <th class="right">Pemasukan</th>
            <th class="right">Pengeluaran</th>
            <th class="right">Saldo Akhir</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="bold">1. Kas RT. 06</td>
            <td class="right">${formatRupiah(lap.kasRT.saldoSebelumnya)}</td>
            <td class="right green bold">${formatRupiah(lap.kasRT.pemasukan)}</td>
            <td class="right red bold">${formatRupiah(lap.kasRT.pengeluaran)}</td>
            <td class="right blue bold">${formatRupiah(lap.kasRT.saldoAkhir)}</td>
          </tr>
          <tr>
            <td class="bold">2. Kas PJU (Penerangan Jalan Umum)</td>
            <td class="right">${formatRupiah(lap.kasPJU.saldoSebelumnya)}</td>
            <td class="right green bold">${formatRupiah(lap.kasPJU.pemasukan)}</td>
            <td class="right red bold">${formatRupiah(lap.kasPJU.pengeluaran)}</td>
            <td class="right blue bold">${formatRupiah(lap.kasPJU.saldoAkhir)}</td>
          </tr>
          <tr>
            <td class="bold">3. Dana Kematian RT</td>
            <td class="right">${formatRupiah(lap.danaKematianRT.saldoSebelumnya)}</td>
            <td class="right green bold">${formatRupiah(lap.danaKematianRT.pemasukan)}</td>
            <td class="right red bold">${formatRupiah(lap.danaKematianRT.pengeluaran)}</td>
            <td class="right blue bold">${formatRupiah(lap.danaKematianRT.saldoAkhir)}</td>
          </tr>
          <tr class="group-row">
            <td colspan="5">4. Setoran Rutin RW</td>
          </tr>
          ${rwRowsHtml}
          <tr class="sub-row">
            <td>Subtotal Setoran Rutin RW</td>
            <td class="right">${formatRupiah(lap.totalSetoranRW.saldoSebelumnya)}</td>
            <td class="right">${formatRupiah(lap.totalSetoranRW.pemasukan)}</td>
            <td class="right">${formatRupiah(lap.totalSetoranRW.pengeluaran)}</td>
            <td class="right">${formatRupiah(lap.totalSetoranRW.saldoAkhir)}</td>
          </tr>
          <tr class="total-row">
            <td>TOTAL SELURUH SALDO KAS</td>
            <td class="right">${formatRupiah(lap.grandTotal.saldoSebelumnya)}</td>
            <td class="right green">${formatRupiah(lap.grandTotal.pemasukan)}</td>
            <td class="right red">${formatRupiah(lap.grandTotal.pengeluaran)}</td>
            <td class="right green">${formatRupiah(lap.grandTotal.saldoAkhir)}</td>
          </tr>
        </tbody>
      </table>
      <div class="sign-grid">
        <div class="sign-col">
          <div>Mengetahui,<br/>Ketua RT. 06 / RW. 016</div>
          <div class="sign-name">Jaidin Maulana</div>
        </div>
        <div class="sign-col">
          <div>Cibitung, ${new Date().toISOString().split('T')[0]}<br/>Bendahara RT. 06</div>
          <div class="sign-name">Erwin Sulistyo</div>
        </div>
      </div>
    `;
    openPrintDocument(`Laporan_Keuangan_RT06_${lap.periodeTitle.replace(/\s+/g, '_')}`, bodyHtml);
  };

  const handleSendKwitansiWA = (kw) => {
    const r = kw.rincian || {
      sampah: 12000,
      keamanan: 23000,
      kas_rt: 7000,
      pju: 6000,
      kematian_rw: 1000,
      kas_rw: 1000
    };
    const pesan = [
      `*KWITANSI PEMBAYARAN IURAN WARGA*`,
      `*RT. 06 / RW. 016 Perumahan Griya Family 4*`,
      `No. Kwitansi: ${kw.id}`,
      `Tanggal Bayar: ${kw.tglBayar}`,
      `--------------------------------`,
      `Nama KK: *${kw.namaKK}*`,
      `Blok / No. Rumah: *${kw.noRumah}*`,
      `Periode: *${kw.periode}*`,
      `Metode: ${kw.metode}`,
      `Status: *${kw.statusVerifikasi === 'Terverifikasi' ? 'LUNAS / SAH' : 'MENUNGGU VERIFIKASI'}*`,
      `--------------------------------`,
      `*Rincian Pos Alokasi:*`,
      `• Iuran Sampah: ${formatRupiah(r.sampah)}`,
      `• Keamanan: ${formatRupiah(r.keamanan)}`,
      `• Kas RT: ${formatRupiah(r.kas_rt)}`,
      `• PJU: ${formatRupiah(r.pju)}`,
      `• Dana Kematian RW: ${formatRupiah(r.kematian_rw)}`,
      `• Kas RW: ${formatRupiah(r.kas_rw)}`,
      `--------------------------------`,
      `*TOTAL DITERIMA: ${formatRupiah(kw.nominal)}*`,
      `Terima kasih atas partisipasi Anda dalam menjaga lingkungan RT. 06.`
    ].join('\n');

    const waUrl = `https://wa.me/?text=${encodeURIComponent(pesan)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const resetKasForm = () => {
    setEditingKasId(null);
    setKasKeterangan('');
    setKasTipe('credit');
    setKasKategori('Kas RT');
    setKasJenisPengeluaran('Biaya Operasional / Rutin');
    setKasAsetNama('');
    setKasAsetJumlah('1');
    setKasNominal('');
    setKasTanggal(new Date().toISOString().split('T')[0]);
  };

  const handleSaveKasLainnya = async (e) => {
    e.preventDefault();
    if (!kasKeterangan.trim() || !kasNominal) return;
    const isCredit = kasTipe === 'credit';
    const jenisKeluarVal = isCredit ? kasJenisPengeluaran : '';

    if (editingKasId) {
      const updatedKas = {
        id: editingKasId,
        tanggal: kasTanggal,
        keterangan: kasKeterangan.trim(),
        tipe: kasTipe,
        kategori: kasKategori,
        jenisPengeluaran: jenisKeluarVal,
        nominal: Number(kasNominal)
      };
      setKasLainnya((prev) =>
        prev.map((item) => (item.id === editingKasId ? updatedKas : item))
      );
      showNotification('Transaksi Buku Kas Umum berhasil diperbarui.');
    } else {
      const newKas = {
        id: `kas-${Date.now()}`,
        tanggal: kasTanggal,
        keterangan: kasKeterangan.trim(),
        tipe: kasTipe,
        kategori: kasKategori,
        jenisPengeluaran: jenisKeluarVal,
        nominal: Number(kasNominal)
      };
      if (typeof onTambahKasCloud === 'function') {
        await onTambahKasCloud(newKas);
      } else {
        setKasLainnya((prev) => [newKas, ...prev]);
      }

      if (isCredit && kasJenisPengeluaran === 'Pembelian Aset / Inventaris' && kasAsetNama.trim() && setInventarisList) {
        const newAset = {
          id: `inv-${Date.now()}`,
          nama: kasAsetNama.trim(),
          jumlah: Number(kasAsetJumlah) || 1,
          kondisi: 'Baik',
          lokasi: `Pengadaan Kas (${kasKategori}) - ${kasTanggal}`,
          fotoData: '',
          fotoNama: ''
        };
        setInventarisList((prev) => [newAset, ...prev]);
        showNotification(
          `Pengeluaran aset dicatat ke Buku Kas & ditambahkan ke Aset Inventaris RT (${kasAsetNama.trim()}).`
        );
      } else {
        showNotification(`Transaksi ${kasTipe.toUpperCase()} berhasil dicatat ke Buku Kas Umum.`);
      }
    }
    resetKasForm();
  };

  const handleEditKas = (item) => {
    setEditingKasId(item.id);
    setKasTanggal(item.tanggal);
    setKasKeterangan(item.keterangan);
    setKasTipe(item.tipe === 'masuk' ? 'debet' : item.tipe === 'keluar' ? 'credit' : item.tipe);
    setKasKategori(item.kategori || 'Kas RT');
    setKasJenisPengeluaran(item.jenisPengeluaran || 'Biaya Operasional / Rutin');
    setKasNominal(String(item.nominal));
  };

  const handleDeleteKas = (id) => {
    setKasLainnya((prev) => prev.filter((item) => item.id !== id));
    setConfirmDeleteKasId(null);
    showNotification('Catatan kas berhasil dihapus.', 'info');
  };

  if (!isLoggedIn) {
    return (
      <RestrictedAccessView
        title="Rincian Keuangan & Status Iuran Khusus Warga Login"
        description="Demi menjaga privasi data warga, rincian saldo per pos, status iuran bulanan, dan riwayat pembayaran hanya dapat dilihat oleh warga atau pengurus RT. 06 yang sudah login."
        onOpenLogin={onOpenLogin}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* 3 Pos Utama (Seragam dengan pos lainnya, tanpa nomor urut) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200">
          <p className="text-xs text-[#0F4C81] font-bold uppercase">Saldo Kas RT. 06</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{formatRupiah(financialSummary.posKasRT.saldo)}</p>
          <div className="text-[11px] text-slate-600 mt-1.5 space-y-0.5">
            <div>
              Masuk: <span className="text-emerald-700 font-semibold">{formatRupiah(financialSummary.posKasRT.pemasukan)}</span> • Keluar:{' '}
              <span className="text-red-600 font-semibold">{formatRupiah(financialSummary.posKasRT.pengeluaran)}</span>
            </div>
            <div className="text-amber-700 font-semibold">
              Outstanding: {formatRupiah(financialSummary.posKasRT.outstanding)}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200">
          <p className="text-xs text-amber-800 font-bold uppercase">Saldo Kas PJU</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{formatRupiah(financialSummary.posPJU.saldo)}</p>
          <div className="text-[11px] text-slate-600 mt-1.5 space-y-0.5">
            <div>
              Masuk: <span className="text-emerald-700 font-semibold">{formatRupiah(financialSummary.posPJU.pemasukan)}</span> • Keluar:{' '}
              <span className="text-red-600 font-semibold">{formatRupiah(financialSummary.posPJU.pengeluaran)}</span>
            </div>
            <div className="text-amber-700 font-semibold">
              Outstanding: {formatRupiah(financialSummary.posPJU.outstanding)}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200">
          <p className="text-xs text-[#047857] font-bold uppercase">Saldo Kas Dana Kematian RT</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            {formatRupiah(financialSummary.posKematianRT.saldo)}
          </p>
          <div className="text-[11px] text-slate-600 mt-1.5 space-y-0.5">
            <div>
              Masuk:{' '}
              <span className="text-emerald-700 font-semibold">{formatRupiah(financialSummary.posKematianRT.pemasukan)}</span> • Keluar:{' '}
              <span className="text-red-600 font-semibold">{formatRupiah(financialSummary.posKematianRT.pengeluaran)}</span>
            </div>
            <div className="text-slate-500">Dana sosial santunan warga RT. 06</div>
          </div>
        </div>
      </div>

      {/* Card Tambahan: Iuran Sampah, Keamanan, Dana Kematian RW, Kas RW & Total Seluruh Saldo Kas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {['Iuran Sampah', 'Keamanan', 'Dana Kematian RW', 'Kas RW'].map((posTitle) => {
          const item = financialSummary.posBreakdown.find((p) => p.nama === posTitle) || {
            nama: posTitle,
            pemasukan: 0,
            pengeluaran: 0,
            saldo: 0,
            outstanding: 0
          };
          return (
            <div key={posTitle} className="bg-white rounded-2xl p-5 border border-slate-200">
              <p className="text-xs font-bold text-slate-600 uppercase">{posTitle}</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{formatRupiah(item.saldo)}</p>
              <div className="text-[11px] text-slate-600 mt-1.5 space-y-0.5">
                <div>
                  Masuk <span className="text-emerald-700 font-semibold">{formatRupiah(item.pemasukan)}</span> • Keluar{' '}
                  <span className="text-red-600 font-semibold">{formatRupiah(item.pengeluaran)}</span>
                </div>
                <div className="text-amber-700 font-semibold">Outst: {formatRupiah(item.outstanding)}</div>
              </div>
            </div>
          );
        })}

        <div className="bg-[#047857] text-white rounded-2xl p-5">
          <p className="text-xs font-bold text-emerald-100 uppercase">Total Seluruh Saldo Kas</p>
          <p className="text-2xl font-extrabold mt-1">{formatRupiah(financialSummary.saldoAkhir)}</p>
          <div className="text-[11px] text-emerald-100 mt-1.5 space-y-0.5">
            <div>Total Masuk: {formatRupiah(financialSummary.totalPemasukan)}</div>
            <div>Total Keluar: {formatRupiah(financialSummary.totalKeluar)}</div>
          </div>
        </div>
      </div>

      {/* Tabel Rekapitulasi Per Pos */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Rekapitulasi Keuangan Per Pos (Pemasukan, Pengeluaran, Saldo & Outstanding)
            </h3>
            <p className="text-xs text-slate-500">
              Total seluruh saldo kas: <strong className="text-[#0F4C81]">{formatRupiah(financialSummary.saldoAkhir)}</strong>
            </p>
          </div>
          {isPengurus && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setReportScope('bulanan');
                  setReportMonthYm(parsePeriodeToMonthValue(selectedPeriode));
                  setShowReportModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-semibold"
              >
                <FileText className="w-3.5 h-3.5" /> Laporan Bulanan (Excel & PDF)
              </button>
              <button
                type="button"
                onClick={() => {
                  setReportScope('tahunan');
                  setReportYearStr(parsePeriodeToMonthValue(selectedPeriode).slice(0, 4));
                  setShowReportModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold"
              >
                <Printer className="w-3.5 h-3.5" /> Laporan Tahunan (Excel & PDF)
              </button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700 uppercase border-b border-slate-200">
                <th className="py-2.5 px-3.5">Nama Pos Keuangan</th>
                <th className="py-2.5 px-3.5 text-right">Tarif / KK</th>
                <th className="py-2.5 px-3.5 text-right">Pemasukan</th>
                <th className="py-2.5 px-3.5 text-right">Pengeluaran</th>
                <th className="py-2.5 px-3.5 text-right">Saldo Bersih</th>
                <th className="py-2.5 px-3.5 text-right">Outstanding</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {financialSummary.posBreakdown.map((pos) => (
                <tr key={pos.nama} className="hover:bg-slate-50">
                  <td className="py-2.5 px-3.5 font-bold text-slate-900">{pos.nama}</td>
                  <td className="py-2.5 px-3.5 text-right text-slate-600">
                    {pos.tarif > 0 ? formatRupiah(pos.tarif) : '-'}
                  </td>
                  <td className="py-2.5 px-3.5 text-right font-semibold text-emerald-700">
                    {formatRupiah(pos.pemasukan)}
                  </td>
                  <td className="py-2.5 px-3.5 text-right font-semibold text-red-600">
                    {formatRupiah(pos.pengeluaran)}
                  </td>
                  <td className="py-2.5 px-3.5 text-right font-extrabold text-[#0F4C81]">
                    {formatRupiah(pos.saldo)}
                  </td>
                  <td className="py-2.5 px-3.5 text-right font-semibold text-amber-700">
                    {pos.tarif > 0 ? formatRupiah(pos.outstanding) : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sub-Tabs & Form Input Pembayaran */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'status_iuran', label: 'Status Iuran Bulanan' },
              { id: 'matriks_tahunan', label: 'Matriks Iuran Tahunan' },
              { id: 'riwayat_bayar', label: 'Riwayat Pembayaran & Bukti' },
              { id: 'buku_kas', label: 'Buku Kas Umum' }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  subTab === t.id
                    ? 'bg-[#0F4C81] text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {(canManageFinance || isWarga) && (
            <button
              type="button"
              onClick={() => {
                if (showPaymentForm) {
                  resetPaymentForm();
                } else {
                  setEditingPaymentId(null);
                  setValidationError('');
                  setShowPaymentForm(true);
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-bold shrink-0"
            >
              <Plus className="w-4 h-4" />
              {showPaymentForm ? 'Tutup Form Bayar' : 'Input Pembayaran Iuran'}
            </button>
          )}
        </div>

        {/* Form Input Pembayaran */}
        {showPaymentForm && (
          <form onSubmit={handleSavePayment} className="p-5 border-b border-slate-200 bg-blue-50/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#0F4C81]">
                {editingPaymentId ? `Edit Data Pembayaran (${editingPaymentId})` : 'Formulir Pembayaran Iuran Bulanan Warga'}
              </h3>
              {!canManageFinance && (
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold">
                  Status otomatis: Menunggu Verifikasi Bendahara
                </span>
              )}
            </div>

            {(validationError || existingDuplicatePayment) && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-800 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Validasi Pembayaran Ganda!</p>
                  <p className="mt-0.5">
                    {validationError ||
                      `Rumah ${existingDuplicatePayment.noRumah} sudah memiliki pembayaran Iuran Bulanan periode ${existingDuplicatePayment.periode}.`}
                  </p>
                </div>
              </div>
            )}

            {!existingDuplicatePayment && unpaidPreviousPeriods.length > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-amber-900">Periode Pembayaran Sebelumnya Belum Dibayarkan!</p>
                    <p className="mt-0.5">
                      Rumah <strong>{formNoRumah}</strong> masih memiliki tunggakan:{' '}
                      <strong>{unpaidPreviousPeriods.map((m) => m.label).join(', ')}</strong>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormPeriodeMonth(unpaidPreviousPeriods[0].ym);
                    setValidationError('');
                  }}
                  className="px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0"
                >
                  Bayar {unpaidPreviousPeriods[0].label} Dulu
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nomer Rumah *</label>
                {isWarga && !canManageFinance ? (
                  <input
                    type="text"
                    readOnly
                    value={formNoRumah}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-100 text-sm font-semibold text-slate-700"
                  />
                ) : (
                  <>
                    <input
                      type="text"
                      list="daftar-rumah-rt06"
                      required
                      value={formNoRumah}
                      onChange={(e) => handleSelectRumahForm(e.target.value)}
                      placeholder="Pilih / ketik misal: C1 / 02"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                    />
                    <datalist id="daftar-rumah-rt06">
                      {wargaList.map((w) => (
                        <option key={w.id} value={w.noRumah}>
                          {w.noRumah} - {w.namaKK}
                        </option>
                      ))}
                    </datalist>
                  </>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Kepala Keluarga *</label>
                <input
                  type="text"
                  required
                  readOnly={isWarga && !canManageFinance}
                  value={formNamaKK}
                  onChange={(e) => setFormNamaKK(e.target.value)}
                  placeholder="Nama Kepala Keluarga"
                  className={`w-full px-3 py-2 rounded-lg border border-slate-300 text-sm ${
                    isWarga && !canManageFinance ? 'bg-slate-100 text-slate-700 font-semibold' : 'bg-white'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Periode Pembayaran *</label>
                <input
                  type="month"
                  required
                  value={formPeriodeMonth}
                  onChange={(e) => {
                    setFormPeriodeMonth(e.target.value);
                    setValidationError('');
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white font-semibold"
                />
                <p className="text-[11px] text-[#0F4C81] font-medium mt-1">
                  Periode: <strong>{formattedFormPeriode}</strong>
                </p>
              </div>

              <div className="sm:col-span-2 lg:col-span-3 p-4 rounded-xl bg-white border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800 uppercase">Rincian Otomatis Pos Iuran Bulanan</span>
                  <span className="text-xs font-extrabold text-[#047857] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Total Nominal Otomatis: {formatRupiah(formNominal)}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {RINCIAN_IURAN_BULANAN.map((pos) => (
                    <div key={pos.key} className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      <label className="block text-[10px] font-semibold text-slate-500 mb-1 truncate" title={pos.label}>
                        {pos.label}
                      </label>
                      <input
                        type="number"
                        min="0"
                        readOnly={!canManageFinance}
                        value={formRincian[pos.key]}
                        onChange={(e) =>
                          setFormRincian((prev) => ({
                            ...prev,
                            [pos.key]: Number(e.target.value) || 0
                          }))
                        }
                        className={`w-full px-2 py-1 rounded border border-slate-300 text-xs font-bold text-slate-900 ${
                          !canManageFinance ? 'bg-slate-100' : 'bg-white'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Bayar *</label>
                <input
                  type="date"
                  required
                  value={formTglBayar}
                  onChange={(e) => setFormTglBayar(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Metode Pembayaran *</label>
                <select
                  value={formMetode}
                  onChange={(e) => setFormMetode(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="Transfer Bank">Transfer Bank (BCA / Mandiri / BRI)</option>
                  <option value="QRIS / E-Wallet">QRIS / E-Wallet (GoPay / OVO / DANA)</option>
                  <option value="Tunai / Cash">Tunai / Cash</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Bukti Pembayaran</label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="block w-full max-w-sm text-xs text-slate-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-[#0F4C81]"
                  />
                  {formBuktiNama && (
                    <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      File: {formBuktiNama}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={resetPaymentForm}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-bold"
              >
                {editingPaymentId ? 'Simpan Perubahan Pembayaran' : 'Simpan Pembayaran Iuran'}
              </button>
            </div>
          </form>
        )}

        {/* TAB 1: STATUS IURAN BULANAN */}
        {subTab === 'status_iuran' && (
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Periode Bulan & Tahun
                  </label>
                  <input
                    type="month"
                    value={parsePeriodeToMonthValue(selectedPeriode)}
                    onChange={(e) => {
                      if (!e.target.value) return;
                      const label = formatMonthValueToPeriode(e.target.value);
                      if (!periodeList.some((p) => p.toLowerCase() === label.toLowerCase())) {
                        setPeriodeList((prev) => [...prev, label]);
                      }
                      setSelectedPeriode(label);
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-bold text-slate-900 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Filter Blok</label>
                  <select
                    value={filterBlok}
                    onChange={(e) => setFilterBlok(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 bg-white"
                  >
                    <option value="SEMUA">Semua Blok</option>
                    {(bloks|| []).map((b) => (
                      <option key={b} value={b}>
                        Blok {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Filter Status Bayar</label>
                  <select
                    value={filterStatusIuran}
                    onChange={(e) => setFilterStatusIuran(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 bg-white"
                  >
                    <option value="SEMUA">Semua Status</option>
                    <option value="LUNAS">LUNAS</option>
                    <option value="BELUM LUNAS">BELUM LUNAS</option>
                    <option value="MENUNGGU VERIFIKASI">MENUNGGU VERIFIKASI</option>
                  </select>
                </div>
              </div>

              {(isKetuaRT || isAdmin) && (
                <button
                  type="button"
                  onClick={handlePostBelumLunasKePengumuman}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shrink-0"
                >
                  <Megaphone className="w-4 h-4" />
                  Posting Belum Lunas ({selectedPeriode})
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] text-slate-500 font-semibold">Total Rumah Terdata</span>
                <p className="text-lg font-extrabold text-slate-900">{statusIuranRows.length} KK</p>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="text-[11px] text-emerald-700 font-semibold">Sudah Lunas ({selectedPeriode})</span>
                <p className="text-lg font-extrabold text-emerald-800">{totalLunasPeriode} KK</p>
              </div>
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200">
                <span className="text-[11px] text-red-700 font-semibold">Belum Lunas ({selectedPeriode})</span>
                <p className="text-lg font-extrabold text-red-700">{totalBelumLunasPeriode} KK</p>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 uppercase border-b border-slate-200">
                    <th className="py-3 px-4">No. Rumah</th>
                    <th className="py-3 px-4">Nama Kepala Keluarga</th>
                    <th className="py-3 px-4">Nominal Wajib</th>
                    <th className="py-3 px-4">Status ({selectedPeriode})</th>
                    <th className="py-3 px-4">Tgl Bayar & Metode</th>
                    <th className="py-3 px-4">Bukti & Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {statusIuranRows.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500">
                        Tidak ada data warga sesuai filter yang dipilih.
                      </td>
                    </tr>
                  ) : (
                    statusIuranRows.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">{row.noRumah}</td>
                        <td className="py-3 px-4 font-medium text-slate-800 whitespace-nowrap">{row.namaKK}</td>
                        <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                          {formatRupiah(row.iuranWajib || 50000)}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              row.statusBayar === 'LUNAS'
                                ? 'bg-emerald-100 text-emerald-800'
                                : row.statusBayar === 'MENUNGGU VERIFIKASI'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {row.statusBayar}
                          </span>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap text-slate-700">
                          {row.payment ? (
                            <div>
                              <div className="font-semibold">{row.payment.tglBayar}</div>
                              <div className="text-[11px] text-slate-500">{row.payment.metode}</div>
                            </div>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            {row.payment && (
                              <button
                                type="button"
                                onClick={() => setKwitansiModal(row.payment)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-50 text-[#047857] hover:bg-emerald-100 text-xs font-semibold"
                              >
                                <Printer className="w-3.5 h-3.5" /> Kwitansi
                              </button>
                            )}
                            {row.payment?.buktiNama && (
                              <button
                                type="button"
                                onClick={() => setPreviewBukti(row.payment)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 text-[#0F4C81] hover:bg-blue-100 text-xs font-semibold"
                              >
                                <Eye className="w-3.5 h-3.5" /> Bukti
                              </button>
                            )}
                            {row.statusBayar === 'BELUM LUNAS' &&
                              (canManageFinance || (isWarga && currentUser.noRumah === row.noRumah)) && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingPaymentId(null);
                                    setValidationError('');
                                    setFormNoRumah(row.noRumah);
                                    setFormNamaKK(row.namaKK);
                                    setFormPeriodeMonth(parsePeriodeToMonthValue(selectedPeriode));
                                    setShowPaymentForm(true);
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold"
                                >
                                  + Bayar
                                </button>
                              )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: MATRIKS IURAN TAHUNAN */}
        {subTab === 'matriks_tahunan' && (
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 flex-1">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Filter Tahun (Year Picker)</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min="2020"
                      max="2099"
                      step="1"
                      list="year-picker-options"
                      value={matriksTahun}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                        setMatriksTahun(val || '2026');
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-bold text-slate-900 bg-white"
                      aria-label="Pilih Tahun"
                    />
                    <datalist id="year-picker-options">
                      {tahunOptions.map((yr) => (
                        <option key={yr} value={yr} />
                      ))}
                    </datalist>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Filter Bulan</label>
                  <select
                    value={matriksBulanFilter}
                    onChange={(e) => setMatriksBulanFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 bg-white"
                  >
                    <option value="SEMUA">Semua Bulan (Jan - Des)</option>
                    {BULAN_INDO.map((b, i) => (
                      <option key={b} value={String(i + 1).padStart(2, '0')}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Filter Blok</label>
                  <select
                    value={matriksBlokFilter}
                    onChange={(e) => setMatriksBlokFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 bg-white"
                  >
                    <option value="SEMUA">Semua Blok</option>
                    {(bloks|| []).map((b) => (
                      <option key={b} value={b}>
                        Blok {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Cari Warga / Rumah</label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={matriksSearch}
                      onChange={(e) => setMatriksSearch(e.target.value)}
                      placeholder="No rumah / nama..."
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs bg-white px-3.5 py-2.5 rounded-lg border border-slate-200">
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                  <span className="w-3 h-3 rounded-xs bg-emerald-500 inline-block" /> Lunas
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800">
                  <span className="w-3 h-3 rounded-xs bg-amber-400 inline-block" /> Menunggu
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-red-700">
                  <span className="w-3 h-3 rounded-xs bg-red-100 border border-red-300 inline-block" /> Belum Bayar
                </span>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 uppercase border-b border-slate-200">
                    <th className="py-3 px-3 sticky left-0 bg-slate-100 z-10">No. Rumah</th>
                    <th className="py-3 px-3 min-w-[155px]">Nama Kepala Keluarga</th>
                    {matriksTahunanData.monthsToDisplay.map((m) => (
                      <th key={m.num} className="py-3 px-2 text-center min-w-[60px]">
                        {matriksBulanFilter === 'SEMUA' ? m.singkat : m.nama}
                      </th>
                    ))}
                    <th className="py-3 px-3 text-right whitespace-nowrap">Total Dibayar</th>
                    <th className="py-3 px-3 text-right whitespace-nowrap">Belum Dibayar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {matriksTahunanData.rows.length === 0 ? (
                    <tr>
                      <td colSpan={matriksTahunanData.monthsToDisplay.length + 4} className="py-8 text-center text-slate-500">
                        Tidak ada data warga sesuai filter.
                      </td>
                    </tr>
                  ) : (
                    matriksTahunanData.rows.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap sticky left-0 bg-white">
                          {row.noRumah}
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-800 whitespace-nowrap">{row.namaKK}</td>
                        {row.monthStatuses.map((ms) => {
                          const canQuickPay =
                            ms.status === 'BELUM' &&
                            (canManageFinance || (isWarga && currentUser.noRumah === row.noRumah));

                          return (
                            <td key={ms.num} className="py-2 px-1 text-center">
                              {ms.status === 'LUNAS' ? (
                                <button
                                  type="button"
                                  onClick={() => ms.payment && setDetailLunasModal(ms.payment)}
                                  className="w-full py-1.5 px-1 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10px] transition"
                                >
                                  LUNAS
                                </button>
                              ) : ms.status === 'MENUNGGU' ? (
                                <span className="block w-full py-1.5 px-1 rounded-md bg-amber-400 text-slate-900 font-bold text-[10px]">
                                  PROSES
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  disabled={!canQuickPay}
                                  onClick={() => {
                                    if (!canQuickPay) return;
                                    setEditingPaymentId(null);
                                    setValidationError('');
                                    setFormNoRumah(row.noRumah);
                                    setFormNamaKK(row.namaKK);
                                    setFormPeriodeMonth(ms.targetYm);
                                    setShowPaymentForm(true);
                                  }}
                                  className={`w-full py-1.5 px-1 rounded-md bg-red-50 border border-red-200 text-red-700 font-semibold text-[10px] ${
                                    canQuickPay ? 'hover:bg-red-100' : 'cursor-default'
                                  }`}
                                >
                                  BELUM
                                </button>
                              )}
                            </td>
                          );
                        })}
                        <td className="py-2.5 px-3 text-right font-extrabold text-emerald-700 whitespace-nowrap">
                          {formatRupiah(row.totalNominalDibayar)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-extrabold text-red-600 whitespace-nowrap">
                          {formatRupiah(row.totalNominalBelumDibayar)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
                {matriksTahunanData.rows.length > 0 && (
                  <tfoot>
                    <tr className="bg-slate-100 font-extrabold text-slate-900 border-t-2 border-slate-300">
                      <td
                        colSpan={matriksTahunanData.monthsToDisplay.length + 2}
                        className="py-3 px-3 text-right uppercase"
                      >
                        Total Keseluruhan ({matriksTahunanData.rows.length} Rumah):
                      </td>
                      <td className="py-3 px-3 text-right text-emerald-700 whitespace-nowrap">
                        {formatRupiah(matriksTahunanData.grandTotalDibayar)}
                      </td>
                      <td className="py-3 px-3 text-right text-red-600 whitespace-nowrap">
                        {formatRupiah(matriksTahunanData.grandTotalBelumDibayar)}
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: RIWAYAT PEMBAYARAN & BUKTI */}
        {subTab === 'riwayat_bayar' && (
          <div className="p-5 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchRiwayat}
                  onChange={(e) => setSearchRiwayat(e.target.value)}
                  placeholder="Cari no rumah / nama KK / ID..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="month"
                  value={filterRiwayatPeriode === 'SEMUA' ? '' : parsePeriodeToMonthValue(filterRiwayatPeriode)}
                  onChange={(e) => {
                    if (!e.target.value) {
                      setFilterRiwayatPeriode('SEMUA');
                    } else {
                      setFilterRiwayatPeriode(formatMonthValueToPeriode(e.target.value));
                    }
                  }}
                  aria-label="Filter Periode Bulan dan Tahun"
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                />
                {filterRiwayatPeriode !== 'SEMUA' && (
                  <button
                    type="button"
                    onClick={() => setFilterRiwayatPeriode('SEMUA')}
                    className="px-2.5 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-xs font-semibold text-slate-700"
                  >
                    Semua
                  </button>
                )}
              </div>
              <select
                value={filterRiwayatStatus}
                onChange={(e) => setFilterRiwayatStatus(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                <option value="SEMUA">Semua Status Verifikasi</option>
                <option value="Terverifikasi">Terverifikasi</option>
                <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
              </select>
              <select
                value={filterRiwayatMetode}
                onChange={(e) => setFilterRiwayatMetode(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                <option value="SEMUA">Semua Metode</option>
                <option value="Transfer Bank">Transfer Bank</option>
                <option value="QRIS / E-Wallet">QRIS / E-Wallet</option>
                <option value="Tunai / Cash">Tunai / Cash</option>
              </select>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 uppercase border-b border-slate-200">
                    <th className="py-3 px-4">ID Transaksi</th>
                    <th className="py-3 px-4">Rumah & Kepala Keluarga</th>
                    <th className="py-3 px-4">Tipe & Periode</th>
                    <th className="py-3 px-4 text-right">Nominal</th>
                    <th className="py-3 px-4">Tgl Bayar & Metode</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredRiwayatPayments.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-500">
                        Belum ada data riwayat pembayaran sesuai filter.
                      </td>
                    </tr>
                  ) : (
                    filteredRiwayatPayments.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-700 whitespace-nowrap">
                          {item.id}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="font-bold text-slate-900">{item.noRumah}</div>
                          <div className="text-xs text-slate-600">{item.namaKK}</div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className="px-2.5 py-1 rounded-md bg-blue-50 text-[#0F4C81] text-xs font-semibold">
                            {item.tipeTransaksi}
                          </span>
                          <div className="text-xs text-slate-600 mt-1 font-medium">{item.periode}</div>
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-slate-900 whitespace-nowrap">
                          {formatRupiah(item.nominal)}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="text-xs text-slate-700 font-medium">{item.tglBayar}</div>
                          <div className="text-[11px] text-slate-500">{item.metode}</div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              item.statusVerifikasi === 'Terverifikasi'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {item.statusVerifikasi}
                          </span>
                          <div className="text-[11px] text-slate-400 mt-0.5">Oleh: {item.diinputOleh}</div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setKwitansiModal(item)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-50 text-[#047857] hover:bg-emerald-100 text-xs font-semibold"
                            >
                              <Printer className="w-3.5 h-3.5" /> Kwitansi
                            </button>

                            {item.buktiNama && (
                              <button
                                type="button"
                                onClick={() => setPreviewBukti(item)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 text-[#0F4C81] hover:bg-blue-100 text-xs font-semibold"
                              >
                                <Eye className="w-3.5 h-3.5" /> Bukti
                              </button>
                            )}

                            {canManageFinance && (
                              <>
                                {item.statusVerifikasi === 'Menunggu Verifikasi' && (
                                  <button
                                    type="button"
                                    onClick={() => handleVerifyPayment(item.id)}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-semibold"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Setujui
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleEditPayment(item)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-semibold"
                                >
                                  <Edit3 className="w-3.5 h-3.5" /> Edit
                                </button>
                                {confirmDeleteId === item.id ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => handleDeletePayment(item.id)}
                                      className="px-2 py-1 rounded bg-red-600 text-white text-xs font-bold"
                                    >
                                      Ya
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="px-2 py-1 rounded bg-slate-200 text-slate-700 text-xs"
                                    >
                                      Batal
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(item.id)}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: BUKU KAS UMUM */}
        {subTab === 'buku_kas' && (
          <div className="p-5 sm:p-6 space-y-5">
            {canManageFinance && (
              <form onSubmit={handleSaveKasLainnya} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-[#0F4C81] uppercase">
                    {editingKasId ? 'Edit Transaksi Buku Kas Umum' : 'Catat Kas Baru (Debet / Credit)'}
                  </h4>
                  <span className="text-[11px] text-slate-500">
                    Debet = Pemasukan Kas • Credit = Pengeluaran Kas (Biaya / Aset)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal *</label>
                    <input
                      type="date"
                      required
                      value={kasTanggal}
                      onChange={(e) => setKasTanggal(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Tipe Transaksi *</label>
                    <select
                      value={kasTipe}
                      onChange={(e) => setKasTipe(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                    >
                      <option value="debet">Debet (Pemasukan +)</option>
                      <option value="credit">Credit (Pengeluaran -)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori Pos *</label>
                    <select
                      value={kasKategori}
                      onChange={(e) => setKasKategori(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                    >
                      {POS_KATEGORI_LIST.map((pos) => (
                        <option key={pos} value={pos}>
                          {pos}
                        </option>
                      ))}
                    </select>
                  </div>

                  {kasTipe === 'credit' && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Pengeluaran *</label>
                      <select
                        value={kasJenisPengeluaran}
                        onChange={(e) => setKasJenisPengeluaran(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                      >
                        <option value="Biaya Operasional / Rutin">Biaya Operasional / Rutin</option>
                        <option value="Pembelian Aset / Inventaris">Pembelian Aset / Inventaris</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Nominal (Rp) *</label>
                    <input
                      type="number"
                      required
                      min="1000"
                      value={kasNominal}
                      onChange={(e) => setKasNominal(e.target.value)}
                      placeholder="Contoh: 150000"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                  <div
                    className={
                      kasTipe === 'credit' && kasJenisPengeluaran === 'Pembelian Aset / Inventaris' && !editingKasId
                        ? 'sm:col-span-1'
                        : 'sm:col-span-2'
                    }
                  >
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Keterangan Transaksi *</label>
                    <input
                      type="text"
                      required
                      value={kasKeterangan}
                      onChange={(e) => setKasKeterangan(e.target.value)}
                      placeholder="Contoh: Pembelian lampu jalan gang C2"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                    />
                  </div>

                  {kasTipe === 'credit' && kasJenisPengeluaran === 'Pembelian Aset / Inventaris' && !editingKasId && (
                    <div className="sm:col-span-1 grid grid-cols-3 gap-2">
                      <div className="col-span-2">
                        <label className="block text-xs font-semibold text-[#047857] mb-1">Nama Aset</label>
                        <input
                          type="text"
                          value={kasAsetNama}
                          onChange={(e) => setKasAsetNama(e.target.value)}
                          placeholder="Opsional: nama barang"
                          className="w-full px-2.5 py-2 rounded-lg border border-emerald-300 text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#047857] mb-1">Unit</label>
                        <input
                          type="number"
                          min="1"
                          value={kasAsetJumlah}
                          onChange={(e) => setKasAsetJumlah(e.target.value)}
                          className="w-full px-2.5 py-2 rounded-lg border border-emerald-300 text-xs bg-white"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2 justify-end">
                    {editingKasId && (
                      <button
                        type="button"
                        onClick={resetKasForm}
                        className="py-2 px-3.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-600"
                      >
                        Batal
                      </button>
                    )}
                    <button
                      type="submit"
                      className="py-2 px-5 rounded-lg bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold"
                    >
                      {editingKasId ? 'Simpan Perubahan' : '+ Catat ke Buku Kas'}
                    </button>
                  </div>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchKas}
                  onChange={(e) => setSearchKas(e.target.value)}
                  placeholder="Cari transaksi / no rumah..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <select
                value={filterKasTipe}
                onChange={(e) => setFilterKasTipe(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                <option value="SEMUA">Semua Transaksi (Debet & Credit)</option>
                <option value="debet">Debet (Pemasukan +)</option>
                <option value="credit">Credit (Pengeluaran -)</option>
              </select>
              <select
                value={filterKasKategori}
                onChange={(e) => setFilterKasKategori(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                <option value="SEMUA">Semua Kategori Pos</option>
                {POS_KATEGORI_LIST.map((pos) => (
                  <option key={pos} value={pos}>
                    {pos}
                  </option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <input
                  type="month"
                  value={filterKasBulan}
                  onChange={(e) => setFilterKasBulan(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
                {filterKasBulan && (
                  <button
                    type="button"
                    onClick={() => setFilterKasBulan('')}
                    className="px-2.5 py-2 rounded-lg bg-slate-200 text-xs font-semibold text-slate-700"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 uppercase border-b border-slate-200">
                    <th className="py-3 px-3.5">Tanggal</th>
                    <th className="py-3 px-3.5">Uraian Transaksi</th>
                    <th className="py-3 px-3.5">Kategori Pos</th>
                    <th className="py-3 px-3.5 text-right text-emerald-800">Debet (Masuk)</th>
                    <th className="py-3 px-3.5 text-right text-red-700">Credit (Keluar)</th>
                    <th className="py-3 px-3.5 text-right">Saldo Berjalan</th>
                    {canManageFinance && <th className="py-3 px-3.5 text-right">Aksi</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {bukuKasTransactions.length === 0 ? (
                    <tr>
                      <td colSpan={canManageFinance ? 7 : 6} className="py-8 text-center text-slate-500">
                        Tidak ada transaksi kas yang sesuai dengan filter.
                      </td>
                    </tr>
                  ) : (
                    bukuKasTransactions.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50">
                        <td className="py-3 px-3.5 text-slate-600 whitespace-nowrap font-medium">
                          <div>{row.tanggal}</div>
                          <div className="font-mono text-[10px] text-slate-400">{row.id}</div>
                        </td>
                        <td className="py-3 px-3.5 font-medium text-slate-800">
                          <div>{row.keterangan}</div>
                          {row.jenisPengeluaran && (
                            <span className="inline-block mt-0.5 px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-semibold border border-amber-200">
                              {row.jenisPengeluaran}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                            {row.kategori}
                          </span>
                        </td>
                        <td className="py-3 px-3.5 text-right font-bold text-emerald-700 whitespace-nowrap">
                          {row.debet > 0 ? `+ ${formatRupiah(row.debet)}` : '-'}
                        </td>
                        <td className="py-3 px-3.5 text-right font-bold text-red-600 whitespace-nowrap">
                          {row.credit > 0 ? `- ${formatRupiah(row.credit)}` : '-'}
                        </td>
                        <td className="py-3 px-3.5 text-right font-extrabold text-[#0F4C81] whitespace-nowrap">
                          {formatRupiah(row.saldoBerjalan)}
                        </td>
                        {canManageFinance && (
                          <td className="py-3 px-3.5 text-right whitespace-nowrap">
                            {row.source === 'kas' ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleEditKas(row.rawKas)}
                                  className="px-2 py-1 rounded bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-semibold"
                                >
                                  Edit
                                </button>
                                {confirmDeleteKasId === row.id ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteKas(row.id)}
                                      className="px-2 py-1 rounded bg-red-600 text-white text-xs font-bold"
                                    >
                                      Ya
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteKasId(null)}
                                      className="px-2 py-1 rounded bg-slate-200 text-slate-700 text-xs"
                                    >
                                      Batal
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteKasId(row.id)}
                                    className="px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold"
                                  >
                                    Hapus
                                  </button>
                                )}
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setKwitansiModal(row.rawIuran)}
                                className="px-2 py-1 rounded bg-emerald-50 text-[#047857] hover:bg-emerald-100 text-xs font-semibold"
                              >
                                Kwitansi
                              </button>
                            )}
                          </td>
                        )}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Modal Detail Pembayaran dari Matriks Tahunan */}
      {detailLunasModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Detail Pos Pembayaran ({detailLunasModal.periode})</h4>
                <p className="text-xs text-slate-500">
                  Rumah {detailLunasModal.noRumah} • {detailLunasModal.namaKK}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailLunasModal(null)}
                className="p-1 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5 text-xs">
              {RINCIAN_IURAN_BULANAN.map((pos) => {
                const nilai = detailLunasModal.rincian?.[pos.key] ?? pos.nominal;
                return (
                  <div key={pos.key} className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-600">{pos.label}</span>
                    <span className="font-bold text-slate-900">{formatRupiah(nilai)}</span>
                  </div>
                );
              })}
              <div className="flex justify-between pt-2 text-sm font-extrabold text-[#047857]">
                <span>Total Dibayar</span>
                <span>{formatRupiah(detailLunasModal.nominal)}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  const target = detailLunasModal;
                  setDetailLunasModal(null);
                  setKwitansiModal(target);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#047857] text-white text-xs font-semibold"
              >
                <Printer className="w-3.5 h-3.5" /> Buka Kwitansi
              </button>
              <button
                type="button"
                onClick={() => setDetailLunasModal(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Kwitansi Pembayaran Resmi (PDF & Kirim WA) */}
      {kwitansiModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 space-y-4">
            <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F4C81]">
                  Pengurus RT. 06 / RW. 016 • Perumahan Griya Family 4
                </p>
                <h4 className="text-base font-extrabold uppercase text-slate-900 mt-0.5">
                  KWITANSI PEMBAYARAN IURAN WARGA
                </h4>
                <p className="text-[11px] text-slate-500 font-mono">No. Kwitansi: {kwitansiModal.id}</p>
              </div>
              <button type="button" onClick={() => setKwitansiModal(null)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div>
                <span className="text-slate-500 block">Telah Diterima Dari:</span>
                <strong className="text-slate-900">{kwitansiModal.namaKK}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Blok / No. Rumah:</span>
                <strong className="text-slate-900">{kwitansiModal.noRumah}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Periode Pembayaran:</span>
                <strong className="text-[#0F4C81]">{kwitansiModal.periode}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Tanggal & Metode:</span>
                <strong className="text-slate-900">
                  {kwitansiModal.tglBayar} ({kwitansiModal.metode})
                </strong>
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <p className="font-bold text-slate-800 uppercase mb-1">Rincian Alokasi Pos:</p>
              {RINCIAN_IURAN_BULANAN.map((pos) => {
                const val = kwitansiModal.rincian?.[pos.key] ?? pos.nominal;
                return (
                  <div key={pos.key} className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-600">{pos.label}</span>
                    <span className="font-semibold text-slate-900">{formatRupiah(val)}</span>
                  </div>
                );
              })}
              <div className="flex justify-between pt-2 text-sm font-extrabold text-slate-900">
                <span>TOTAL DITERIMA</span>
                <span className="text-[#047857]">{formatRupiah(kwitansiModal.nominal)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 text-xs">
              <span
                className={`px-3 py-1 rounded-full font-bold ${
                  kwitansiModal.statusVerifikasi === 'Terverifikasi'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                Status: {kwitansiModal.statusVerifikasi === 'Terverifikasi' ? 'LUNAS / SAH' : 'MENUNGGU VERIFIKASI'}
              </span>
              <div className="text-right">
                <p className="text-[11px] text-slate-500">Bendahara RT. 06</p>
                <p className="font-bold text-slate-800 mt-4">Ibu Siti Aminah, S.E.</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setKwitansiModal(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => handleSendKwitansiWA(kwitansiModal)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#047857] hover:bg-emerald-700 text-white text-xs font-semibold"
              >
                <Phone className="w-3.5 h-3.5" /> Kirim WA ke Warga
              </button>
              <button
                type="button"
                onClick={() => handlePrintKwitansiPDF(kwitansiModal)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold"
              >
                <Printer className="w-3.5 h-3.5" /> Cetak / Simpan PDF Kwitansi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Laporan Keuangan Bulanan & Tahunan (Excel & PDF) */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full p-6 sm:p-7 border border-slate-200 space-y-5 max-h-[92vh] overflow-y-auto">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b-2 border-slate-900 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F4C81]">
                  Pengurus RT. 06 / RW. 016 • Perumahan Griya Family 4
                </p>
                <p className="text-[10px] text-slate-500">
                  Desa Sarimukti, Kec. Cibitung, Kab. Bekasi, Provinsi Jawa Barat 17520
                </p>
                <h4 className="text-base sm:text-lg font-extrabold uppercase text-slate-900 mt-1">
                  LAPORAN KEUANGAN {laporanKeuanganData.periodeTitle.toUpperCase()}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 self-end sm:self-start"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Jenis Laporan & Periode */}
            <div className="flex flex-wrap items-end justify-between gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Jenis Laporan</label>
                  <select
                    value={reportScope}
                    onChange={(e) => setReportScope(e.target.value)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                  >
                    <option value="bulanan">Laporan Bulanan</option>
                    <option value="tahunan">Laporan Tahunan</option>
                  </select>
                </div>

                {reportScope === 'bulanan' ? (
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Pilih Bulan & Tahun</label>
                    <input
                      type="month"
                      value={reportMonthYm}
                      onChange={(e) => e.target.value && setReportMonthYm(e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Pilih Tahun</label>
                    <select
                      value={reportYearStr}
                      onChange={(e) => setReportYearStr(e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                    >
                      {tahunOptions.map((yr) => (
                        <option key={yr} value={yr}>
                          Tahun {yr}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExportExcelLaporan}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#047857] hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5" /> Unduh Excel (.CSV)
                </button>
                <button
                  type="button"
                  onClick={handlePrintLaporanPDF}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-bold"
                >
                  <Printer className="w-3.5 h-3.5" /> Cetak / Simpan PDF
                </button>
              </div>
            </div>

            {/* Tabel Ringkasan Saldo & Arus Kas Per Kelompok Pos */}
            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase text-slate-800">
                Rekapitulasi Saldo & Mutasi Kas ({laporanKeuanganData.periodeTitle})
              </h5>
              <div className="overflow-x-auto border border-slate-300 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 border-b border-slate-300 uppercase">
                      <th className="py-2.5 px-3">Pos Keuangan</th>
                      <th className="py-2.5 px-3 text-right">Saldo Sebelumnya</th>
                      <th className="py-2.5 px-3 text-right">Pemasukan</th>
                      <th className="py-2.5 px-3 text-right">Pengeluaran</th>
                      <th className="py-2.5 px-3 text-right">Saldo Akhir</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="py-2 px-3 font-bold text-slate-900">1. Kas RT. 06</td>
                      <td className="py-2 px-3 text-right">{formatRupiah(laporanKeuanganData.kasRT.saldoSebelumnya)}</td>
                      <td className="py-2 px-3 text-right text-emerald-700 font-semibold">
                        {formatRupiah(laporanKeuanganData.kasRT.pemasukan)}
                      </td>
                      <td className="py-2 px-3 text-right text-red-600 font-semibold">
                        {formatRupiah(laporanKeuanganData.kasRT.pengeluaran)}
                      </td>
                      <td className="py-2 px-3 text-right font-extrabold text-[#0F4C81]">
                        {formatRupiah(laporanKeuanganData.kasRT.saldoAkhir)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-bold text-slate-900">2. Kas PJU (Penerangan Jalan Umum)</td>
                      <td className="py-2 px-3 text-right">{formatRupiah(laporanKeuanganData.kasPJU.saldoSebelumnya)}</td>
                      <td className="py-2 px-3 text-right text-emerald-700 font-semibold">
                        {formatRupiah(laporanKeuanganData.kasPJU.pemasukan)}
                      </td>
                      <td className="py-2 px-3 text-right text-red-600 font-semibold">
                        {formatRupiah(laporanKeuanganData.kasPJU.pengeluaran)}
                      </td>
                      <td className="py-2 px-3 text-right font-extrabold text-[#0F4C81]">
                        {formatRupiah(laporanKeuanganData.kasPJU.saldoAkhir)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-bold text-slate-900">3. Dana Kematian RT</td>
                      <td className="py-2 px-3 text-right">
                        {formatRupiah(laporanKeuanganData.danaKematianRT.saldoSebelumnya)}
                      </td>
                      <td className="py-2 px-3 text-right text-emerald-700 font-semibold">
                        {formatRupiah(laporanKeuanganData.danaKematianRT.pemasukan)}
                      </td>
                      <td className="py-2 px-3 text-right text-red-600 font-semibold">
                        {formatRupiah(laporanKeuanganData.danaKematianRT.pengeluaran)}
                      </td>
                      <td className="py-2 px-3 text-right font-extrabold text-[#0F4C81]">
                        {formatRupiah(laporanKeuanganData.danaKematianRT.saldoAkhir)}
                      </td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td colSpan={5} className="py-2 px-3 font-extrabold text-slate-800 uppercase">
                        4. Setoran Rutin RW
                      </td>
                    </tr>
                    {laporanKeuanganData.rwItems.map((rw) => (
                      <tr key={rw.nama}>
                        <td className="py-1.5 px-3 pl-6 text-slate-700">• {rw.nama}</td>
                        <td className="py-1.5 px-3 text-right">{formatRupiah(rw.saldoSebelumnya)}</td>
                        <td className="py-1.5 px-3 text-right text-emerald-700">{formatRupiah(rw.pemasukan)}</td>
                        <td className="py-1.5 px-3 text-right text-red-600">{formatRupiah(rw.pengeluaran)}</td>
                        <td className="py-1.5 px-3 text-right font-bold">{formatRupiah(rw.saldoAkhir)}</td>
                      </tr>
                    ))}
                    <tr className="bg-blue-50/70 font-bold text-[#0F4C81]">
                      <td className="py-2 px-3">Subtotal Setoran Rutin RW</td>
                      <td className="py-2 px-3 text-right">
                        {formatRupiah(laporanKeuanganData.totalSetoranRW.saldoSebelumnya)}
                      </td>
                      <td className="py-2 px-3 text-right">
                        {formatRupiah(laporanKeuanganData.totalSetoranRW.pemasukan)}
                      </td>
                      <td className="py-2 px-3 text-right">
                        {formatRupiah(laporanKeuanganData.totalSetoranRW.pengeluaran)}
                      </td>
                      <td className="py-2 px-3 text-right">
                        {formatRupiah(laporanKeuanganData.totalSetoranRW.saldoAkhir)}
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr className="bg-emerald-50 font-extrabold text-slate-900 border-t-2 border-slate-300">
                      <td className="py-2.5 px-3 uppercase">Total Seluruh Saldo Kas</td>
                      <td className="py-2.5 px-3 text-right">
                        {formatRupiah(laporanKeuanganData.grandTotal.saldoSebelumnya)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-emerald-700">
                        {formatRupiah(laporanKeuanganData.grandTotal.pemasukan)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-red-600">
                        {formatRupiah(laporanKeuanganData.grandTotal.pengeluaran)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-[#047857]">
                        {formatRupiah(laporanKeuanganData.grandTotal.saldoAkhir)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-3 text-center text-xs">
              <div>
                <p className="text-slate-500">Mengetahui,</p>
                <p className="font-bold text-slate-800">Ketua RT. 06 / RW. 016</p>
                <p className="font-bold underline text-slate-900 mt-10">Bpk. H. Ahmad Fauzi</p>
              </div>
              <div>
                <p className="text-slate-500">Cibitung, {new Date().toISOString().split('T')[0]}</p>
                <p className="font-bold text-slate-800">Bendahara RT. 06</p>
                <p className="font-bold underline text-slate-900 mt-10">Ibu Siti Aminah, S.E.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Preview Bukti */}
      {previewBukti && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Bukti Pembayaran ({previewBukti.id})</h4>
                <p className="text-xs text-slate-500">
                  {previewBukti.noRumah} • {previewBukti.namaKK} • {previewBukti.periode}
                </p>
              </div>
              <button type="button" onClick={() => setPreviewBukti(null)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            {previewBukti.buktiData && previewBukti.buktiData.startsWith('data:image') ? (
              <img
                src={previewBukti.buktiData}
                alt="Bukti Pembayaran"
                className="w-full max-h-72 object-contain rounded-xl border border-slate-200 bg-slate-50"
              />
            ) : (
              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
                <FileText className="w-10 h-10 text-[#0F4C81] mx-auto" />
                <p className="text-xs font-bold text-slate-800">{previewBukti.buktiNama || 'Lampiran Tersimpan'}</p>
                <p className="text-[11px] text-slate-500">
                  Nominal: {formatRupiah(previewBukti.nominal)} • Metode: {previewBukti.metode}
                </p>
              </div>
            )}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPreviewBukti(null)}
                className="px-4 py-2 rounded-lg bg-[#0F4C81] text-white text-xs font-semibold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DatabaseWargaView({
  wargaList,
  setWargaList,
  onTambahWargaCloud,
  bloks,
  setBloks,
  isAdmin,
  showNotification
}) {
  const [newBlokName, setNewBlokName] = useState('');
  const [formWarga, setFormWarga] = useState({
    noRumah: '',
    blok: bloks[0] || 'C1',
    namaKK: '',
    statusHuni: 'Tetap',
    iuranWajib: 50000
  });
  const [editingId, setEditingId] = useState(null);
  const [showBulkPaste, setShowBulkPaste] = useState(false);
  const [bulkText, setBulkText] = useState('');

  const handleAddBlok = (e) => {
    e.preventDefault();
    const clean = newBlokName.trim().toUpperCase();
    if (!clean) return;
    if (bloks.includes(clean)) {
      showNotification(`Blok ${clean} sudah ada.`, 'info');
      return;
    }
    setBloks([...bloks, clean]);
    setFormWarga((prev) => ({ ...prev, blok: clean }));
    setNewBlokName('');
    showNotification(`Blok ${clean} ditambahkan.`);
  };

  const handleDeleteBlok = (blokTarget) => {
    if (bloks.length <= 1) {
      showNotification('Minimal harus ada 1 blok tersisa.', 'error');
      return;
    }
    const remaining = bloks.filter((b) => b !== blokTarget);
    setBloks(remaining);
    if (formWarga.blok === blokTarget) {
      setFormWarga((prev) => ({ ...prev, blok: remaining[0] }));
    }
    showNotification(`Blok ${blokTarget} dihapus.`, 'info');
  };

  const handleSaveWarga = async (e) => {
    e.preventDefault();
    if (!formWarga.noRumah.trim() || !formWarga.namaKK.trim()) return;
    if (editingId) {
      const updatedWarga = {
        id: editingId,
        noRumah: formWarga.noRumah.trim(),
        blok: formWarga.blok,
        namaKK: formWarga.namaKK.trim(),
        statusHuni: formWarga.statusHuni,
        iuranWajib: Number(formWarga.iuranWajib) || 50000
      };
      setWargaList((prev) => prev.map((w) => (w.id === editingId ? updatedWarga : w)));
      setEditingId(null);
      showNotification('Data warga berhasil diperbarui.');
    } else {
      const wargaBaru = {
        id: `w-${Date.now()}`,
        noRumah: formWarga.noRumah.trim(),
        blok: formWarga.blok,
        namaKK: formWarga.namaKK.trim(),
        statusHuni: formWarga.statusHuni,
        iuranWajib: Number(formWarga.iuranWajib) || 50000
      };
      if (typeof onTambahWargaCloud === 'function') {
        await onTambahWargaCloud(wargaBaru);
      } else {
        setWargaList((prev) => [...prev, wargaBaru]);
      }
      showNotification('Warga baru ditambahkan ke database.');
    }
    setFormWarga({
      noRumah: '',
      blok: bloks[0] || 'C1',
      namaKK: '',
      statusHuni: 'Tetap',
      iuranWajib: 50000
    });
  };

  const handleBulkImport = (e) => {
    e.preventDefault();
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const imported = [];
    const addedBloks = new Set(bloks);

    lines.forEach((line, idx) => {
      const cols = line.includes('\t') ? line.split('\t') : line.split(',');
      const noRumah = (cols[0] || '').trim();
      const namaKK = (cols[1] || '').trim();
      const blokRaw = (cols[2] || noRumah.split('/')[0] || bloks[0] || 'C1').trim().toUpperCase();
      const statusHuni = (cols[3] || 'Tetap').trim();
      const iuranWajib = Number((cols[4] || '50000').replace(/[^0-9]/g, '')) || 50000;

      if (noRumah && namaKK) {
        if (!addedBloks.has(blokRaw)) addedBloks.add(blokRaw);
        imported.push({
          id: `w-imp-${Date.now()}-${idx}`,
          noRumah,
          blok: blokRaw,
          namaKK,
          statusHuni: statusHuni || 'Tetap',
          iuranWajib
        });
      }
    });

    if (imported.length > 0) {
      setBloks(Array.from(addedBloks));
      setWargaList((prev) => [...prev, ...imported]);
      setBulkText('');
      setShowBulkPaste(false);
      showNotification(`${imported.length} data warga berhasil diimport dari Excel.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">Kelola Blok & Import Data Excel</h2>
            <p className="text-xs text-slate-500">Total warga terdaftar: {wargaList.length} KK</p>
          </div>
          <button
            type="button"
            onClick={() => setShowBulkPaste((prev) => !prev)}
            className="px-4 py-2 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-bold"
          >
            {showBulkPaste ? 'Tutup Tempel Excel' : 'Tempel Data Excel (Sekaligus)'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {bloks.map((b) => (
            <span
              key={b}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0F4C81] text-xs font-bold border border-blue-200"
            >
              Blok {b}
              {isAdmin && bloks.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleDeleteBlok(b)}
                  className="text-red-600 hover:text-red-800 ml-1"
                  title={`Hapus Blok ${b}`}
                >
                  ×
                </button>
              )}
            </span>
          ))}
          <form onSubmit={handleAddBlok} className="inline-flex items-center gap-1.5">
            <input
              type="text"
              value={newBlokName}
              onChange={(e) => setNewBlokName(e.target.value)}
              placeholder="Blok baru (mis. C4)"
              className="px-2.5 py-1 rounded-lg border border-slate-300 text-xs"
            />
            <button type="submit" className="px-3 py-1 rounded-lg bg-[#0F4C81] text-white text-xs font-bold">
              + Blok
            </button>
          </form>
        </div>

        {showBulkPaste && (
          <form onSubmit={handleBulkImport} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <p className="text-xs font-bold text-slate-800">
              Tempel baris dari Excel (format: No. Rumah [Tab/Koma] Nama KK [Tab/Koma] Blok [Tab/Koma] Status [Tab/Koma] Iuran)
            </p>
            <textarea
              rows={4}
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              placeholder={'C3 / 05\tBpk. Anton\tC3\tTetap\t50000\nC3 / 06\tIbu Dewi\tC3\tKontrak\t50000'}
              className="w-full p-3 rounded-lg border border-slate-300 text-xs font-mono bg-white"
            />
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#047857] text-white text-xs font-bold">
              Proses Import Warga
            </button>
          </form>
        )}

        <form onSubmit={handleSaveWarga} className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2 border-t border-slate-200 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">No. Rumah *</label>
            <input
              type="text"
              required
              value={formWarga.noRumah}
              onChange={(e) => setFormWarga({ ...formWarga, noRumah: e.target.value })}
              placeholder="C1 / 05"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Kepala Keluarga *</label>
            <input
              type="text"
              required
              value={formWarga.namaKK}
              onChange={(e) => setFormWarga({ ...formWarga, namaKK: e.target.value })}
              placeholder="Nama KK"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Blok</label>
            <select
              value={formWarga.blok}
              onChange={(e) => setFormWarga({ ...formWarga, blok: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
            >
              {bloks.map((b) => (
                <option key={b} value={b}>
                  Blok {b}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Status Huni</label>
            <select
              value={formWarga.statusHuni}
              onChange={(e) => setFormWarga({ ...formWarga, statusHuni: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
            >
              <option value="Tetap">Tetap</option>
              <option value="Kontrak">Kontrak</option>
            </select>
          </div>
          <button type="submit" className="py-2 px-4 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-bold">
            {editingId ? 'Simpan Warga' : '+ Tambah Warga'}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700 uppercase border-b border-slate-200">
                <th className="py-3 px-4">No. Rumah</th>
                <th className="py-3 px-4">Blok</th>
                <th className="py-3 px-4">Nama Kepala Keluarga</th>
                <th className="py-3 px-4">Status Huni</th>
                <th className="py-3 px-4 text-right">Iuran Wajib</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {wargaList.map((w) => (
                <tr key={w.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{w.noRumah}</td>
                  <td className="py-3 px-4">Blok {w.blok}</td>
                  <td className="py-3 px-4 font-medium text-slate-800">{w.namaKK}</td>
                  <td className="py-3 px-4">{w.statusHuni}</td>
                  <td className="py-3 px-4 text-right font-bold">{formatRupiah(w.iuranWajib || 50000)}</td>
                  <td className="py-3 px-4 text-right space-x-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(w.id);
                        setFormWarga({
                          noRumah: w.noRumah,
                          blok: w.blok,
                          namaKK: w.namaKK,
                          statusHuni: w.statusHuni,
                          iuranWajib: w.iuranWajib || 50000
                        });
                      }}
                      className="px-2 py-1 rounded bg-amber-50 text-amber-700 font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWargaList((prev) => prev.filter((item) => item.id !== w.id));
                        showNotification('Data warga dihapus.', 'info');
                      }}
                      className="px-2 py-1 rounded bg-red-50 text-red-600 font-semibold"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// KELOLA AKUN WARGA (KETUA RT & ADMIN)
// ============================================================================
function KelolaAkunWargaView({ wargaList, currentUser, showNotification }) {
  const [accounts, setAccounts] = useState([]);
  const [selectedRumah, setSelectedRumah] = useState(wargaList[0]?.noRumah || '');
  const [username, setUsername] = useState('');
  const [pin, setPin] = useState('');
  const [role, setRole] = useState('warga');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadAccounts = async () => {
    setLoading(true);
    try {
      const result = await managePortalAccounts({ action: 'list_accounts' });
      setAccounts(result.accounts || []);
    } catch (error) {
      showNotification(error.message || 'Gagal memuat akun dari server.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAccounts(); }, []);

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    const warga = wargaList.find((w) => w.noRumah === selectedRumah);
    if (!warga || !username.trim() || !pin.trim()) return;
    setSaving(true);
    try {
      await managePortalAccounts({
        action: 'create_account',
        username: username.trim().toLowerCase(),
        pin: pin.trim(),
        role,
        noRumah: role === 'warga' ? warga.noRumah : null,
        fullName: role === 'warga' ? warga.namaKK : fullName.trim(),
      });
      setUsername('');
      setPin('');
      setFullName('');
      await loadAccounts();
      showNotification(`Akun untuk ${warga.noRumah} berhasil dibuat.`);
    } catch (error) {
      showNotification(error.message || 'Gagal membuat akun.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleAccount = async (account) => {
    try {
      await managePortalAccounts({ action: 'set_active', id: account.id, active: !account.active });
      await loadAccounts();
      showNotification(`Status akun ${account.username} berhasil diperbarui.`);
    } catch (error) {
      showNotification(error.message || 'Gagal memperbarui status akun.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900">Buat Akun Login</h2>
        <p className="text-xs text-slate-500">PIN minimal 8 digit. PIN hanya dikirim ke Supabase Auth untuk diproses dan tidak disimpan di tabel Portal RT.</p>
        <form onSubmit={handleCreateAccount} className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Pilih Rumah / Kepala Keluarga</label>
            <select disabled={role !== 'warga'} value={selectedRumah} onChange={(e) => setSelectedRumah(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white">
              {wargaList.map((w) => <option key={w.id} value={w.noRumah}>{w.noRumah} - {w.namaKK}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Akun</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white">
              <option value="warga">Warga</option>
              {currentUser?.role === 'admin' && <><option value="ketua_rt">Ketua RT</option><option value="bendahara">Bendahara</option><option value="admin">Admin</option></>}
            </select>
          </div>
          {role !== 'warga' && <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Pengurus *</label>
            <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Nama lengkap" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs" />
          </div>}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Username Login *</label>
            <input type="text" required minLength={3} maxLength={32} value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Contoh: c103" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">PIN Baru (8–12 digit) *</label>
            <input type="password" required minLength={8} maxLength={12} pattern="[0-9]{8,12}" inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN 8–12 digit" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs" />
          </div>
          <button type="submit" disabled={saving} className="py-2 px-4 rounded-xl bg-[#047857] hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold">{saving ? 'Menyimpan...' : '+ Buat Akun'}</button>
        </form>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead><tr className="bg-slate-100 text-slate-700 uppercase border-b border-slate-200">
              <th className="py-3 px-4">No. Rumah</th><th className="py-3 px-4">Nama</th><th className="py-3 px-4">Username</th><th className="py-3 px-4">Peran</th><th className="py-3 px-4">Status</th><th className="py-3 px-4 text-right">Aksi</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? <tr><td colSpan="6" className="py-5 px-4 text-center text-slate-500">Memuat akun...</td></tr> : accounts.map((account) => (
                <tr key={account.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{account.no_rumah || '-'}</td>
                  <td className="py-3 px-4">{account.full_name}</td>
                  <td className="py-3 px-4 font-mono font-bold text-[#0F4C81]">{account.username}</td>
                  <td className="py-3 px-4">{account.role}</td>
                  <td className="py-3 px-4"><span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${account.active ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'}`}>{account.active ? 'Aktif' : 'Nonaktif'}</span></td>
                  <td className="py-3 px-4 text-right"><button type="button" onClick={() => toggleAccount(account)} className="px-2.5 py-1 rounded bg-blue-50 text-[#0F4C81] font-semibold">{account.active ? 'Nonaktifkan' : 'Aktifkan'}</button></td>
                </tr>
              ))}
              {!loading && accounts.length === 0 && <tr><td colSpan="6" className="py-5 px-4 text-center text-slate-500">Belum ada akun terdaftar.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function InventarisView({ inventarisList, setInventarisList, showNotification }) {
  const [formAset, setFormAset] = useState({
    nama: '',
    jumlah: 1,
    kondisi: 'Baik',
    lokasi: '',
    fotoData: '',
    fotoNama: ''
  });
  const [editingId, setEditingId] = useState(null);

  const handleFotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormAset((prev) => ({ ...prev, fotoData: reader.result, fotoNama: file.name }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAset = (e) => {
    e.preventDefault();
    if (!formAset.nama.trim()) return;
    if (editingId) {
      setInventarisList((prev) =>
        prev.map((item) => (item.id === editingId ? { ...item, ...formAset, jumlah: Number(formAset.jumlah) || 1 } : item))
      );
      setEditingId(null);
      showNotification('Data aset inventaris diperbarui.');
    } else {
      setInventarisList([
        {
          id: `inv-${Date.now()}`,
          nama: formAset.nama.trim(),
          jumlah: Number(formAset.jumlah) || 1,
          kondisi: formAset.kondisi,
          lokasi: formAset.lokasi.trim() || 'Pos RT. 06',
          fotoData: formAset.fotoData,
          fotoNama: formAset.fotoNama
        },
        ...inventarisList
      ]);
      showNotification('Aset inventaris baru ditambahkan.');
    }
    setFormAset({ nama: '', jumlah: 1, kondisi: 'Baik', lokasi: '', fotoData: '', fotoNama: '' });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSaveAset} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          {editingId ? 'Edit Aset Inventaris RT' : 'Tambah Aset Inventaris RT'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Aset *</label>
            <input
              type="text"
              required
              value={formAset.nama}
              onChange={(e) => setFormAset({ ...formAset, nama: e.target.value })}
              placeholder="Contoh: Megaphone / Lampu Sorot"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Jumlah Unit *</label>
            <input
              type="number"
              min="1"
              required
              value={formAset.jumlah}
              onChange={(e) => setFormAset({ ...formAset, jumlah: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Kondisi</label>
            <select
              value={formAset.kondisi}
              onChange={(e) => setFormAset({ ...formAset, kondisi: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
            >
              <option value="Baik">Baik</option>
              <option value="Perlu Perbaikan">Perlu Perbaikan</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Lokasi Penyimpanan</label>
            <input
              type="text"
              value={formAset.lokasi}
              onChange={(e) => setFormAset({ ...formAset, lokasi: e.target.value })}
              placeholder="Pos Ronda / Sekretariat"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-4">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Foto Aset</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFotoChange}
              className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-[#0F4C81] file:font-semibold"
            />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormAset({ nama: '', jumlah: 1, kondisi: 'Baik', lokasi: '', fotoData: '', fotoNama: '' });
              }}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
            >
              Batal
            </button>
          )}
          <button type="submit" className="px-5 py-2 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-bold">
            {editingId ? 'Simpan Perubahan' : '+ Simpan Aset'}
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {inventarisList.map((aset) => (
          <div key={aset.id} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
            {aset.fotoData && (
              <img
                src={aset.fotoData}
                alt={aset.nama}
                className="w-full h-36 object-cover rounded-xl border border-slate-200"
              />
            )}
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">{aset.nama}</h3>
              <span className="text-xs font-extrabold text-[#047857]">{aset.jumlah} Unit</span>
            </div>
            <p className="text-xs text-slate-600">Kondisi: {aset.kondisi}</p>
            <p className="text-xs text-slate-500">Lokasi: {aset.lokasi}</p>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setEditingId(aset.id);
                  setFormAset({
                    nama: aset.nama,
                    jumlah: aset.jumlah,
                    kondisi: aset.kondisi,
                    lokasi: aset.lokasi,
                    fotoData: aset.fotoData || '',
                    fotoNama: aset.fotoNama || ''
                  });
                }}
                className="px-2.5 py-1 rounded bg-amber-50 text-amber-700 text-xs font-semibold"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => {
                  setInventarisList((prev) => prev.filter((item) => item.id !== aset.id));
                  showNotification('Aset dihapus.', 'info');
                }}
                className="px-2.5 py-1 rounded bg-red-50 text-red-600 text-xs font-semibold"
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// PROGRAM KERJA, ABSENSI, GALERI & ADMINISTRASI SURAT
// ============================================================================
function ProgramView({ programs, setPrograms, isPengurus, showNotification }) {
  const [form, setForm] = useState({
    judul: '',
    kategori: 'Kebersihan & Lingkungan',
    jadwal: '',
    status: 'Berjalan',
    deskripsi: ''
  });
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.judul.trim()) return;
    if (editingId) {
      setPrograms((prev) => prev.map((p) => (p.id === editingId ? { ...p, ...form } : p)));
      setEditingId(null);
      showNotification('Program kerja diperbarui.');
    } else {
      setPrograms([{ id: `prg-${Date.now()}`, ...form }, ...programs]);
      showNotification('Program kerja baru ditambahkan.');
    }
    setForm({ judul: '', kategori: 'Kebersihan & Lingkungan', jadwal: '', status: 'Berjalan', deskripsi: '' });
  };

  return (
    <div className="space-y-6">
      {isPengurus && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            {editingId ? 'Edit Program Kerja' : 'Tambah Program Kerja Baru'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={form.judul}
              onChange={(e) => setForm({ ...form, judul: e.target.value })}
              placeholder="Nama program kerja"
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <input
              type="text"
              value={form.jadwal}
              onChange={(e) => setForm({ ...form, jadwal: e.target.value })}
              placeholder="Jadwal pelaksanaan"
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
            >
              <option value="Berjalan">Berjalan</option>
              <option value="Perencanaan">Perencanaan</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>
          <textarea
            rows={2}
            value={form.deskripsi}
            onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
            placeholder="Deskripsi kegiatan..."
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
          />
          <div className="flex justify-end gap-2">
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({ judul: '', kategori: 'Kebersihan & Lingkungan', jadwal: '', status: 'Berjalan', deskripsi: '' });
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
            )}
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#0F4C81] text-white text-xs font-bold">
              {editingId ? 'Simpan Program' : '+ Tambah Program'}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {programs.map((prg) => (
          <div key={prg.id} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-blue-50 text-[#0F4C81]">{prg.kategori}</span>
              <span className="text-xs font-bold text-[#047857]">{prg.status}</span>
            </div>
            <h3 className="text-sm font-bold text-slate-900 pt-1">{prg.judul}</h3>
            <p className="text-xs text-slate-500">Jadwal: {prg.jadwal || '-'}</p>
            <p className="text-xs text-slate-700 leading-relaxed">{prg.deskripsi}</p>
            {isPengurus && (
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(prg.id);
                    setForm({
                      judul: prg.judul,
                      kategori: prg.kategori,
                      jadwal: prg.jadwal,
                      status: prg.status,
                      deskripsi: prg.deskripsi
                    });
                  }}
                  className="px-2.5 py-1 rounded bg-amber-50 text-amber-700 text-xs font-semibold"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPrograms((prev) => prev.filter((item) => item.id !== prg.id));
                    showNotification('Program kerja dihapus.', 'info');
                  }}
                  className="px-2.5 py-1 rounded bg-red-50 text-red-600 text-xs font-semibold"
                >
                  Hapus
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AbsensiView({ absensiList, setAbsensiList, wargaList, isPengurus, showNotification }) {
  const [tanggal, setTanggal] = useState(new Date().toISOString().split('T')[0]);
  const [jenisKegiatan, setJenisKegiatan] = useState('Kerja Bakti');
  const [judulKegiatan, setJudulKegiatan] = useState('');
  const [hadirList, setHadirList] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const toggleHadir = (noRumah) => {
    setHadirList((prev) => (prev.includes(noRumah) ? prev.filter((r) => r !== noRumah) : [...prev, noRumah]));
  };

  const handleSaveAbsensi = (e) => {
    e.preventDefault();
    if (!judulKegiatan.trim()) return;
    if (editingId) {
      setAbsensiList((prev) =>
        prev.map((a) => (a.id === editingId ? { ...a, tanggal, jenisKegiatan, judulKegiatan, hadirList } : a))
      );
      setEditingId(null);
      showNotification('Absensi kegiatan diperbarui.');
    } else {
      setAbsensiList([
        { id: `abs-${Date.now()}`, tanggal, jenisKegiatan, judulKegiatan, hadirList },
        ...absensiList
      ]);
      showNotification('Absensi kegiatan berhasil disimpan.');
    }
    setJudulKegiatan('');
    setHadirList([]);
  };

  return (
    <div className="space-y-6">
      {isPengurus && (
        <form onSubmit={handleSaveAbsensi} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            {editingId ? 'Edit Absensi Kegiatan' : 'Catat Absensi Kegiatan Warga'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="date"
              required
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <select
              value={jenisKegiatan}
              onChange={(e) => setJenisKegiatan(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
            >
              <option value="Kerja Bakti">Kerja Bakti</option>
              <option value="Ronda Gang">Ronda Gang</option>
              <option value="Rapat Warga">Rapat Warga</option>
            </select>
            <input
              type="text"
              required
              value={judulKegiatan}
              onChange={(e) => setJudulKegiatan(e.target.value)}
              placeholder="Nama kegiatan"
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-700 mb-2">Pilih Rumah Hadir ({hadirList.length} KK):</p>
            <div className="flex flex-wrap gap-2">
              {wargaList.map((w) => {
                const checked = hadirList.includes(w.noRumah);
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => toggleHadir(w.noRumah)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      checked
                        ? 'bg-[#047857] text-white border-[#047857]'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {w.noRumah} • {w.namaKK}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setJudulKegiatan('');
                  setHadirList([]);
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
            )}
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#0F4C81] text-white text-xs font-bold">
              {editingId ? 'Simpan Absensi' : '+ Simpan Absensi'}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {(absensiList || []).map((abs) => (
          <div key={abs.id} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-emerald-50 text-[#047857] mr-2">
                  {abs.jenisKegiatan}
                </span>
                <span className="text-xs text-slate-500">{abs.tanggal}</span>
                <h3 className="text-sm font-bold text-slate-900 mt-1">{abs.judulKegiatan}</h3>
              </div>
              <span className="text-xs font-extrabold text-[#0F4C81]">{(abs.hadirList || []).length} KK Hadir</span>
            </div>
            <p className="text-xs text-slate-600">Rumah hadir: { (abs.hadirList || []).join(', ') || '-' }</p>
            {isPengurus && (
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(abs.id);
                    setTanggal(abs.tanggal);
                    setJenisKegiatan(abs.jenisKegiatan);
                    setJudulKegiatan(abs.judulKegiatan);
                    setHadirList(abs.hadirList);
                  }}
                  className="px-2.5 py-1 rounded bg-amber-50 text-amber-700 text-xs font-semibold"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAbsensiList((prev) => prev.filter((item) => item.id !== abs.id));
                    showNotification('Absensi dihapus.', 'info');
                  }}
                  className="px-2.5 py-1 rounded bg-red-50 text-red-600 text-xs font-semibold"
                >
                  Hapus
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function GaleriView({ galeriList, setGaleriList, isPengurus, showNotification }) {
  const [form, setForm] = useState({ judul: '', tanggal: new Date().toISOString().split('T')[0], keterangan: '', fotoData: '' });
  const [editingId, setEditingId] = useState(null);

  const handleFoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, fotoData: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.judul.trim()) return;
    if (editingId) {
      setGaleriList((prev) => prev.map((g) => (g.id === editingId ? { ...g, ...form } : g)));
      setEditingId(null);
      showNotification('Galeri diperbarui.');
    } else {
      setGaleriList([{ id: `gal-${Date.now()}`, ...form }, ...galeriList]);
      showNotification('Dokumentasi kegiatan ditambahkan.');
    }
    setForm({ judul: '', tanggal: new Date().toISOString().split('T')[0], keterangan: '', fotoData: '' });
  };

  return (
    <div className="space-y-6">
      {isPengurus && (
        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            {editingId ? 'Edit Dokumentasi Galeri' : 'Tambah Dokumentasi Kegiatan'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={form.judul}
              onChange={(e) => setForm({ ...form, judul: e.target.value })}
              placeholder="Judul kegiatan"
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <input
              type="date"
              value={form.tanggal}
              onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
          </div>
          <input
            type="text"
            value={form.keterangan}
            onChange={(e) => setForm({ ...form, keterangan: e.target.value })}
            placeholder="Keterangan singkat"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleFoto}
            className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-[#0F4C81] file:font-semibold"
          />
          <div className="flex justify-end gap-2">
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({ judul: '', tanggal: new Date().toISOString().split('T')[0], keterangan: '', fotoData: '' });
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
            )}
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#047857] text-white text-xs font-bold">
              {editingId ? 'Simpan Galeri' : '+ Simpan Foto'}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {galeriList.map((gal) => (
          <div key={gal.id} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
            {gal.fotoData ? (
              <img src={gal.fotoData} alt={gal.judul} className="w-full h-40 object-cover rounded-xl border border-slate-200" />
            ) : (
              <div className="w-full h-40 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 text-xs font-semibold">
                Dokumentasi {gal.tanggal}
              </div>
            )}
            <p className="text-[11px] text-slate-500">{gal.tanggal}</p>
            <h3 className="text-sm font-bold text-slate-900">{gal.judul}</h3>
            <p className="text-xs text-slate-600">{gal.keterangan}</p>
            {isPengurus && (
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(gal.id);
                    setForm({
                      judul: gal.judul,
                      tanggal: gal.tanggal,
                      keterangan: gal.keterangan,
                      fotoData: gal.fotoData || ''
                    });
                  }}
                  className="px-2.5 py-1 rounded bg-amber-50 text-amber-700 text-xs font-semibold"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGaleriList((prev) => prev.filter((item) => item.id !== gal.id));
                    showNotification('Foto galeri dihapus.', 'info');
                  }}
                  className="px-2.5 py-1 rounded bg-red-50 text-red-600 text-xs font-semibold"
                >
                  Hapus
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AdministrasiView({
  suratList,
  setSuratList,
  currentUser,
  isLoggedIn,
  isWarga,
  isPengurus,
  onOpenLogin,
  showNotification
}) {
  const [noRumah, setNoRumah] = useState(isWarga ? currentUser.noRumah : '');
  const [namaPemohon, setNamaPemohon] = useState(isWarga ? currentUser.name : '');
  const [nik, setNik] = useState('');
  const [jenisSurat, setJenisSurat] = useState('Surat Pengantar Pembuatan / Perpanjangan KTP & KK');
  const [keperluan, setKeperluan] = useState('');

  useEffect(() => {
    if (isWarga && currentUser) {
      setNoRumah(currentUser.noRumah || '');
      setNamaPemohon(currentUser.name || '');
    }
  }, [isWarga, currentUser]);

  const handleAjukanSurat = (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      onOpenLogin();
      return;
    }
    if (!namaPemohon.trim() || !keperluan.trim()) return;
    const item = {
      id: `SRT-${new Date().getFullYear()}-${String(suratList.length + 1).padStart(3, '0')}`,
      noRumah: noRumah.trim() || '-',
      namaPemohon: namaPemohon.trim(),
      nik: nik.trim() || '-',
      jenisSurat,
      keperluan: keperluan.trim(),
      tanggalPengajuan: new Date().toISOString().split('T')[0],
      status: 'Menunggu Persetujuan'
    };
    setSuratList([item, ...suratList]);
    setNik('');
    setKeperluan('');
    showNotification('Permohonan surat pengantar berhasil diajukan.');
  };

  const handleApprove = (id) => {
    setSuratList((prev) => prev.map((s) => (s.id === id ? { ...s, status: 'Disetujui' } : s)));
    showNotification('Surat pengantar telah disetujui.');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900">Pengajuan Surat Pengantar RT. 06</h2>
        {!isLoggedIn ? (
          <RestrictedAccessView
            title="Login Diperlukan untuk Mengajukan Surat"
            description="Silakan login menggunakan akun warga terdaftar untuk mengajukan surat pengantar RT."
            onOpenLogin={onOpenLogin}
          />
        ) : (
          <form onSubmit={handleAjukanSurat} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">No. Rumah *</label>
              <input
                type="text"
                required
                readOnly={isWarga}
                value={noRumah}
                onChange={(e) => setNoRumah(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Pemohon *</label>
              <input
                type="text"
                required
                readOnly={isWarga}
                value={namaPemohon}
                onChange={(e) => setNamaPemohon(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">NIK</label>
              <input
                type="text"
                value={nik}
                onChange={(e) => setNik(e.target.value)}
                placeholder="16 digit NIK"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Surat *</label>
              <select
                value={jenisSurat}
                onChange={(e) => setJenisSurat(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              >
                <option value="Surat Pengantar Pembuatan / Perpanjangan KTP & KK">
                  Surat Pengantar Pembuatan / Perpanjangan KTP & KK
                </option>
                <option value="Surat Keterangan Domisili">Surat Keterangan Domisili</option>
                <option value="Surat Pengantar SKCK / Kepolisian">Surat Pengantar SKCK / Kepolisian</option>
                <option value="Surat Keterangan Tidak Mampu / Sosial">Surat Keterangan Tidak Mampu / Sosial</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Keperluan *</label>
              <input
                type="text"
                required
                value={keperluan}
                onChange={(e) => setKeperluan(e.target.value)}
                placeholder="Tujuan pengurusan surat"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-bold">
                Kirim Permohonan Surat
              </button>
            </div>
          </form>
        )}
      </div>

      {isLoggedIn && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 uppercase border-b border-slate-200">
                  <th className="py-3 px-4">No. Surat</th>
                  <th className="py-3 px-4">Pemohon & Rumah</th>
                  <th className="py-3 px-4">Jenis Surat</th>
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-4">Status</th>
                  {isPengurus && <th className="py-3 px-4 text-right">Aksi</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {suratList.map((srt) => (
                  <tr key={srt.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono font-semibold">{srt.id}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{srt.namaPemohon}</div>
                      <div className="text-[11px] text-slate-500">Rumah {srt.noRumah}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">{srt.jenisSurat}</div>
                      <div className="text-[11px] text-slate-500">{srt.keperluan}</div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">{srt.tanggalPengajuan}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          srt.status === 'Disetujui'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {srt.status}
                      </span>
                    </td>
                    {isPengurus && (
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        {srt.status !== 'Disetujui' && (
                          <button
                            type="button"
                            onClick={() => handleApprove(srt.id)}
                            className="px-3 py-1 rounded bg-[#047857] text-white font-semibold"
                          >
                            Setujui
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// KOMPONEN PEMBATAS AKSES & MODAL LOGIN
// ============================================================================
function RestrictedAccessView({ title, description, onOpenLogin }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 text-center space-y-4 max-w-lg mx-auto my-4">
      <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
        <Lock className="w-6 h-6" />
      </div>
      <h3 className="text-base font-bold text-slate-900">{title}</h3>
      <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
      <button
        type="button"
        onClick={onOpenLogin}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold"
      >
        <LogIn className="w-4 h-4" /> Masuk ke Akun Warga / Pengurus
      </button>
    </div>
  );
}

function LoginModal({ onClose, onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [pin, setPin] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const profile = await loginWithUsernamePin(username, pin);
      onLoginSuccess(profile);
    } catch (error) {
      setErrorMsg(error.message || 'Username atau PIN salah.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Masuk Portal RT. 06</h3>
            <p className="text-xs text-slate-500">Perumahan Griya Family 4 • Cibitung</p>
          </div>
          <button type="button" onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">{errorMsg}</div>
        )}
        <form onSubmit={handleLogin} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Username</label>
            <input type="text" required autoComplete="username" value={username}
              onChange={(e) => setUsername(e.target.value)} placeholder="Masukkan username"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">PIN (8–12 digit)</label>
            <input type="password" required inputMode="numeric" pattern="[0-9]{8,12}" minLength={8} maxLength={12}
              autoComplete="current-password" value={pin} onChange={(e) => setPin(e.target.value)}
              placeholder="Masukkan PIN baru Anda" className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <p className="text-[11px] text-slate-500">Login warga dan pengurus menggunakan username dan PIN yang terdaftar. PIN minimal 8 digit.</p>
          <button type="submit" disabled={isSubmitting}
            className="w-full py-2.5 rounded-xl bg-[#0F4C81] hover:bg-blue-900 disabled:opacity-60 text-white text-xs font-bold">
            {isSubmitting ? 'Memverifikasi...' : 'Masuk ke Portal'}
          </button>
        </form>
      </div>
    </div>
  );
}
