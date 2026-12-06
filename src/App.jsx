import React, { useState, useEffect, useMemo } from "react";
import {
  Home,
  Users,
  Wallet,
  Calendar,
  CheckSquare,
  Image as ImageIcon,
  FileText,
  Settings,
  LogIn,
  LogOut,
  ShieldCheck,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Printer,
  Lock,
  Unlock,
  Eye,
  AlertCircle,
  Megaphone,
  UserPlus,
  KeyRound,
  CreditCard,
  Upload,
  Check,
  X,
  ChevronUp,
  ChevronDown,
  Building2,
  MapPin,
  Phone,
  Info,
  Package,
  Download,
  PieChart,
} from "lucide-react";

// ============================================================================
// DATA AWAL & KONFIGURASI PORTAL RT. 06 / RW. 016 GRIYA FAMILY 4
// ============================================================================

const INITIAL_PROFILE = {
  rt: "06",
  rw: "016",
  perumahan: "Perumahan Griya Family 4",
  desa: "Desa Sarimukti",
  kecamatan: "Kecamatan Cibitung",
  kabupaten: "Kabupaten Bekasi",
  provinsi: "Provinsi Jawa Barat",
  kodePos: "17520",
  visi: "Mewujudkan lingkungan RT. 06 / RW. 016 Griya Family 4 yang rukun, aman, bersih, transparan, dan saling peduli antarwarga.",
  misi: [
    "Menyelenggarakan pengelolaan kas RT secara terbuka dan akuntabel berbasis digital.",
    "Meningkatkan keamanan lingkungan melalui jadwal ronda warga yang teratur di setiap gang.",
    "Menjaga kebersihan serta keindahan fasilitas umum melalui kerja bakti rutin bulanan.",
    "Mempermudah pelayanan administrasi surat pengantar warga secara cepat dan tertib.",
  ],
  pengurus: [
    {
      id: "p1",
      jabatan: "Ketua RT. 06",
      nama: "Bpk. H. Ahmad Fauzi",
      blok: "Blok C1 / No. 01",
      hp: "0812-8890-0601",
      periode: "2025 - 2028",
    },
    {
      id: "p2",
      jabatan: "Sekretaris RT",
      nama: "Bpk. Dimas Prasetyo, S.Kom",
      blok: "Blok C1 / No. 08",
      hp: "0813-1122-0608",
      periode: "2025 - 2028",
    },
    {
      id: "p3",
      jabatan: "Bendahara RT",
      nama: "Ibu Siti Aminah, S.E.",
      blok: "Blok C2 / No. 03",
      hp: "0857-7744-0623",
      periode: "2025 - 2028",
    },
    {
      id: "p4",
      jabatan: "Seksi Keamanan & Ketertiban",
      nama: "Bpk. Rudi Hartono",
      blok: "Blok C2 / No. 11",
      hp: "0812-9900-0631",
      periode: "2025 - 2028",
    },
    {
      id: "p5",
      jabatan: "Seksi Kebersihan & Lingkungan",
      nama: "Bpk. Joko Susilo",
      blok: "Blok C3 / No. 04",
      hp: "0821-3344-0644",
      periode: "2025 - 2028",
    },
    {
      id: "p6",
      jabatan: "Seksi Sosial & PKK",
      nama: "Ibu Ratna Dewi",
      blok: "Blok C3 / No. 07",
      hp: "0819-5566-0647",
      periode: "2025 - 2028",
    },
  ],
};

const INITIAL_BLOKS = ["C1", "C2", "C3"];

const INITIAL_WARGA = [
  {
    id: "w1",
    noRumah: "C1 / 01",
    blok: "C1",
    namaKK: "Bpk. H. Ahmad Fauzi",
    statusHuni: "Tetap",
    anggotaKeluarga: 4,
    iuranWajib: 50000,
    hp: "0812-8890-0601",
  },
  {
    id: "w2",
    noRumah: "C1 / 02",
    blok: "C1",
    namaKK: "Bpk. Budi Santoso",
    statusHuni: "Tetap",
    anggotaKeluarga: 3,
    iuranWajib: 50000,
    hp: "0812-1102-1102",
  },
  {
    id: "w3",
    noRumah: "C1 / 05",
    blok: "C1",
    namaKK: "Bpk. Hendra Wijaya",
    statusHuni: "Tetap",
    anggotaKeluarga: 4,
    iuranWajib: 50000,
    hp: "0813-1105-1105",
  },
  {
    id: "w4",
    noRumah: "C1 / 08",
    blok: "C1",
    namaKK: "Bpk. Dimas Prasetyo",
    statusHuni: "Tetap",
    anggotaKeluarga: 3,
    iuranWajib: 50000,
    hp: "0813-1122-0608",
  },
  {
    id: "w5",
    noRumah: "C1 / 10",
    blok: "C1",
    namaKK: "Bpk. Agus Salim",
    statusHuni: "Kontrak",
    anggotaKeluarga: 2,
    iuranWajib: 50000,
    hp: "0856-1110-1110",
  },
  {
    id: "w6",
    noRumah: "C2 / 01",
    blok: "C2",
    namaKK: "Bpk. Eko Purnomo",
    statusHuni: "Tetap",
    anggotaKeluarga: 5,
    iuranWajib: 50000,
    hp: "0812-2201-2201",
  },
  {
    id: "w7",
    noRumah: "C2 / 03",
    blok: "C2",
    namaKK: "Bpk. Wahyu Hidayat",
    statusHuni: "Tetap",
    anggotaKeluarga: 4,
    iuranWajib: 50000,
    hp: "0857-7744-0623",
  },
  {
    id: "w8",
    noRumah: "C2 / 06",
    blok: "C2",
    namaKK: "Bpk. Arif Rahman",
    statusHuni: "Tetap",
    anggotaKeluarga: 3,
    iuranWajib: 50000,
    hp: "0821-2206-2206",
  },
  {
    id: "w9",
    noRumah: "C2 / 09",
    blok: "C2",
    namaKK: "Bpk. Dedi Kurniawan",
    statusHuni: "Kontrak",
    anggotaKeluarga: 3,
    iuranWajib: 50000,
    hp: "0819-2209-2209",
  },
  {
    id: "w10",
    noRumah: "C2 / 11",
    blok: "C2",
    namaKK: "Bpk. Rudi Hartono",
    statusHuni: "Tetap",
    anggotaKeluarga: 4,
    iuranWajib: 50000,
    hp: "0812-9900-0631",
  },
  {
    id: "w11",
    noRumah: "C3 / 02",
    blok: "C3",
    namaKK: "Bpk. Irwan Setiawan",
    statusHuni: "Tetap",
    anggotaKeluarga: 4,
    iuranWajib: 50000,
    hp: "0812-3302-3302",
  },
  {
    id: "w12",
    noRumah: "C3 / 04",
    blok: "C3",
    namaKK: "Bpk. Joko Susilo",
    statusHuni: "Tetap",
    anggotaKeluarga: 3,
    iuranWajib: 50000,
    hp: "0821-3344-0644",
  },
  {
    id: "w13",
    noRumah: "C3 / 07",
    blok: "C3",
    namaKK: "Bpk. Bambang Pamungkas",
    statusHuni: "Tetap",
    anggotaKeluarga: 5,
    iuranWajib: 50000,
    hp: "0819-5566-0647",
  },
  {
    id: "w14",
    noRumah: "C3 / 09",
    blok: "C3",
    namaKK: "Bpk. Taufik Hidayat",
    statusHuni: "Tetap",
    anggotaKeluarga: 3,
    iuranWajib: 50000,
    hp: "0857-3309-3309",
  },
  {
    id: "w15",
    noRumah: "C3 / 12",
    blok: "C3",
    namaKK: "Bpk. Slamet Riyadi",
    statusHuni: "Kontrak",
    anggotaKeluarga: 2,
    iuranWajib: 50000,
    hp: "0813-3312-3312",
  },
  {
    id: "w16",
    noRumah: "C3 / 15",
    blok: "C3",
    namaKK: "Bpk. Fajar Nugroho",
    statusHuni: "Tetap",
    anggotaKeluarga: 4,
    iuranWajib: 50000,
    hp: "0812-3315-3315",
  },
];

const INITIAL_AKUN_WARGA = [
  {
    id: "acc1",
    wargaId: "w2",
    noRumah: "C1 / 02",
    namaKK: "Bpk. Budi Santoso",
    username: "c102",
    pin: "1102",
    aktif: true,
    dibuatOleh: "Ketua RT",
    tglDibuat: "2026-10-01",
  },
  {
    id: "acc2",
    wargaId: "w6",
    noRumah: "C2 / 01",
    namaKK: "Bpk. Eko Purnomo",
    username: "c201",
    pin: "2201",
    aktif: true,
    dibuatOleh: "Ketua RT",
    tglDibuat: "2026-10-03",
  },
  {
    id: "acc3",
    wargaId: "w11",
    noRumah: "C3 / 02",
    namaKK: "Bpk. Irwan Setiawan",
    username: "c302",
    pin: "3302",
    aktif: true,
    dibuatOleh: "Ketua RT",
    tglDibuat: "2026-10-05",
  },
];

const INITIAL_IURAN_PAYMENTS = [
  {
    id: "IUR-2026-001",
    noRumah: "C1 / 01",
    namaKK: "Bpk. H. Ahmad Fauzi",
    tipeTransaksi: "Iuran Bulanan",
    periode: "November 2026",
    nominal: 50000,
    tglBayar: "2026-11-02",
    metode: "Transfer Bank",
    statusVerifikasi: "Terverifikasi",
    diinputOleh: "Bendahara",
    buktiNama: "struk_tf_c101_nov.jpg",
    buktiData: "",
  },
  {
    id: "IUR-2026-002",
    noRumah: "C1 / 02",
    namaKK: "Bpk. Budi Santoso",
    tipeTransaksi: "Iuran Bulanan",
    periode: "November 2026",
    nominal: 50000,
    tglBayar: "2026-11-04",
    metode: "QRIS / E-Wallet",
    statusVerifikasi: "Terverifikasi",
    diinputOleh: "Warga (C1 / 02)",
    buktiNama: "qris_budi_nov26.jpg",
    buktiData: "",
  },
  {
    id: "IUR-2026-003",
    noRumah: "C2 / 03",
    namaKK: "Bpk. Wahyu Hidayat",
    tipeTransaksi: "Iuran Bulanan",
    periode: "November 2026",
    nominal: 50000,
    tglBayar: "2026-11-05",
    metode: "Tunai / Cash",
    statusVerifikasi: "Terverifikasi",
    diinputOleh: "Bendahara",
    buktiNama: "kwitansi_tunai_c203.jpg",
    buktiData: "",
  },
  {
    id: "IUR-2026-004",
    noRumah: "C3 / 04",
    namaKK: "Bpk. Joko Susilo",
    tipeTransaksi: "Iuran Bulanan",
    periode: "November 2026",
    nominal: 50000,
    tglBayar: "2026-11-07",
    metode: "Transfer Bank",
    statusVerifikasi: "Terverifikasi",
    diinputOleh: "Bendahara",
    buktiNama: "tf_bca_c304.jpg",
    buktiData: "",
  },
  {
    id: "IUR-2026-005",
    noRumah: "C2 / 01",
    namaKK: "Bpk. Eko Purnomo",
    tipeTransaksi: "Iuran Bulanan",
    periode: "November 2026",
    nominal: 50000,
    tglBayar: "2026-11-12",
    metode: "Transfer Bank",
    statusVerifikasi: "Menunggu Verifikasi",
    diinputOleh: "Warga (C2 / 01)",
    buktiNama: "bukti_tf_eko_nov.jpg",
    buktiData: "",
  },
  {
    id: "IUR-2026-006",
    noRumah: "C1 / 01",
    namaKK: "Bpk. H. Ahmad Fauzi",
    tipeTransaksi: "Iuran Bulanan",
    periode: "Oktober 2026",
    nominal: 50000,
    tglBayar: "2026-10-03",
    metode: "Transfer Bank",
    statusVerifikasi: "Terverifikasi",
    diinputOleh: "Bendahara",
    buktiNama: "tf_okt_c101.jpg",
    buktiData: "",
  },
  {
    id: "IUR-2026-007",
    noRumah: "C1 / 02",
    namaKK: "Bpk. Budi Santoso",
    tipeTransaksi: "Iuran Bulanan",
    periode: "Oktober 2026",
    nominal: 50000,
    tglBayar: "2026-10-05",
    metode: "Tunai / Cash",
    statusVerifikasi: "Terverifikasi",
    diinputOleh: "Bendahara",
    buktiNama: "",
    buktiData: "",
  },
];

const INITIAL_KAS_LAINNYA = [
  {
    id: "kas1",
    tanggal: "2026-10-01",
    keterangan: "Saldo Awal Kas RT. 06",
    tipe: "masuk",
    nominal: 3450000,
    kategori: "Saldo Awal",
  },
  {
    id: "kas2",
    tanggal: "2026-11-08",
    keterangan: "Pembelian Lampu Sorot LED Gapura & Pos Ronda",
    tipe: "keluar",
    nominal: 320000,
    kategori: "Fasilitas & Keamanan",
  },
  {
    id: "kas3",
    tanggal: "2026-11-10",
    keterangan: "Konsumsi Kerja Bakti Pembersihan Saluran Air Blok C",
    tipe: "keluar",
    nominal: 185000,
    kategori: "Kebersihan",
  },
];

const INITIAL_INVENTARIS = [
  {
    id: "inv-1",
    nama: "Tenda Lipat Kegiatan Warga (3x6m)",
    jumlah: 2,
    kondisi: "Baik",
    lokasi: "Gudang Pos Ronda",
    fotoData: "",
    fotoNama: "tenda_rt06.jpg",
  },
  {
    id: "inv-2",
    nama: "Kursi Plastik Hajatan & Rapat",
    jumlah: 40,
    kondisi: "Baik",
    lokasi: "Gudang Pos Ronda",
    fotoData: "",
    fotoNama: "kursi_plastik.jpg",
  },
  {
    id: "inv-3",
    nama: "HT (Handy Talky) Keamanan Ronda",
    jumlah: 4,
    kondisi: "Baik",
    lokasi: "Pos Keamanan RT. 06",
    fotoData: "",
    fotoNama: "ht_ronda.jpg",
  },
  {
    id: "inv-4",
    nama: "Mesin Fogging Nyamuk Portable",
    jumlah: 1,
    kondisi: "Baik",
    lokasi: "Rumah Ketua RT",
    fotoData: "",
    fotoNama: "mesin_fogging.jpg",
  },
];

const INITIAL_PENGUMUMAN = [
  {
    id: "ann1",
    judul: "Jadwal Kerja Bakti & Fogging Lingkungan RT. 06",
    tanggal: "2026-11-15",
    kategori: "Kegiatan Warga",
    penulis: "Ketua RT. 06",
    isi: "Diberitahukan kepada seluruh warga RT. 06 Griya Family 4 bahwa hari Minggu besok pukul 07.30 WIB akan diadakan kerja bakti pembersihan drainase utama dilanjutkan fogging nyamuk demam berdarah. Mohon kehadiran perwakilan tiap rumah.",
  },
  {
    id: "ann2",
    judul: "Himbauan Pembayaran Iuran Kas & Keamanan Bulan November 2026",
    tanggal: "2026-11-10",
    kategori: "Keuangan",
    penulis: "Bendahara RT. 06",
    isi: "Warga yang sudah terdaftar akun portal dapat melakukan konfirmasi pembayaran iuran bulanan langsung melalui menu Keuangan & Iuran dengan melampirkan bukti transfer. Bagi yang belum memiliki akun warga silakan hubungi Ketua RT.",
  },
];

const INITIAL_PROGRAMS = [
  {
    id: "prg1",
    nama: "Pemasangan CCTV 4 Titik Sudut Gang Blok C1 - C3",
    kategori: "Keamanan",
    target: "Desember 2026",
    progress: 80,
    anggaran: "Rp 2.800.000",
    status: "Berjalan",
  },
  {
    id: "prg2",
    nama: "Normalisasi Saluran Drainase & Penutup Bak Kontrol",
    kategori: "Infrastruktur",
    target: "November 2026",
    progress: 100,
    anggaran: "Rp 1.500.000",
    status: "Selesai",
  },
  {
    id: "prg3",
    nama: "Pengadaan Tenda Lipat & Kursi Inventaris Warga RT. 06",
    kategori: "Sosial",
    target: "Januari 2027",
    progress: 35,
    anggaran: "Rp 3.500.000",
    status: "Berjalan",
  },
  {
    id: "prg4",
    nama: "Gerakan Jumat Bersih & Bank Sampah Terpilah",
    kategori: "Kebersihan",
    target: "Rutin Mingguan",
    progress: 90,
    anggaran: "Rp 450.000",
    status: "Berjalan",
  },
];

const INITIAL_ABSENSI = [
  {
    id: "abs1",
    kegiatan: "Kerja Bakti Saluran Air & Taman",
    jenis: "Kerja Bakti",
    tanggal: "2026-11-08",
    hadir: [
      "C1 / 01",
      "C1 / 02",
      "C1 / 08",
      "C2 / 01",
      "C2 / 03",
      "C2 / 11",
      "C3 / 02",
      "C3 / 04",
      "C3 / 07",
      "C3 / 09",
    ],
    izin: ["C1 / 05", "C2 / 06"],
  },
  {
    id: "abs2",
    kegiatan: "Rapat Koordinasi Persiapan Akhir Tahun & Keamanan",
    jenis: "Rapat Warga",
    tanggal: "2026-11-01",
    hadir: [
      "C1 / 01",
      "C1 / 02",
      "C1 / 05",
      "C1 / 08",
      "C2 / 01",
      "C2 / 03",
      "C2 / 11",
      "C3 / 04",
      "C3 / 07",
      "C3 / 15",
    ],
    izin: ["C3 / 02"],
  },
  {
    id: "abs3",
    kegiatan: "Ronda Malam Regu Gang C1 & C2",
    jenis: "Ronda Malam",
    tanggal: "2026-11-14",
    hadir: ["C1 / 01", "C1 / 02", "C1 / 05", "C2 / 01", "C2 / 06", "C2 / 11"],
    izin: ["C1 / 10"],
  },
];

const INITIAL_GALERI = [
  {
    id: "gal1",
    judul: "Kerja Bakti Bersama Warga Blok C1 - C3",
    tanggal: "08 Nov 2026",
    kategori: "Kerja Bakti",
    warna: "#0F4C81",
    deskripsi:
      "Gotong royong membersihkan saluran drainase dan pemangkasan dahan pohon di area fasilitas umum Griya Family 4.",
  },
  {
    id: "gal2",
    judul: "Rapat Warga & Laporan Kas Triwulan",
    tanggal: "01 Nov 2026",
    kategori: "Rapat Warga",
    warna: "#047857",
    deskripsi:
      "Musyawarah warga RT. 06 membahas evaluasi keamanan lingkungan serta laporan transparansi keuangan kas RT.",
  },
  {
    id: "gal3",
    judul: "Peringatan HUT RI ke-81 Lingkungan RT. 06",
    tanggal: "17 Agu 2026",
    kategori: "Acara Warga",
    warna: "#B45309",
    deskripsi:
      "Lomba anak-anak, jalan sehat keluarga, dan malam tasyakuran warga Perumahan Griya Family 4 RT. 06.",
  },
  {
    id: "gal4",
    judul: "Posyandu Balita & Lansia Rutin",
    tanggal: "20 Okt 2026",
    kategori: "Sosial & PKK",
    warna: "#4338CA",
    deskripsi:
      "Kegiatan pemeriksaan kesehatan balita dan lansia bekerja sama dengan kader PKK RW. 016 Desa Sarimukti.",
  },
];

const INITIAL_SURAT = [
  {
    id: "SRT-06-001",
    noRumah: "C1 / 02",
    pemohon: "Bpk. Budi Santoso",
    nik: "3216071204880004",
    jenisSurat: "Surat Pengantar Pembuatan / Perpanjangan KTP & KK",
    keperluan:
      "Perubahan alamat domisili ke Perumahan Griya Family 4 RT. 06 RW. 016 Desa Sarimukti",
    tanggal: "2026-11-10",
    status: "Disetujui",
  },
  {
    id: "SRT-06-002",
    noRumah: "C2 / 01",
    pemohon: "Bpk. Eko Purnomo",
    nik: "3216072509850002",
    jenisSurat: "Surat Keterangan Domisili Warga",
    keperluan:
      "Persyaratan administrasi pendaftaran sekolah anak dan perbankan",
    tanggal: "2026-11-14",
    status: "Menunggu Persetujuan",
  },
];

const DEFAULT_MENU_ITEMS = [
  { id: "dashboard", label: "Beranda", visible: true },
  { id: "profil", label: "Profil & Pengurus", visible: true },
  { id: "keuangan", label: "Keuangan & Iuran", visible: true },
  { id: "inventaris", label: "Aset Inventaris RT", visible: true },
  { id: "warga", label: "Database Warga", visible: true },
  { id: "akun_warga", label: "Kelola Akun Warga", visible: true },
  { id: "program", label: "Program Kerja", visible: true },
  { id: "absensi", label: "Absensi Kegiatan", visible: true },
  { id: "galeri", label: "Galeri Kegiatan", visible: true },
  { id: "administrasi", label: "Administrasi Surat", visible: true },
];

const PERIODE_OPTIONS = [
  "September 2026",
  "Oktober 2026",
  "November 2026",
  "Desember 2026",
  "Januari 2027",
];

const RINCIAN_IURAN_BULANAN = [
  { label: "Iuran Sampah", nominal: 12000 },
  { label: "Keamanan", nominal: 23000 },
  { label: "Kas RT", nominal: 7000 },
  { label: "PJU (Penerangan Jalan Umum)", nominal: 6000 },
  { label: "Dana Kematian RW", nominal: 1000 },
  { label: "Kas RW", nominal: 1000 },
];

const BULAN_INDO = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

// Konversi YYYY-MM -> "November 2026"
const formatMonthValueToPeriode = (ym) => {
  if (!ym || !ym.includes("-")) return ym || "November 2026";
  const [year, monthStr] = ym.split("-");
  const mIdx = parseInt(monthStr, 10) - 1;
  if (mIdx >= 0 && mIdx < 12) {
    return `${BULAN_INDO[mIdx]} ${year}`;
  }
  return ym;
};

// Konversi "November 2026" -> "2026-11"
const parsePeriodeToMonthValue = (periodeStr) => {
  if (!periodeStr) return "2026-11";
  if (/^\d{4}-\d{2}$/.test(periodeStr.trim())) return periodeStr.trim();
  const parts = periodeStr.trim().split(/\s+/);
  if (parts.length >= 2) {
    const mIdx = BULAN_INDO.findIndex(
      (b) => b.toLowerCase() === parts[0].toLowerCase(),
    );
    const year = parts[1];
    if (mIdx >= 0 && /^\d{4}$/.test(year)) {
      return `${year}-${String(mIdx + 1).padStart(2, "0")}`;
    }
  }
  return "2026-11";
};

// Helper Format Rupiah
const formatRupiah = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(Number(angka) || 0);
};

// ============================================================================
// KOMPONEN UTAMA APLIKASI
// ============================================================================

export default function App() {
  // Navigasi & UI States
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showMenuEditor, setShowMenuEditor] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  // Auth State: null | { role: 'admin' | 'ketua_rt' | 'bendahara' | 'warga', name, noRumah?, wargaId?, username? }
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Persistent Data States
  const [menuItems, setMenuItems] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_menus_v3");
      return saved ? JSON.parse(saved) : DEFAULT_MENU_ITEMS;
    } catch {
      return DEFAULT_MENU_ITEMS;
    }
  });

  const [profile, setProfile] = useState(INITIAL_PROFILE);

  const [bloks, setBloks] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_bloks");
      return saved ? JSON.parse(saved) : INITIAL_BLOKS;
    } catch {
      return INITIAL_BLOKS;
    }
  });

  const [periodeList, setPeriodeList] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_periodes");
      return saved ? JSON.parse(saved) : PERIODE_OPTIONS;
    } catch {
      return PERIODE_OPTIONS;
    }
  });

  const [wargaList, setWargaList] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_warga");
      return saved ? JSON.parse(saved) : INITIAL_WARGA;
    } catch {
      return INITIAL_WARGA;
    }
  });

  const [akunWargaList, setAkunWargaList] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_akun_warga");
      return saved ? JSON.parse(saved) : INITIAL_AKUN_WARGA;
    } catch {
      return INITIAL_AKUN_WARGA;
    }
  });

  const [iuranPayments, setIuranPayments] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_iuran_v2");
      return saved ? JSON.parse(saved) : INITIAL_IURAN_PAYMENTS;
    } catch {
      return INITIAL_IURAN_PAYMENTS;
    }
  });

  const [kasLainnya, setKasLainnya] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_kas");
      return saved ? JSON.parse(saved) : INITIAL_KAS_LAINNYA;
    } catch {
      return INITIAL_KAS_LAINNYA;
    }
  });

  const [inventarisList, setInventarisList] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_inventaris");
      return saved ? JSON.parse(saved) : INITIAL_INVENTARIS;
    } catch {
      return INITIAL_INVENTARIS;
    }
  });

  const [pengumuman, setPengumuman] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_pengumuman");
      return saved ? JSON.parse(saved) : INITIAL_PENGUMUMAN;
    } catch {
      return INITIAL_PENGUMUMAN;
    }
  });

  const [programs, setPrograms] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_programs");
      return saved ? JSON.parse(saved) : INITIAL_PROGRAMS;
    } catch {
      return INITIAL_PROGRAMS;
    }
  });

  const [absensiList, setAbsensiList] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_absensi");
      return saved ? JSON.parse(saved) : INITIAL_ABSENSI;
    } catch {
      return INITIAL_ABSENSI;
    }
  });

  const [galeriList, setGaleriList] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_galeri");
      return saved ? JSON.parse(saved) : INITIAL_GALERI;
    } catch {
      return INITIAL_GALERI;
    }
  });

  const [suratList, setSuratList] = useState(() => {
    try {
      const saved = localStorage.getItem("rt06_gf4_surat");
      return saved ? JSON.parse(saved) : INITIAL_SURAT;
    } catch {
      return INITIAL_SURAT;
    }
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("rt06_gf4_user", JSON.stringify(currentUser));
      localStorage.setItem("rt06_gf4_menus_v3", JSON.stringify(menuItems));
      localStorage.setItem("rt06_gf4_bloks", JSON.stringify(bloks));
      localStorage.setItem("rt06_gf4_periodes", JSON.stringify(periodeList));
      localStorage.setItem("rt06_gf4_warga", JSON.stringify(wargaList));
      localStorage.setItem(
        "rt06_gf4_akun_warga",
        JSON.stringify(akunWargaList),
      );
      localStorage.setItem("rt06_gf4_iuran_v2", JSON.stringify(iuranPayments));
      localStorage.setItem("rt06_gf4_kas", JSON.stringify(kasLainnya));
      localStorage.setItem(
        "rt06_gf4_inventaris",
        JSON.stringify(inventarisList),
      );
      localStorage.setItem("rt06_gf4_pengumuman", JSON.stringify(pengumuman));
      localStorage.setItem("rt06_gf4_programs", JSON.stringify(programs));
      localStorage.setItem("rt06_gf4_absensi", JSON.stringify(absensiList));
      localStorage.setItem("rt06_gf4_galeri", JSON.stringify(galeriList));
      localStorage.setItem("rt06_gf4_surat", JSON.stringify(suratList));
    } catch (e) {
      console.error("Gagal menyimpan data lokal", e);
    }
  }, [
    currentUser,
    menuItems,
    bloks,
    periodeList,
    wargaList,
    akunWargaList,
    iuranPayments,
    kasLainnya,
    inventarisList,
    pengumuman,
    programs,
    absensiList,
    galeriList,
    suratList,
  ]);

  const showNotification = (text, type = "success") => {
    setToastMsg({ text, type });
    setTimeout(() => setToastMsg(null), 4000);
  };

  // Perhitungan Keuangan Real-Time + Alokasi Komponen Rp 50.000
  const financialSummary = useMemo(() => {
    const verifiedList = iuranPayments.filter(
      (p) => p.statusVerifikasi === "Terverifikasi",
    );
    const totalIuranTerverifikasi = verifiedList.reduce(
      (acc, item) => acc + Number(item.nominal || 0),
      0,
    );

    const totalMenungguVerifikasi = iuranPayments
      .filter((p) => p.statusVerifikasi === "Menunggu Verifikasi")
      .reduce((acc, item) => acc + Number(item.nominal || 0), 0);

    const totalMasukLain = kasLainnya
      .filter((k) => k.tipe === "masuk")
      .reduce((acc, item) => acc + Number(item.nominal || 0), 0);

    const totalKeluar = kasLainnya
      .filter((k) => k.tipe === "keluar")
      .reduce((acc, item) => acc + Number(item.nominal || 0), 0);

    // Proporsi komponen dari iuran Rp 50.000
    const jumlahTransaksiVerified = verifiedList.length;
    const alokasiSampah = verifiedList.reduce(
      (acc, item) =>
        acc + Math.round((Number(item.nominal || 0) / 50000) * 12000),
      0,
    );
    const alokasiKeamanan = verifiedList.reduce(
      (acc, item) =>
        acc + Math.round((Number(item.nominal || 0) / 50000) * 23000),
      0,
    );
    const alokasiKasRT = verifiedList.reduce(
      (acc, item) =>
        acc + Math.round((Number(item.nominal || 0) / 50000) * 7000),
      0,
    );
    const alokasiPJU = verifiedList.reduce(
      (acc, item) =>
        acc + Math.round((Number(item.nominal || 0) / 50000) * 6000),
      0,
    );
    const alokasiDanaKematianRW = verifiedList.reduce(
      (acc, item) =>
        acc + Math.round((Number(item.nominal || 0) / 50000) * 1000),
      0,
    );
    const alokasiKasRW = verifiedList.reduce(
      (acc, item) =>
        acc + Math.round((Number(item.nominal || 0) / 50000) * 1000),
      0,
    );

    const totalPemasukan = totalIuranTerverifikasi + totalMasukLain;
    const saldoAkhir = totalPemasukan - totalKeluar;

    return {
      jumlahTransaksiVerified,
      totalIuranTerverifikasi,
      totalMenungguVerifikasi,
      totalMasukLain,
      totalPemasukan,
      totalKeluar,
      saldoAkhir,
      alokasiSampah,
      alokasiKeamanan,
      alokasiKasRT,
      alokasiPJU,
      alokasiDanaKematianRW,
      alokasiKasRW,
    };
  }, [iuranPayments, kasLainnya]);

  // Role Permissions
  const isLoggedIn = Boolean(currentUser);
  const isAdmin = currentUser?.role === "admin";
  const isKetuaRT = currentUser?.role === "ketua_rt";
  const isBendahara = currentUser?.role === "bendahara";
  const isWarga = currentUser?.role === "warga";
  const isPengurus = isAdmin || isKetuaRT || isBendahara;

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab("dashboard");
    showNotification("Anda telah keluar dari akun portal.", "info");
  };

  // Menu yang tampil di navigasi
  const visibleMenus = useMemo(() => {
    return menuItems.filter((m) => {
      if (!m.visible && !isAdmin) return false;
      // Hide menu Absensi Kegiatan jika belum login
      if (m.id === "absensi" && !isLoggedIn) return false;
      // Hide menu Database Warga dan Kelola Akun Warga pada role warga (dan pengunjung)
      if ((m.id === "warga" || m.id === "akun_warga") && !isPengurus)
        return false;
      // Menu Kelola Akun Warga hanya untuk Ketua RT & Admin
      if (m.id === "akun_warga" && !(isKetuaRT || isAdmin)) return false;
      // Menu Aset Inventaris RT khusus pengurus
      if (m.id === "inventaris" && !isPengurus) return false;
      return true;
    });
  }, [menuItems, isAdmin, isKetuaRT, isPengurus, isLoggedIn]);

  const getMenuIcon = (id) => {
    switch (id) {
      case "dashboard":
        return <Home className="w-4 h-4" />;
      case "profil":
        return <Building2 className="w-4 h-4" />;
      case "keuangan":
        return <Wallet className="w-4 h-4" />;
      case "inventaris":
        return <Package className="w-4 h-4" />;
      case "warga":
        return <Users className="w-4 h-4" />;
      case "akun_warga":
        return <KeyRound className="w-4 h-4" />;
      case "program":
        return <Calendar className="w-4 h-4" />;
      case "absensi":
        return <CheckSquare className="w-4 h-4" />;
      case "galeri":
        return <ImageIcon className="w-4 h-4" />;
      case "administrasi":
        return <FileText className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md animate-fade-in">
          <div
            className={`px-4 py-3 rounded-lg shadow-lg border flex items-center gap-3 text-sm font-medium ${
              toastMsg.type === "error"
                ? "bg-red-700 text-white border-red-800"
                : toastMsg.type === "info"
                  ? "bg-slate-800 text-white border-slate-900"
                  : "bg-[#047857] text-white border-emerald-800"
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{toastMsg.text}</span>
          </div>
        </div>
      )}

      {/* Top Identity Bar */}
      <div className="bg-[#0B3960] text-slate-200 text-xs py-1.5 px-4 border-b border-blue-900/50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>
              RT. 06 / RW. 016 • Perumahan Griya Family 4 • Desa Sarimukti, Kec.
              Cibitung, Kab. Bekasi
            </span>
          </div>
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-300 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                Aktif: {currentUser.name} (
                {currentUser.role === "warga"
                  ? `Warga ${currentUser.noRumah}`
                  : currentUser.role.replace("_", " ").toUpperCase()}
                )
              </span>
            ) : (
              <span className="text-amber-300">
                Mode Pengunjung Umum (Login warga untuk akses penuh)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-[#0F4C81] text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
          <div
            onClick={() => setActiveTab("dashboard")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl bg-white text-[#0F4C81] flex flex-col items-center justify-center font-extrabold shadow-sm shrink-0">
              <span className="text-[10px] leading-none uppercase tracking-wider text-emerald-700">
                RT.06
              </span>
              <span className="text-base leading-tight">GF4</span>
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight leading-snug">
                Portal Warga RT. 06 / RW. 016
              </h1>
              <p className="text-xs text-blue-100">
                Perumahan Griya Family 4 • Sarimukti, Cibitung
              </p>
            </div>
          </div>

          {/* Action Buttons Right */}
          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                onClick={() => setShowMenuEditor(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-800 hover:bg-blue-700 text-xs font-semibold border border-blue-600 transition"
              >
                <Settings className="w-4 h-4" />
                Modifikasi Menu
              </button>
            )}

            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="hidden md:block text-right">
                  <div className="text-xs font-bold leading-tight">
                    {currentUser.name}
                  </div>
                  <div className="text-[11px] text-emerald-300">
                    {currentUser.role === "warga"
                      ? `Rumah ${currentUser.noRumah}`
                      : currentUser.role.replace("_", " ").toUpperCase()}
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Keluar</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#047857] hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
              >
                <LogIn className="w-4 h-4" />
                <span>Login Warga / Pengurus</span>
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-blue-800 hover:bg-blue-700 text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Settings className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Bar */}
        <nav className="hidden lg:block bg-[#0C3F6B] border-t border-blue-800">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto">
            {visibleMenus.map((item) => {
              const active = activeTab === item.id;
              const isLockedPublic =
                !isLoggedIn && (item.id === "keuangan" || item.id === "warga");
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-3 text-xs font-semibold border-b-2 whitespace-nowrap transition ${
                    active
                      ? "border-emerald-400 text-white bg-blue-900/60"
                      : "border-transparent text-blue-100 hover:text-white hover:bg-blue-800/40"
                  }`}
                >
                  {getMenuIcon(item.id)}
                  <span>{item.label}</span>
                  {isLockedPublic && (
                    <Lock className="w-3 h-3 text-amber-300" />
                  )}
                  {!item.visible && isAdmin && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500 text-slate-900">
                      Hidden
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0C3F6B] border-t border-blue-800 px-4 py-3 space-y-1">
            {visibleMenus.map((item) => {
              const isLockedPublic =
                !isLoggedIn && (item.id === "keuangan" || item.id === "warga");
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                    activeTab === item.id
                      ? "bg-[#047857] text-white"
                      : "text-blue-100 hover:bg-blue-800"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {getMenuIcon(item.id)}
                    {item.label}
                  </span>
                  {isLockedPublic && (
                    <Lock className="w-3.5 h-3.5 text-amber-300" />
                  )}
                </button>
              );
            })}
            {isAdmin && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowMenuEditor(true);
                }}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold bg-amber-500 text-slate-900 mt-2"
              >
                <Settings className="w-4 h-4" />
                Modifikasi Menu (Admin)
              </button>
            )}
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {activeTab === "dashboard" && (
          <DashboardView
            profile={profile}
            financialSummary={financialSummary}
            wargaList={wargaList}
            akunWargaList={akunWargaList}
            iuranPayments={iuranPayments}
            periodeList={periodeList}
            inventarisList={inventarisList}
            pengumuman={pengumuman}
            setPengumuman={setPengumuman}
            programs={programs}
            isLoggedIn={isLoggedIn}
            isPengurus={isPengurus}
            isKetuaRT={isKetuaRT}
            isAdmin={isAdmin}
            currentUser={currentUser}
            onOpenLogin={() => setShowLoginModal(true)}
            onNavigate={setActiveTab}
            showNotification={showNotification}
          />
        )}

        {activeTab === "profil" && (
          <ProfilView
            profile={profile}
            setProfile={setProfile}
            isLoggedIn={isLoggedIn}
            isAdmin={isAdmin}
            isKetuaRT={isKetuaRT}
            onOpenLogin={() => setShowLoginModal(true)}
            showNotification={showNotification}
          />
        )}

        {activeTab === "keuangan" &&
          (!isLoggedIn ? (
            <RestrictedAccessView
              title="Akses Keuangan & Status Iuran Terkunci"
              description="Untuk menjaga privasi data keuangan dan status iuran warga RT. 06 / RW. 016 Griya Family 4, rincian kas dan iuran hanya dapat diakses oleh warga yang telah memiliki akun resmi."
              onOpenLogin={() => setShowLoginModal(true)}
            />
          ) : (
            <KeuanganView
              currentUser={currentUser}
              isPengurus={isPengurus}
              isAdmin={isAdmin}
              isKetuaRT={isKetuaRT}
              isBendahara={isBendahara}
              isWarga={isWarga}
              wargaList={wargaList}
              bloks={bloks}
              setBloks={setBloks}
              periodeList={periodeList}
              setPeriodeList={setPeriodeList}
              iuranPayments={iuranPayments}
              setIuranPayments={setIuranPayments}
              kasLainnya={kasLainnya}
              setKasLainnya={setKasLainnya}
              financialSummary={financialSummary}
              pengumuman={pengumuman}
              setPengumuman={setPengumuman}
              showNotification={showNotification}
            />
          ))}

        {activeTab === "inventaris" &&
          (isPengurus ? (
            <InventarisView
              inventarisList={inventarisList}
              setInventarisList={setInventarisList}
              isPengurus={isPengurus}
              showNotification={showNotification}
            />
          ) : (
            <RestrictedAccessView
              title="Menu Aset Inventaris Khusus Pengurus"
              description="Pengelolaan dan pendataan aset inventaris RT. 06 hanya dapat diakses oleh Pengurus RT (Ketua RT, Bendahara, atau Admin)."
              onOpenLogin={() => setShowLoginModal(true)}
            />
          ))}

        {activeTab === "warga" &&
          (!isPengurus ? (
            <RestrictedAccessView
              title="Database Warga Khusus Pengurus RT"
              description="Data induk kepala keluarga dan nomor rumah warga Perumahan Griya Family 4 hanya dapat diakses oleh Pengurus RT."
              onOpenLogin={() => setShowLoginModal(true)}
            />
          ) : (
            <DatabaseWargaView
              wargaList={wargaList}
              setWargaList={setWargaList}
              bloks={bloks}
              setBloks={setBloks}
              akunWargaList={akunWargaList}
              isPengurus={isPengurus}
              isKetuaRT={isKetuaRT}
              isAdmin={isAdmin}
              onNavigate={setActiveTab}
              showNotification={showNotification}
            />
          ))}

        {activeTab === "akun_warga" &&
          (isKetuaRT || isAdmin ? (
            <KelolaAkunWargaView
              wargaList={wargaList}
              akunWargaList={akunWargaList}
              setAkunWargaList={setAkunWargaList}
              currentUser={currentUser}
              showNotification={showNotification}
            />
          ) : (
            <RestrictedAccessView
              title="Khusus Ketua RT & Admin"
              description="Pembuatan dan pengelolaan akun login warga hanya dapat dilakukan oleh Ketua RT. 06 atau Admin sistem."
              onOpenLogin={() => setShowLoginModal(true)}
            />
          ))}

        {activeTab === "program" && (
          <ProgramView
            programs={programs}
            setPrograms={setPrograms}
            isPengurus={isPengurus}
            isKetuaRT={isKetuaRT}
            isAdmin={isAdmin}
            showNotification={showNotification}
          />
        )}

        {activeTab === "absensi" &&
          (!isLoggedIn ? (
            <RestrictedAccessView
              title="Menu Absensi Kegiatan Khusus Warga Terdaftar"
              description="Rekap kehadiran warga pada kegiatan Kerja Bakti, Ronda Tiap Gang, dan Rapat Warga hanya dapat dilihat setelah Anda login ke portal."
              onOpenLogin={() => setShowLoginModal(true)}
            />
          ) : (
            <AbsensiView
              absensiList={absensiList}
              setAbsensiList={setAbsensiList}
              wargaList={wargaList}
              isLoggedIn={isLoggedIn}
              isPengurus={isPengurus}
              isKetuaRT={isKetuaRT}
              isAdmin={isAdmin}
              showNotification={showNotification}
            />
          ))}

        {activeTab === "galeri" && (
          <GaleriView
            galeriList={galeriList}
            setGaleriList={setGaleriList}
            isPengurus={isPengurus}
            showNotification={showNotification}
          />
        )}

        {activeTab === "administrasi" && (
          <AdministrasiView
            suratList={suratList}
            setSuratList={setSuratList}
            wargaList={wargaList}
            currentUser={currentUser}
            isLoggedIn={isLoggedIn}
            isKetuaRT={isKetuaRT}
            isAdmin={isAdmin}
            onOpenLogin={() => setShowLoginModal(true)}
            showNotification={showNotification}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <p className="text-white font-semibold">
              Sistem Informasi Lingkungan RT. 06 / RW. 016 • Perumahan Griya
              Family 4
            </p>
            <p className="mt-0.5">
              Desa Sarimukti, Kecamatan Cibitung, Kabupaten Bekasi, Provinsi
              Jawa Barat 17520
            </p>
          </div>
          <div className="text-center sm:text-right">
            <p>Transparansi Kas • Pelayanan Warga • Gotong Royong</p>
            <p className="text-slate-500 mt-0.5">
              © 2026 Pengurus RT. 06 Griya Family 4
            </p>
          </div>
        </div>
      </footer>

      {/* Modal Login Warga & Pengurus */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          akunWargaList={akunWargaList}
          onLoginSuccess={(userObj) => {
            setCurrentUser(userObj);
            setShowLoginModal(false);
            showNotification(`Selamat datang, ${userObj.name}!`);
          }}
        />
      )}

      {/* Modal Modifikasi Menu (Khusus Admin) */}
      {showMenuEditor && isAdmin && (
        <MenuEditorModal
          menuItems={menuItems}
          setMenuItems={setMenuItems}
          onClose={() => setShowMenuEditor(false)}
          showNotification={showNotification}
        />
      )}
    </div>
  );
}

// ============================================================================
// 1. DASHBOARD / BERANDA VIEW (TRANSPARAN & MUDAH DIPAHAMI)
// ============================================================================

function DashboardView({
  profile,
  financialSummary,
  wargaList,
  akunWargaList,
  iuranPayments,
  periodeList,
  inventarisList,
  pengumuman,
  setPengumuman,
  programs,
  isLoggedIn,
  isPengurus,
  isKetuaRT,
  isAdmin,
  currentUser,
  onOpenLogin,
  onNavigate,
  showNotification,
}) {
  const [showAddAnn, setShowAddAnn] = useState(false);
  const [judulAnn, setJudulAnn] = useState("");
  const [kategoriAnn, setKategoriAnn] = useState("Informasi Umum");
  const [isiAnn, setIsiAnn] = useState("");

  // Periode aktif untuk ringkasan dashboard
  const activeDashboardPeriode = periodeList.includes("November 2026")
    ? "November 2026"
    : periodeList[periodeList.length - 1] || "November 2026";

  const rekapPeriodeDashboard = useMemo(() => {
    const lunasCount = wargaList.filter((w) =>
      iuranPayments.some(
        (p) =>
          p.noRumah.toLowerCase() === w.noRumah.toLowerCase() &&
          p.periode === activeDashboardPeriode &&
          p.statusVerifikasi === "Terverifikasi",
      ),
    ).length;
    const menungguCount = wargaList.filter((w) =>
      iuranPayments.some(
        (p) =>
          p.noRumah.toLowerCase() === w.noRumah.toLowerCase() &&
          p.periode === activeDashboardPeriode &&
          p.statusVerifikasi === "Menunggu Verifikasi",
      ),
    ).length;
    const belumCount = Math.max(
      0,
      wargaList.length - lunasCount - menungguCount,
    );
    const persentase =
      wargaList.length > 0
        ? Math.round((lunasCount / wargaList.length) * 100)
        : 0;
    return { lunasCount, menungguCount, belumCount, persentase };
  }, [wargaList, iuranPayments, activeDashboardPeriode]);

  const statusSayaPeriodeIni = useMemo(() => {
    if (currentUser?.role !== "warga") return null;
    const found = iuranPayments.find(
      (p) =>
        p.noRumah.toLowerCase() === currentUser.noRumah.toLowerCase() &&
        p.periode === activeDashboardPeriode,
    );
    if (!found) return "BELUM LUNAS";
    return found.statusVerifikasi === "Terverifikasi"
      ? "LUNAS"
      : "MENUNGGU VERIFIKASI";
  }, [currentUser, iuranPayments, activeDashboardPeriode]);

  const handleAddAnnouncement = (e) => {
    e.preventDefault();
    if (!judulAnn.trim() || !isiAnn.trim()) return;
    const newItem = {
      id: `ann-${Date.now()}`,
      judul: judulAnn.trim(),
      tanggal: new Date().toISOString().split("T")[0],
      kategori: kategoriAnn,
      penulis: isKetuaRT ? "Ketua RT. 06" : "Admin RT. 06",
      isi: isiAnn.trim(),
    };
    setPengumuman([newItem, ...pengumuman]);
    setJudulAnn("");
    setIsiAnn("");
    setShowAddAnn(false);
    showNotification("Pengumuman baru berhasil dipublikasikan ke warga.");
  };

  const handleDeleteAnn = (id) => {
    setPengumuman(pengumuman.filter((item) => item.id !== id));
    showNotification("Pengumuman dihapus.", "info");
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="bg-[#0F4C81] text-white rounded-2xl p-6 sm:p-8 shadow-sm border border-blue-900">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-600/30 border border-emerald-400/40 text-emerald-200 text-xs font-semibold">
              Wilayah RT. {profile.rt} / RW. {profile.rw} • Desa Sarimukti,
              Cibitung
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Portal Transparansi & Layanan Warga {profile.perumahan}
            </h2>
            <p className="text-sm text-blue-100 leading-relaxed">
              Pantau saldo kas RT, rincian alokasi iuran bulanan warga, dana
              sosial kematian, jadwal ronda & kerja bakti, serta pengajuan surat
              pengantar dalam satu pintu.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {!isLoggedIn ? (
              <button
                onClick={onOpenLogin}
                className="px-5 py-3 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm flex items-center gap-2 transition"
              >
                <LogIn className="w-4 h-4" />
                Login Akun Warga
              </button>
            ) : (
              <>
                <button
                  onClick={() => onNavigate("keuangan")}
                  className="px-4 py-2.5 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 transition"
                >
                  <Wallet className="w-4 h-4" />
                  Bayar / Cek Iuran
                </button>
                <button
                  onClick={() => onNavigate("administrasi")}
                  className="px-4 py-2.5 rounded-xl bg-white text-[#0F4C81] hover:bg-blue-50 font-semibold text-xs sm:text-sm flex items-center gap-2 transition"
                >
                  <FileText className="w-4 h-4" />
                  Ajukan Surat
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Ringkasan 3 Kartu Utama */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase">
              Total Saldo Kas RT. 06
            </span>
            <Wallet className="w-5 h-5 text-[#047857]" />
          </div>
          {isLoggedIn ? (
            <>
              <div className="text-xl font-extrabold text-slate-900">
                {formatRupiah(financialSummary.saldoAkhir)}
              </div>
              <p className="text-xs text-emerald-700 mt-1">
                Masuk {formatRupiah(financialSummary.totalPemasukan)} • Keluar{" "}
                {formatRupiah(financialSummary.totalKeluar)}
              </p>
            </>
          ) : (
            <>
              <div className="text-base font-bold text-slate-400 flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-amber-600" /> Khusus Warga Login
              </div>
              <button
                onClick={onOpenLogin}
                className="text-xs text-[#0F4C81] font-semibold hover:underline mt-1"
              >
                Masuk untuk melihat kas →
              </button>
            </>
          )}
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase">
              Kepatuhan Iuran ({activeDashboardPeriode})
            </span>
            <CheckCircle2 className="w-5 h-5 text-[#0F4C81]" />
          </div>
          {isLoggedIn ? (
            <>
              <div className="text-xl font-extrabold text-slate-900">
                {rekapPeriodeDashboard.lunasCount} / {wargaList.length} Rumah (
                {rekapPeriodeDashboard.persentase}%)
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-2">
                <div
                  className="h-full bg-[#047857]"
                  style={{ width: `${rekapPeriodeDashboard.persentase}%` }}
                />
              </div>
            </>
          ) : (
            <>
              <div className="text-xl font-extrabold text-slate-900">
                {wargaList.length} KK Terdata
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {akunWargaList.length} akun warga aktif di portal
              </p>
            </>
          )}
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase">
              Program & Aset RT
            </span>
            <Package className="w-5 h-5 text-amber-600" />
          </div>
          <div className="text-xl font-extrabold text-slate-900">
            {programs.length} Program • {inventarisList.length} Jenis Aset
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {programs.filter((p) => p.status === "Selesai").length} program
            selesai •{" "}
            {isLoggedIn
              ? "Lihat daftar aset di bawah"
              : "Login untuk lihat daftar aset"}
          </p>
        </div>
      </div>

      {/* Panel Transparansi Alokasi Iuran Bulanan Rp 50.000 */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-[#047857] flex items-center justify-center">
              <PieChart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Transparansi Rincian Iuran Bulanan Warga (Rp 50.000 / Bulan)
              </h3>
              <p className="text-xs text-slate-500">
                Setiap pembayaran iuran bulanan Rp 50.000 otomatis dialokasikan
                secara transparan ke 6 pos berikut:
              </p>
            </div>
          </div>
          {isLoggedIn && (
            <button
              onClick={() => onNavigate("keuangan")}
              className="text-xs font-bold text-[#0F4C81] hover:underline self-start sm:self-center"
            >
              Lihat Laporan Keuangan Lengkap →
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {RINCIAN_IURAN_BULANAN.map((pos) => (
            <div
              key={pos.label}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
            >
              <span className="text-xs font-semibold text-slate-600 leading-snug">
                {pos.label}
              </span>
              <div className="mt-2">
                <span className="text-base font-extrabold text-[#0F4C81]">
                  {formatRupiah(pos.nominal)}
                </span>
                <span className="block text-[10px] text-slate-400">
                  per rumah / bulan
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daftar Aset Inventaris RT (Dapat dilihat warga setelah login di Beranda) */}
      {isLoggedIn && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Daftar Aset & Inventaris Milik RT. 06
                </h3>
                <p className="text-xs text-slate-500">
                  Transparansi barang inventaris bersama warga Perumahan Griya
                  Family 4 ({inventarisList.length} jenis barang)
                </p>
              </div>
            </div>
            {isPengurus && (
              <button
                onClick={() => onNavigate("inventaris")}
                className="text-xs font-bold text-[#0F4C81] hover:underline"
              >
                Kelola Aset Inventaris →
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {inventarisList.map((inv) => (
              <div
                key={inv.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-32 bg-slate-100 flex items-center justify-center overflow-hidden relative">
                    {inv.fotoData ? (
                      <img
                        src={inv.fotoData}
                        alt={inv.nama}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center p-3 text-slate-400">
                        <Package className="w-8 h-8 mx-auto mb-1 text-[#0F4C81]/60" />
                        <span className="text-[10px] block">
                          {inv.fotoNama || "Inventaris RT. 06"}
                        </span>
                      </div>
                    )}
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#0F4C81] text-white">
                      {inv.jumlah} Unit
                    </span>
                  </div>
                  <div className="p-3.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold mb-1 ${
                        inv.kondisi === "Baik"
                          ? "bg-emerald-100 text-emerald-800"
                          : inv.kondisi === "Perlu Perbaikan"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {inv.kondisi}
                    </span>
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm leading-snug">
                      {inv.nama}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Lokasi: {inv.lokasi}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Papan Pengumuman Warga */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0F4C81] flex items-center justify-center">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Papan Pengumuman Warga RT. 06
              </h3>
              <p className="text-xs text-slate-500">
                Informasi resmi dari Ketua RT dan Pengurus Griya Family 4
              </p>
            </div>
          </div>

          {(isKetuaRT || isAdmin) && (
            <button
              onClick={() => setShowAddAnn(!showAddAnn)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold transition"
            >
              <Plus className="w-4 h-4" />
              Buat Pengumuman
            </button>
          )}
        </div>

        {showAddAnn && (isKetuaRT || isAdmin) && (
          <form
            onSubmit={handleAddAnnouncement}
            className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Judul Pengumuman
                </label>
                <input
                  type="text"
                  required
                  value={judulAnn}
                  onChange={(e) => setJudulAnn(e.target.value)}
                  placeholder="Contoh: Jadwal Kerja Bakti Minggu Ini"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kategori
                </label>
                <select
                  value={kategoriAnn}
                  onChange={(e) => setKategoriAnn(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="Informasi Umum">Informasi Umum</option>
                  <option value="Kegiatan Warga">Kegiatan Warga</option>
                  <option value="Keuangan">Keuangan</option>
                  <option value="Keamanan">Keamanan</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Isi Pengumuman
              </label>
              <textarea
                rows="3"
                required
                value={isiAnn}
                onChange={(e) => setIsiAnn(e.target.value)}
                placeholder="Tulis detail informasi untuk warga..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddAnn(false)}
                className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#047857] text-white text-xs font-semibold"
              >
                Publikasikan
              </button>
            </div>
          </form>
        )}

        <div className="space-y-4">
          {pengumuman.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white transition"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-[#0F4C81]">
                    {item.kategori}
                  </span>
                  <span className="text-xs text-slate-500">
                    {item.tanggal} • oleh {item.penulis}
                  </span>
                </div>
                {(isKetuaRT || isAdmin) && (
                  <button
                    onClick={() => handleDeleteAnn(item.id)}
                    className="text-xs text-red-600 hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                )}
              </div>
              <h4 className="font-bold text-slate-900 text-base mb-1">
                {item.judul}
              </h4>
              <p className="text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                {item.isi}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. PROFIL RT & PENGURUS VIEW
// ============================================================================

function ProfilView({
  profile,
  setProfile,
  isLoggedIn,
  isAdmin,
  isKetuaRT,
  onOpenLogin,
  showNotification,
}) {
  const canEditProfile = isAdmin || isKetuaRT;
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [visiInput, setVisiInput] = useState(profile.visi);
  const [misiText, setMisiText] = useState(profile.misi.join("\n"));

  const [showPengurusForm, setShowPengurusForm] = useState(false);
  const [editingPengurusId, setEditingPengurusId] = useState(null);
  const [jabatanInput, setJabatanInput] = useState("");
  const [namaInput, setNamaInput] = useState("");
  const [blokInput, setBlokInput] = useState("");
  const [hpInput, setHpInput] = useState("");
  const [periodeInput, setPeriodeInput] = useState("2025 - 2028");

  useEffect(() => {
    setVisiInput(profile.visi);
    setMisiText(profile.misi.join("\n"));
  }, [profile]);

  const handleSaveVisiMisi = (e) => {
    e.preventDefault();
    const parsedMisi = misiText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    setProfile((prev) => ({
      ...prev,
      visi: visiInput.trim() || prev.visi,
      misi: parsedMisi.length > 0 ? parsedMisi : prev.misi,
    }));
    setIsEditingInfo(false);
    showNotification("Visi & Misi RT. 06 berhasil diperbarui.");
  };

  const resetPengurusForm = () => {
    setEditingPengurusId(null);
    setJabatanInput("");
    setNamaInput("");
    setBlokInput("");
    setHpInput("");
    setPeriodeInput("2025 - 2028");
    setShowPengurusForm(false);
  };

  const handleSavePengurus = (e) => {
    e.preventDefault();
    if (!jabatanInput.trim() || !namaInput.trim()) return;
    if (editingPengurusId) {
      setProfile((prev) => ({
        ...prev,
        pengurus: prev.pengurus.map((item) =>
          item.id === editingPengurusId
            ? {
                ...item,
                jabatan: jabatanInput.trim(),
                nama: namaInput.trim(),
                blok: blokInput.trim() || "-",
                hp: hpInput.trim() || "-",
                periode: periodeInput.trim() || "2025 - 2028",
              }
            : item,
        ),
      }));
      showNotification("Data pengurus berhasil diperbarui.");
    } else {
      const newPengurus = {
        id: `p-${Date.now()}`,
        jabatan: jabatanInput.trim(),
        nama: namaInput.trim(),
        blok: blokInput.trim() || "-",
        hp: hpInput.trim() || "-",
        periode: periodeInput.trim() || "2025 - 2028",
      };
      setProfile((prev) => ({
        ...prev,
        pengurus: [...prev.pengurus, newPengurus],
      }));
      showNotification("Anggota pengurus baru berhasil ditambahkan.");
    }
    resetPengurusForm();
  };

  const handleEditPengurus = (item) => {
    setEditingPengurusId(item.id);
    setJabatanInput(item.jabatan);
    setNamaInput(item.nama);
    setBlokInput(item.blok);
    setHpInput(item.hp);
    setPeriodeInput(item.periode || "2025 - 2028");
    setShowPengurusForm(true);
  };

  const handleDeletePengurus = (id) => {
    setProfile((prev) => ({
      ...prev,
      pengurus: prev.pengurus.filter((item) => item.id !== id),
    }));
    showNotification("Anggota pengurus dihapus dari struktur.", "info");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Profil Wilayah & Identitas RT
            </h2>
            <p className="text-xs text-slate-500">
              Informasi resmi kepengurusan lingkungan Perumahan Griya Family 4
            </p>
          </div>
          {canEditProfile && (
            <button
              onClick={() => setIsEditingInfo(!isEditingInfo)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-800"
            >
              <Edit3 className="w-3.5 h-3.5 text-[#0F4C81]" />
              {isEditingInfo ? "Tutup Edit Visi/Misi" : "Edit Visi & Misi"}
            </button>
          )}
        </div>

        {isEditingInfo && canEditProfile && (
          <form
            onSubmit={handleSaveVisiMisi}
            className="my-5 p-4 rounded-xl bg-blue-50/60 border border-blue-200 space-y-3"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Visi RT. 06
              </label>
              <input
                type="text"
                required
                value={visiInput}
                onChange={(e) => setVisiInput(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Misi RT. 06 (1 baris = 1 poin misi)
              </label>
              <textarea
                rows="4"
                required
                value={misiText}
                onChange={(e) => setMisiText(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsEditingInfo(false)}
                className="px-3.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#0F4C81] text-white text-xs font-semibold"
              >
                Simpan Visi & Misi
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3 text-sm">
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="text-slate-500">Rukun Tetangga / RW</span>
              <span className="font-bold text-slate-900">
                RT. {profile.rt} / RW. {profile.rw}
              </span>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="text-slate-500">Perumahan</span>
              <span className="font-bold text-slate-900">
                {profile.perumahan}
              </span>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="text-slate-500">Desa / Kelurahan</span>
              <span className="font-bold text-slate-900">{profile.desa}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="text-slate-500">Kecamatan</span>
              <span className="font-bold text-slate-900">
                {profile.kecamatan}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Kabupaten / Provinsi</span>
              <span className="font-bold text-slate-900">
                {profile.kabupaten}, {profile.provinsi}
              </span>
            </div>
          </div>

          <div className="bg-blue-50/60 rounded-xl p-5 border border-blue-100 space-y-3">
            <h3 className="font-bold text-[#0F4C81] text-base">
              Visi & Misi Pengurus RT. 06
            </h3>
            <p className="text-sm text-slate-700 italic">"{profile.visi}"</p>
            <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
              {profile.misi.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Struktur Pengurus */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            Struktur Pengurus RT. 06 / RW. 016
          </h3>
          {canEditProfile && (
            <button
              onClick={() => {
                if (showPengurusForm) resetPengurusForm();
                else setShowPengurusForm(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold"
            >
              <Plus className="w-4 h-4" />
              {showPengurusForm ? "Tutup Form Pengurus" : "Tambah Pengurus"}
            </button>
          )}
        </div>

        {showPengurusForm && canEditProfile && (
          <form
            onSubmit={handleSavePengurus}
            className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
          >
            <h4 className="text-xs font-bold text-[#0F4C81] uppercase">
              {editingPengurusId
                ? "Edit Data Pengurus"
                : "Tambah Anggota Pengurus Baru"}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Jabatan *
                </label>
                <input
                  type="text"
                  required
                  value={jabatanInput}
                  onChange={(e) => setJabatanInput(e.target.value)}
                  placeholder="Contoh: Bendahara RT"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={namaInput}
                  onChange={(e) => setNamaInput(e.target.value)}
                  placeholder="Nama pengurus"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Blok / No. Rumah
                </label>
                <input
                  type="text"
                  value={blokInput}
                  onChange={(e) => setBlokInput(e.target.value)}
                  placeholder="Blok C1 / No. 01"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  No. HP / WA
                </label>
                <input
                  type="text"
                  value={hpInput}
                  onChange={(e) => setHpInput(e.target.value)}
                  placeholder="0812-xxxx-xxxx"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Periode
                </label>
                <input
                  type="text"
                  value={periodeInput}
                  onChange={(e) => setPeriodeInput(e.target.value)}
                  placeholder="2025 - 2028"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={resetPengurusForm}
                className="px-3.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#047857] text-white text-xs font-semibold"
              >
                {editingPengurusId ? "Simpan Perubahan" : "Simpan Pengurus"}
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profile.pengurus.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#0F4C81] text-white text-[11px] font-semibold">
                    {p.jabatan}
                  </span>
                  {canEditProfile && (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEditPengurus(p)}
                        className="p-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100"
                        title="Edit Pengurus"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeletePengurus(p.id)}
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                        title="Hapus Pengurus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
                <h4 className="font-bold text-slate-900 text-base">{p.nama}</h4>
                <p className="text-xs text-slate-600 mt-1">{p.blok}</p>
                {p.periode && (
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Masa Bakti: {p.periode}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between gap-1.5 text-xs font-medium mt-3 pt-2 border-t border-slate-100">
                {isLoggedIn ? (
                  <div className="flex items-center gap-1.5 text-emerald-700">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{p.hp}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenLogin}
                    className="inline-flex items-center gap-1.5 text-amber-700 hover:underline"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Login untuk lihat No. WhatsApp</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. KEUANGAN & IURAN VIEW (BENDAHARA & WARGA LOGIN)
// ============================================================================

function KeuanganView({
  currentUser,
  isPengurus,
  isAdmin,
  isKetuaRT,
  isBendahara,
  isWarga,
  wargaList,
  bloks,
  setBloks,
  periodeList,
  setPeriodeList,
  iuranPayments,
  setIuranPayments,
  kasLainnya,
  setKasLainnya,
  financialSummary,
  pengumuman,
  setPengumuman,
  showNotification,
}) {
  const canManageFinance = isBendahara || isAdmin;
  const [subTab, setSubTab] = useState("status_iuran"); // 'status_iuran' | 'matriks_tahunan' | 'riwayat_bayar' | 'buku_kas'

  // Filter Periode, Blok & Status pada Status Iuran
  const [selectedPeriode, setSelectedPeriode] = useState(
    periodeList.includes("November 2026")
      ? "November 2026"
      : periodeList[0] || "November 2026",
  );
  const [filterBlok, setFilterBlok] = useState("SEMUA");
  const [filterStatusIuran, setFilterStatusIuran] = useState("SEMUA"); // 'SEMUA' | 'LUNAS' | 'BELUM LUNAS' | 'MENUNGGU VERIFIKASI'

  // Filter pada Matriks Iuran Tahunan (Per Warga Per Tahun & Filter Bulan)
  const [matriksTahun, setMatriksTahun] = useState("2026");
  const [matriksBulanFilter, setMatriksBulanFilter] = useState("SEMUA"); // 'SEMUA' | '01'..'12'
  const [matriksBlokFilter, setMatriksBlokFilter] = useState("SEMUA");
  const [matriksSearch, setMatriksSearch] = useState("");

  // Filter & Search pada Riwayat Pembayaran
  const [searchRiwayat, setSearchRiwayat] = useState("");
  const [filterRiwayatPeriode, setFilterRiwayatPeriode] = useState("SEMUA");
  const [filterRiwayatStatus, setFilterRiwayatStatus] = useState("SEMUA");
  const [filterRiwayatMetode, setFilterRiwayatMetode] = useState("SEMUA");

  // Filter & Search pada Buku Kas Umum
  const [searchKas, setSearchKas] = useState("");
  const [filterKasTipe, setFilterKasTipe] = useState("SEMUA"); // 'SEMUA' | 'masuk' | 'keluar'
  const [filterKasBulan, setFilterKasBulan] = useState(""); // YYYY-MM

  // Tambah Periode Baru (Admin / Bendahara)
  const [showAddPeriode, setShowAddPeriode] = useState(false);
  const [newPeriodeMonthVal, setNewPeriodeMonthVal] = useState("2027-02");

  // Form Input Pembayaran Iuran (Format Periode Bulan & Tahun type="month" YYYY-MM)
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [editingPaymentId, setEditingPaymentId] = useState(null);
  const [formNoRumah, setFormNoRumah] = useState(
    isWarga ? currentUser.noRumah : "",
  );
  const [formNamaKK, setFormNamaKK] = useState(isWarga ? currentUser.name : "");
  const [formPeriodeMonth, setFormPeriodeMonth] = useState("2026-11"); // YYYY-MM
  const [formNominal, setFormNominal] = useState("50000");
  const [formTglBayar, setFormTglBayar] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [formMetode, setFormMetode] = useState("Transfer Bank");
  const [formBuktiNama, setFormBuktiNama] = useState("");
  const [formBuktiData, setFormBuktiData] = useState("");
  const [duplicateError, setDuplicateError] = useState("");

  // Confirm delete inline state
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [confirmDeleteKasId, setConfirmDeleteKasId] = useState(null);

  // Modal Preview Bukti Pembayaran
  const [previewBukti, setPreviewBukti] = useState(null);

  // Form Buku Kas Umum (Tambah / Edit Pengeluaran atau Pemasukan Lain)
  const [editingKasId, setEditingKasId] = useState(null);
  const [kasKeterangan, setKasKeterangan] = useState("");
  const [kasTipe, setKasTipe] = useState("keluar");
  const [kasNominal, setKasNominal] = useState("");
  const [kasTanggal, setKasTanggal] = useState(
    new Date().toISOString().split("T")[0],
  );

  // Sinkronkan default rumah jika user adalah warga
  useEffect(() => {
    if (isWarga && !editingPaymentId) {
      setFormNoRumah(currentUser.noRumah);
      setFormNamaKK(currentUser.name);
    }
  }, [isWarga, currentUser, editingPaymentId]);

  const formattedFormPeriode = useMemo(
    () => formatMonthValueToPeriode(formPeriodeMonth),
    [formPeriodeMonth],
  );

  // Validasi real-time apakah pembayaran double (No Rumah + Periode sama)
  const existingDuplicatePayment = useMemo(() => {
    const cleanRumah = formNoRumah.trim().toLowerCase();
    if (!cleanRumah || !formPeriodeMonth) return null;
    const targetPeriode =
      formatMonthValueToPeriode(formPeriodeMonth).toLowerCase();
    return iuranPayments.find(
      (item) =>
        item.id !== editingPaymentId &&
        item.noRumah.trim().toLowerCase() === cleanRumah &&
        (item.periode.trim().toLowerCase() === targetPeriode ||
          parsePeriodeToMonthValue(item.periode) === formPeriodeMonth) &&
        item.tipeTransaksi === "Iuran Bulanan",
    );
  }, [iuranPayments, formNoRumah, formPeriodeMonth, editingPaymentId]);

  const handleAddPeriode = (e) => {
    e.preventDefault();
    const clean = formatMonthValueToPeriode(newPeriodeMonthVal);
    if (!clean) return;
    if (periodeList.some((p) => p.toLowerCase() === clean.toLowerCase())) {
      showNotification(`Periode "${clean}" sudah tersedia.`, "info");
      return;
    }
    const updated = [...periodeList, clean];
    setPeriodeList(updated);
    setSelectedPeriode(clean);
    setFormPeriodeMonth(newPeriodeMonthVal);
    setShowAddPeriode(false);
    showNotification(
      `Periode "${clean}" berhasil ditambahkan ke pilihan periode.`,
    );
  };

  const handleSelectRumahForm = (noRumahVal) => {
    setFormNoRumah(noRumahVal);
    setDuplicateError("");
    const found = wargaList.find(
      (w) => w.noRumah.toLowerCase() === noRumahVal.trim().toLowerCase(),
    );
    if (found) {
      setFormNamaKK(found.namaKK);
      setFormNominal(String(found.iuranWajib || 50000));
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormBuktiNama(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setFormBuktiData(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const resetPaymentForm = () => {
    setEditingPaymentId(null);
    setFormNoRumah(isWarga ? currentUser.noRumah : "");
    setFormNamaKK(isWarga ? currentUser.name : "");
    setFormPeriodeMonth(parsePeriodeToMonthValue(selectedPeriode));
    setFormNominal("50000");
    setFormTglBayar(new Date().toISOString().split("T")[0]);
    setFormMetode("Transfer Bank");
    setFormBuktiNama("");
    setFormBuktiData("");
    setDuplicateError("");
    setShowPaymentForm(false);
  };

  const handleSavePayment = (e) => {
    e.preventDefault();
    setDuplicateError("");
    if (
      !formNoRumah.trim() ||
      !formNamaKK.trim() ||
      !formNominal ||
      !formPeriodeMonth
    )
      return;

    const periodeLabel = formatMonthValueToPeriode(formPeriodeMonth);

    // Pastikan periode otomatis masuk ke daftar periode jika belum ada
    if (
      !periodeList.some((p) => p.toLowerCase() === periodeLabel.toLowerCase())
    ) {
      setPeriodeList((prev) => [...prev, periodeLabel]);
    }

    // Validasi anti-double pembayaran untuk No. Rumah + Periode yang sama
    if (existingDuplicatePayment) {
      const msg = `Pembayaran Ganda Ditolak! Rumah ${existingDuplicatePayment.noRumah} (${existingDuplicatePayment.namaKK}) sudah memiliki catatan Iuran Bulanan periode ${existingDuplicatePayment.periode} (ID: ${existingDuplicatePayment.id}, Status: ${existingDuplicatePayment.statusVerifikasi}).`;
      setDuplicateError(msg);
      showNotification(msg, "error");
      return;
    }

    if (editingPaymentId) {
      setIuranPayments((prev) =>
        prev.map((item) =>
          item.id === editingPaymentId
            ? {
                ...item,
                noRumah: formNoRumah.trim(),
                namaKK: formNamaKK.trim(),
                tipeTransaksi: "Iuran Bulanan",
                periode: periodeLabel,
                nominal: Number(formNominal),
                tglBayar: formTglBayar,
                metode: formMetode,
                buktiNama: formBuktiNama || item.buktiNama,
                buktiData: formBuktiData || item.buktiData,
              }
            : item,
        ),
      );
      showNotification("Data pembayaran iuran berhasil diperbarui.");
    } else {
      const newRecord = {
        id: `IUR-${new Date().getFullYear()}-${String(iuranPayments.length + 1).padStart(3, "0")}`,
        noRumah: formNoRumah.trim(),
        namaKK: formNamaKK.trim(),
        tipeTransaksi: "Iuran Bulanan",
        periode: periodeLabel,
        nominal: Number(formNominal),
        tglBayar: formTglBayar,
        metode: formMetode,
        statusVerifikasi: canManageFinance
          ? "Terverifikasi"
          : "Menunggu Verifikasi",
        diinputOleh: canManageFinance
          ? isBendahara
            ? "Bendahara"
            : "Admin"
          : `Warga (${currentUser.noRumah})`,
        buktiNama: formBuktiNama,
        buktiData: formBuktiData,
      };
      setIuranPayments([newRecord, ...iuranPayments]);
      showNotification(
        canManageFinance
          ? "Pembayaran iuran bulanan berhasil dicatat & langsung terverifikasi."
          : "Konfirmasi pembayaran terkirim! Menunggu verifikasi Bendahara RT.",
      );
    }
    resetPaymentForm();
  };

  const handleEditPayment = (item) => {
    setEditingPaymentId(item.id);
    setFormNoRumah(item.noRumah);
    setFormNamaKK(item.namaKK);
    setFormPeriodeMonth(parsePeriodeToMonthValue(item.periode));
    setFormNominal(String(item.nominal));
    setFormTglBayar(item.tglBayar);
    setFormMetode(item.metode);
    setFormBuktiNama(item.buktiNama || "");
    setFormBuktiData(item.buktiData || "");
    setDuplicateError("");
    setShowPaymentForm(true);
    setSubTab("riwayat_bayar");
  };

  const handleVerifyPayment = (id) => {
    setIuranPayments((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, statusVerifikasi: "Terverifikasi" } : p,
      ),
    );
    showNotification(
      "Pembayaran warga berhasil diverifikasi dan masuk ke saldo kas.",
    );
  };

  const handleDeletePayment = (id) => {
    setIuranPayments((prev) => prev.filter((p) => p.id !== id));
    setConfirmDeleteId(null);
    showNotification("Catatan pembayaran berhasil dihapus.", "info");
  };

  // Riwayat pembayaran terurut & terfilter
  const filteredAndSortedIuranPayments = useMemo(() => {
    return [...iuranPayments]
      .filter((item) => {
        const matchSearch =
          !searchRiwayat.trim() ||
          item.noRumah.toLowerCase().includes(searchRiwayat.toLowerCase()) ||
          item.namaKK.toLowerCase().includes(searchRiwayat.toLowerCase()) ||
          item.id.toLowerCase().includes(searchRiwayat.toLowerCase());
        const matchPeriode =
          filterRiwayatPeriode === "SEMUA" ||
          item.periode === filterRiwayatPeriode;
        const matchStatus =
          filterRiwayatStatus === "SEMUA" ||
          item.statusVerifikasi === filterRiwayatStatus;
        const matchMetode =
          filterRiwayatMetode === "SEMUA" ||
          item.metode === filterRiwayatMetode;
        return matchSearch && matchPeriode && matchStatus && matchMetode;
      })
      .sort((a, b) => {
        const dateA = a.tglBayar || "";
        const dateB = b.tglBayar || "";
        if (dateA !== dateB) return dateB.localeCompare(dateA);
        return String(b.id).localeCompare(String(a.id));
      });
  }, [
    iuranPayments,
    searchRiwayat,
    filterRiwayatPeriode,
    filterRiwayatStatus,
    filterRiwayatMetode,
  ]);

  // Buku kas umum terurut & terfilter
  const filteredAndSortedKasLainnya = useMemo(() => {
    return [...kasLainnya]
      .filter((k) => {
        const matchSearch =
          !searchKas.trim() ||
          k.keterangan.toLowerCase().includes(searchKas.toLowerCase()) ||
          (k.kategori &&
            k.kategori.toLowerCase().includes(searchKas.toLowerCase()));
        const matchTipe = filterKasTipe === "SEMUA" || k.tipe === filterKasTipe;
        const matchBulan =
          !filterKasBulan ||
          (k.tanggal && k.tanggal.startsWith(filterKasBulan));
        return matchSearch && matchTipe && matchBulan;
      })
      .sort((a, b) => {
        const dateA = a.tanggal || "";
        const dateB = b.tanggal || "";
        if (dateA !== dateB) return dateB.localeCompare(dateA);
        return String(b.id).localeCompare(String(a.id));
      });
  }, [kasLainnya, searchKas, filterKasTipe, filterKasBulan]);

  // Status Iuran Bulanan: Menggabungkan Database Warga + Riwayat Pembayaran berdasarkan Periode, Blok & Status
  const statusBulananWarga = useMemo(() => {
    const selectedYm = parsePeriodeToMonthValue(selectedPeriode);
    return wargaList
      .filter((w) => filterBlok === "SEMUA" || w.blok === filterBlok)
      .map((warga) => {
        const payment = iuranPayments.find(
          (p) =>
            p.noRumah.toLowerCase() === warga.noRumah.toLowerCase() &&
            (p.periode === selectedPeriode ||
              parsePeriodeToMonthValue(p.periode) === selectedYm) &&
            p.tipeTransaksi === "Iuran Bulanan",
        );

        let statusBayar = "BELUM LUNAS";
        if (payment) {
          statusBayar =
            payment.statusVerifikasi === "Terverifikasi"
              ? "LUNAS"
              : "MENUNGGU VERIFIKASI";
        }

        return {
          ...warga,
          statusBayar,
          payment,
        };
      })
      .filter(
        (row) =>
          filterStatusIuran === "SEMUA" ||
          row.statusBayar === filterStatusIuran,
      );
  }, [
    wargaList,
    iuranPayments,
    selectedPeriode,
    filterBlok,
    filterStatusIuran,
  ]);

  // Daftar Tahun tersedia untuk Matriks Iuran Tahunan
  const tahunOptions = useMemo(() => {
    const years = new Set(["2025", "2026", "2027"]);
    periodeList.forEach((p) => {
      const ym = parsePeriodeToMonthValue(p);
      if (ym.includes("-")) years.add(ym.split("-")[0]);
    });
    iuranPayments.forEach((p) => {
      const ym = parsePeriodeToMonthValue(p.periode);
      if (ym.includes("-")) years.add(ym.split("-")[0]);
    });
    return Array.from(years).sort();
  }, [periodeList, iuranPayments]);

  // Data Matriks Warga x Bulan Per Tahun
  const matriksTahunanData = useMemo(() => {
    const monthsToDisplay =
      matriksBulanFilter === "SEMUA"
        ? BULAN_INDO.map((nama, idx) => ({
            num: String(idx + 1).padStart(2, "0"),
            nama,
            singkat: nama.slice(0, 3),
          }))
        : BULAN_INDO.map((nama, idx) => ({
            num: String(idx + 1).padStart(2, "0"),
            nama,
            singkat: nama.slice(0, 3),
          })).filter((m) => m.num === matriksBulanFilter);

    const rows = wargaList
      .filter((w) => {
        const matchBlok =
          matriksBlokFilter === "SEMUA" || w.blok === matriksBlokFilter;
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
          const pay = iuranPayments.find(
            (p) =>
              p.noRumah.toLowerCase() === warga.noRumah.toLowerCase() &&
              p.tipeTransaksi === "Iuran Bulanan" &&
              (parsePeriodeToMonthValue(p.periode) === targetYm ||
                p.periode.toLowerCase() === targetLabel.toLowerCase()),
          );
          let status = "BELUM";
          if (pay) {
            status =
              pay.statusVerifikasi === "Terverifikasi" ? "LUNAS" : "MENUNGGU";
          }
          return {
            ...m,
            targetYm,
            targetLabel,
            status,
            payment: pay,
          };
        });
        const totalLunasTahun = monthStatuses.filter(
          (ms) => ms.status === "LUNAS",
        ).length;
        return {
          ...warga,
          monthStatuses,
          totalLunasTahun,
        };
      });

    return { monthsToDisplay, rows };
  }, [
    wargaList,
    iuranPayments,
    matriksTahun,
    matriksBulanFilter,
    matriksBlokFilter,
    matriksSearch,
  ]);

  const rekapBulanan = useMemo(() => {
    const selectedYm = parsePeriodeToMonthValue(selectedPeriode);
    const semuaWargaPeriode = wargaList.map((w) => {
      const p = iuranPayments.find(
        (item) =>
          item.noRumah.toLowerCase() === w.noRumah.toLowerCase() &&
          (item.periode === selectedPeriode ||
            parsePeriodeToMonthValue(item.periode) === selectedYm) &&
          item.tipeTransaksi === "Iuran Bulanan" &&
          item.statusVerifikasi === "Terverifikasi",
      );
      return { ...w, lunas: Boolean(p), payment: p };
    });
    const total = semuaWargaPeriode.length;
    const lunas = semuaWargaPeriode.filter((x) => x.lunas).length;
    const belum = semuaWargaPeriode.filter((x) => !x.lunas);
    const totalTerkumpulPeriode = semuaWargaPeriode.reduce(
      (acc, x) => acc + (x.payment ? Number(x.payment.nominal || 0) : 0),
      0,
    );
    return {
      total,
      lunas,
      belumCount: belum.length,
      belumList: belum,
      totalTerkumpulPeriode,
      semuaWargaPeriode,
    };
  }, [wargaList, iuranPayments, selectedPeriode]);

  // Export Laporan Keuangan Per Bulan ke File Excel (.csv) - Khusus Pengurus
  const handleExportExcelBulanan = () => {
    if (!isPengurus) return;
    const rows = [
      [
        "LAPORAN KEUANGAN & IURAN WARGA RT. 06 / RW. 016 PERUMAHAN GRIYA FAMILY 4",
      ],
      [`Periode Laporan: ${selectedPeriode}`],
      [`Dicetak Tanggal: ${new Date().toLocaleDateString("id-ID")}`],
      [],
      ["RINGKASAN KAS"],
      ["Total Saldo Kas RT. 06", financialSummary.saldoAkhir],
      ["Total Pemasukan Kas", financialSummary.totalPemasukan],
      ["Total Pengeluaran Kas", financialSummary.totalKeluar],
      [
        `Pemasukan Iuran Periode ${selectedPeriode}`,
        rekapBulanan.totalTerkumpulPeriode,
      ],
      [],
      [`DAFTAR STATUS IURAN WARGA PERIODE ${selectedPeriode.toUpperCase()}`],
      [
        "No",
        "No. Rumah",
        "Nama Kepala Keluarga",
        "Tagihan Wajib",
        "Status Pembayaran",
        "Tanggal Bayar",
        "Metode",
        "Nominal Dibayar",
      ],
    ];

    rekapBulanan.semuaWargaPeriode.forEach((w, index) => {
      rows.push([
        index + 1,
        w.noRumah,
        w.namaKK,
        w.iuranWajib,
        w.lunas ? "LUNAS" : "BELUM LUNAS",
        w.payment ? w.payment.tglBayar : "-",
        w.payment ? w.payment.metode : "-",
        w.payment ? w.payment.nominal : 0,
      ]);
    });

    rows.push([]);
    rows.push(["BUKU KAS UMUM (PEMASUKAN LAIN & PENGELUARAN)"]);
    rows.push(["Tanggal", "Keterangan", "Jenis", "Nominal"]);
    sortedKasForExport.forEach((k) => {
      rows.push([k.tanggal, k.keterangan, k.tipe.toUpperCase(), k.nominal]);
    });

    const csvContent =
      "\uFEFF" +
      rows
        .map((r) =>
          r
            .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
            .join(","),
        )
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Laporan_Keuangan_RT06_${selectedPeriode.replace(/\s+/g, "_")}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showNotification(
      `File Excel (.csv) laporan periode ${selectedPeriode} berhasil diunduh.`,
    );
  };

  const sortedKasForExport = useMemo(() => {
    return [...kasLainnya].sort((a, b) =>
      (b.tanggal || "").localeCompare(a.tanggal || ""),
    );
  }, [kasLainnya]);
  // Export Laporan Keuangan Per Bulan ke PDF (Cetak / Save as PDF) - Khusus Pengurus
  const handleExportPdfBulanan = () => {
    if (!isPengurus) return;
    const printWin = window.open("", "_blank", "width=960,height=750");
    if (!printWin) {
      showNotification(
        "Popup diblokir browser. Izinkan popup untuk mencetak laporan PDF.",
        "error",
      );
      return;
    }

    const wargaRowsHtml = rekapBulanan.semuaWargaPeriode
      .map(
        (w, i) => `
        <tr>
          <td style="padding:6px;border:1px solid #cbd5e1;text-align:center;">${i + 1}</td>
          <td style="padding:6px;border:1px solid #cbd5e1;font-weight:bold;">${w.noRumah}</td>
          <td style="padding:6px;border:1px solid #cbd5e1;">${w.namaKK}</td>
          <td style="padding:6px;border:1px solid #cbd5e1;text-align:right;">${formatRupiah(w.iuranWajib)}</td>
          <td style="padding:6px;border:1px solid #cbd5e1;text-align:center;font-weight:bold;color:${w.lunas ? "#047857" : "#b91c1c"};">
            ${w.lunas ? "LUNAS" : "BELUM LUNAS"}
          </td>
          <td style="padding:6px;border:1px solid #cbd5e1;text-align:center;">${w.payment ? w.payment.tglBayar : "-"}</td>
          <td style="padding:6px;border:1px solid #cbd5e1;text-align:center;">${w.payment ? w.payment.metode : "-"}</td>
        </tr>`,
      )
      .join("");

    const kasRowsHtml = sortedKasForExport
      .map(
        (k) => `
        <tr>
          <td style="padding:6px;border:1px solid #cbd5e1;">${k.tanggal}</td>
          <td style="padding:6px;border:1px solid #cbd5e1;">${k.keterangan}</td>
          <td style="padding:6px;border:1px solid #cbd5e1;text-align:center;">${k.tipe.toUpperCase()}</td>
          <td style="padding:6px;border:1px solid #cbd5e1;text-align:right;">${formatRupiah(k.nominal)}</td>
        </tr>`,
      )
      .join("");

    printWin.document.write(`
      <html>
        <head>
          <title>Laporan Keuangan RT. 06 - ${selectedPeriode}</title>
          <style>
            body { font-family: Arial, sans-serif; color: #0f172a; padding: 24px; font-size: 12px; }
            h1, h2, h3 { margin: 0; }
            .header { text-align: center; border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 16px; }
            .summary-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 16px; }
            .box { border: 1px solid #cbd5e1; padding: 10px; border-radius: 6px; background: #f8fafc; }
            table { width: 100%; border-collapse: collapse; margin-top: 8px; margin-bottom: 18px; }
            th { background: #f1f5f9; padding: 7px; border: 1px solid #cbd5e1; text-align: left; font-size: 11px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div style="font-weight:bold;font-size:13px;">PENGURUS RUKUN TETANGGA 06 / RUKUN WARGA 016</div>
            <div style="font-weight:bold;font-size:15px;">PERUMAHAN GRIYA FAMILY 4</div>
            <div style="font-size:11px;color:#475569;">Desa Sarimukti, Kecamatan Cibitung, Kabupaten Bekasi, Jawa Barat 17520</div>
            <div style="margin-top:8px;font-weight:bold;font-size:13px;text-decoration:underline;">LAPORAN KEUANGAN & STATUS IURAN PERIODE ${selectedPeriode.toUpperCase()}</div>
          </div>

          <div class="summary-grid">
            <div class="box">
              <div style="font-size:10px;color:#64748b;">TOTAL SALDO KAS RT. 06</div>
              <div style="font-size:15px;font-weight:bold;color:#0f4c81;">${formatRupiah(financialSummary.saldoAkhir)}</div>
          <div class="summary-grid" style="grid-template-columns: repeat(2, 1fr);">
            <div class="box">
              <div style="font-size:10px;color:#64748b;">TOTAL SALDO KAS RT. 06</div>
              <div style="font-size:15px;font-weight:bold;color:#0f4c81;">${formatRupiah(financialSummary.saldoAkhir)}</div>
            </div>
            <div class="box">
              <div style="font-size:10px;color:#64748b;">TERKUMPUL PERIODE ${selectedPeriode.toUpperCase()}</div>
              <div style="font-size:15px;font-weight:bold;color:#047857;">${formatRupiah(rekapBulanan.totalTerkumpulPeriode)} (${rekapBulanan.lunas}/${rekapBulanan.total} KK)</div>
            </div>
          </div>

          <h3>1. Rekap Status Iuran Bulanan Warga (${selectedPeriode})</h3>
          <table>
            <thead>
              <tr>
                <th style="text-align:center;">No</th>
                <th>No. Rumah</th>
                <th>Nama Kepala Keluarga</th>
                <th style="text-align:right;">Tagihan</th>
                <th style="text-align:center;">Status</th>
                <th style="text-align:center;">Tgl Bayar</th>
                <th style="text-align:center;">Metode</th>
              </tr>
            </thead>
            <tbody>${wargaRowsHtml}</tbody>
          </table>

          <h3>2. Catatan Buku Kas Umum (Pemasukan Lain & Pengeluaran)</h3>
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Keterangan</th>
                <th style="text-align:center;">Jenis</th>
                <th style="text-align:right;">Nominal</th>
              </tr>
            </thead>
            <tbody>${kasRowsHtml}</tbody>
          </table>

          <div style="display:flex;justify-content:space-between;margin-top:28px;text-align:center;">
            <div>
              <div>Mengetahui,</div>
              <div style="font-weight:bold;">Ketua RT. 06 / RW. 016</div>
              <div style="margin-top:45px;font-weight:bold;text-decoration:underline;">Bpk. H. Ahmad Fauzi</div>
            </div>
            <div>
              <div>Cibitung, ${new Date().toLocaleDateString("id-ID")}</div>
              <div style="font-weight:bold;">Bendahara RT. 06</div>
              <div style="margin-top:45px;font-weight:bold;text-decoration:underline;">Ibu Siti Aminah, S.E.</div>
            </div>
          </div>
          <script>window.onload = function() { window.print(); };</script>
        </body>
      </html>
    `);
    printWin.document.close();
  };

  // Posting daftar warga belum lunas ke pengumuman
  const handlePostBelumLunas = () => {
    if (rekapBulanan.belumCount === 0) {
      showNotification(
        `Seluruh warga pada periode ${selectedPeriode} sudah LUNAS!`,
        "info",
      );
      return;
    }
    const daftarTeks = rekapBulanan.belumList
      .map((w, idx) => `${idx + 1}. Rumah ${w.noRumah} - ${w.namaKK}`)
      .join("\n");

    const newAnn = {
      id: `ann-iuran-${Date.now()}`,
      judul: `Laporan Iuran Kas Bulanan Periode ${selectedPeriode} (${rekapBulanan.belumCount} Rumah Belum Lunas)`,
      tanggal: new Date().toISOString().split("T")[0],
      kategori: "Keuangan",
      penulis: isKetuaRT
        ? "Ketua RT. 06"
        : isBendahara
          ? "Bendahara RT. 06"
          : "Admin RT. 06",
      isi: `Berikut rekapitulasi iuran kas warga RT. 06 / RW. 016 Griya Family 4 periode ${selectedPeriode} (Sudah Lunas: ${rekapBulanan.lunas} dari ${rekapBulanan.total} rumah).\n\nDaftar warga yang belum melunasi iuran:\n${daftarTeks}\n\nMohon segera melakukan pembayaran melalui Bendahara atau upload bukti transfer melalui akun portal warga masing-masing. Terima kasih.`,
    };
    setPengumuman([newAnn, ...pengumuman]);
    showNotification(
      `Daftar ${rekapBulanan.belumCount} warga belum lunas berhasil diposting ke Papan Pengumuman!`,
    );
  };

  const resetKasForm = () => {
    setEditingKasId(null);
    setKasKeterangan("");
    setKasTipe("keluar");
    setKasNominal("");
    setKasTanggal(new Date().toISOString().split("T")[0]);
  };

  const handleSaveKasLainnya = (e) => {
    e.preventDefault();
    if (!kasKeterangan.trim() || !kasNominal) return;
    if (editingKasId) {
      setKasLainnya((prev) =>
        prev.map((item) =>
          item.id === editingKasId
            ? {
                ...item,
                tanggal: kasTanggal,
                keterangan: kasKeterangan.trim(),
                tipe: kasTipe,
                nominal: Number(kasNominal),
              }
            : item,
        ),
      );
      showNotification("Catatan Buku Kas Umum berhasil diperbarui.");
    } else {
      const newKas = {
        id: `kas-${Date.now()}`,
        tanggal: kasTanggal,
        keterangan: kasKeterangan.trim(),
        tipe: kasTipe,
        nominal: Number(kasNominal),
        kategori:
          kasTipe === "masuk" ? "Pemasukan Lain" : "Pengeluaran Operasional",
      };
      setKasLainnya([newKas, ...kasLainnya]);
      showNotification("Transaksi berhasil dicatat ke Buku Kas Umum.");
    }
    resetKasForm();
  };

  const handleEditKas = (item) => {
    setEditingKasId(item.id);
    setKasTanggal(item.tanggal);
    setKasKeterangan(item.keterangan);
    setKasTipe(item.tipe);
    setKasNominal(String(item.nominal));
  };

  const handleDeleteKas = (id) => {
    setKasLainnya((prev) => prev.filter((item) => item.id !== id));
    setConfirmDeleteKasId(null);
    showNotification("Catatan kas berhasil dihapus.", "info");
  };

  return (
    <div className="space-y-6">
      {/* Kartu Ringkasan Kas (3 Kartu Utama tanpa Dana Kematian RT Cadangan) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#0F4C81] text-white rounded-2xl p-5 shadow-xs">
          <p className="text-xs text-blue-200 font-semibold uppercase">
            Total Saldo Kas RT. 06
          </p>
          <p className="text-2xl font-extrabold mt-1">
            {formatRupiah(financialSummary.saldoAkhir)}
          </p>
          <p className="text-[11px] text-blue-200 mt-1">
            {financialSummary.totalMenungguVerifikasi > 0
              ? `+ ${formatRupiah(financialSummary.totalMenungguVerifikasi)} menunggu verifikasi`
              : "Semua iuran masuk telah terverifikasi"}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <p className="text-xs text-slate-500 font-semibold uppercase">
            Total Pemasukan Kas
          </p>
          <p className="text-2xl font-extrabold text-[#047857] mt-1">
            {formatRupiah(financialSummary.totalPemasukan)}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Iuran warga terverifikasi + saldo awal
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <p className="text-xs text-slate-500 font-semibold uppercase">
            Total Pengeluaran Kas
          </p>
          <p className="text-2xl font-extrabold text-red-600 mt-1">
            {formatRupiah(financialSummary.totalKeluar)}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Operasional kebersihan, keamanan & fasilitas
          </p>
        </div>
      </div>

      {/* Rincian Komponen Iuran Rp 50.000 & Export Laporan Bulanan (Export hanya muncul untuk Pengurus) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Rincian Alokasi Iuran Bulanan Warga (Rp 50.000 / Bulan)
            </h3>
            <p className="text-xs text-slate-500">
              Pembagian resmi setiap pembayaran iuran bulanan warga RT. 06 Griya
              Family 4.
            </p>
          </div>
          {isPengurus && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportExcelBulanan}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition"
              >
                <Download className="w-3.5 h-3.5" />
                Export Excel ({selectedPeriode})
              </button>
              <button
                type="button"
                onClick={handleExportPdfBulanan}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold shadow-xs transition"
              >
                <Printer className="w-3.5 h-3.5" />
                Export PDF ({selectedPeriode})
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {RINCIAN_IURAN_BULANAN.map((r) => (
            <div
              key={r.label}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200"
            >
              <div className="text-[11px] font-semibold text-slate-600">
                {r.label}
              </div>
              <div className="text-sm font-extrabold text-[#0F4C81] mt-0.5">
                {formatRupiah(r.nominal)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tombol Aksi Utama Form Input Pembayaran (Untuk Bendahara & Warga Login) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {canManageFinance
                ? "Input & Manajemen Pembayaran Iuran Warga"
                : "Konfirmasi Pembayaran Iuran Warga"}
            </h2>
            <p className="text-xs text-slate-500">
              {canManageFinance
                ? "Bendahara dapat mencatat pembayaran warga, memverifikasi bukti transfer warga, serta mengedit/menghapus riwayat."
                : `Login sebagai ${currentUser.name} (${currentUser.noRumah}). Kirim bukti pembayaran iuran Anda agar diverifikasi Bendahara.`}
            </p>
          </div>
          <button
            onClick={() => {
              if (showPaymentForm) {
                resetPaymentForm();
              } else {
                setShowPaymentForm(true);
              }
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition shrink-0"
          >
            {showPaymentForm ? (
              <X className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            <span>
              {showPaymentForm
                ? "Tutup Form Pembayaran"
                : canManageFinance
                  ? "Input Pembayaran Iuran Warga"
                  : "Input / Konfirmasi Pembayaran Saya"}
            </span>
          </button>
        </div>

        {/* Form Input Pembayaran Iuran */}
        {showPaymentForm && (
          <form
            onSubmit={handleSavePayment}
            className="mt-5 pt-5 border-t border-slate-200 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#0F4C81]">
                {editingPaymentId
                  ? `Edit Data Pembayaran (${editingPaymentId})`
                  : "Formulir Pembayaran Iuran Bulanan Warga"}
              </h3>
              {!canManageFinance && (
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold">
                  Status otomatis: Menunggu Verifikasi Bendahara
                </span>
              )}
            </div>

            {/* Peringatan Validasi Double Pembayaran */}
            {(duplicateError || existingDuplicatePayment) && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-800 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">
                    Peringatan Pembayaran Ganda (Double)!
                  </p>
                  <p className="mt-0.5">
                    {duplicateError ||
                      `Rumah ${existingDuplicatePayment.noRumah} (${existingDuplicatePayment.namaKK}) sudah memiliki pembayaran Iuran Bulanan untuk periode ${existingDuplicatePayment.periode} (ID: ${existingDuplicatePayment.id}, Status: ${existingDuplicatePayment.statusVerifikasi}). Sistem menolak input ganda untuk periode yang sama.`}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Nomer Rumah */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomer Rumah *
                </label>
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

              {/* Nama Kepala Keluarga */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Kepala Keluarga *
                </label>
                <input
                  type="text"
                  required
                  readOnly={isWarga && !canManageFinance}
                  value={formNamaKK}
                  onChange={(e) => setFormNamaKK(e.target.value)}
                  placeholder="Nama Kepala Keluarga"
                  className={`w-full px-3 py-2 rounded-lg border border-slate-300 text-sm ${
                    isWarga && !canManageFinance
                      ? "bg-slate-100 text-slate-700 font-semibold"
                      : "bg-white"
                  }`}
                />
              </div>

              {/* Tipe Transaksi (Hanya Iuran Bulanan) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tipe Transaksi *
                </label>
                <input
                  type="text"
                  readOnly
                  value="Iuran Bulanan"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-100 text-sm font-bold text-[#0F4C81]"
                />
                <p className="text-[10px] text-slate-500 mt-1">
                  Mencakup: Sampah 12rb, Keamanan 23rb, Kas RT 7rb, PJU 6rb,
                  Kematian RW 1rb, Kas RW 1rb
                </p>
              </div>
              {/* Periode Bulan & Tahun (Format type="month" seperti di Buku Kas Umum) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Periode Pembayaran (Bulan & Tahun) *
                </label>
                <input
                  type="month"
                  required
                  value={formPeriodeMonth}
                  onChange={(e) => {
                    setFormPeriodeMonth(e.target.value);
                    setDuplicateError("");
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white font-semibold"
                />
                <p className="text-[11px] text-[#0F4C81] font-medium mt-1">
                  Periode terpilih: <strong>{formattedFormPeriode}</strong>
                </p>
              </div>

              {/* Nominal */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nominal (Rp) *
                </label>
                <input
                  type="number"
                  required
                  min="1000"
                  value={formNominal}
                  onChange={(e) => setFormNominal(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white font-semibold"
                />
              </div>

              {/* Tanggal Bayar */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tanggal Bayar *
                </label>
                <input
                  type="date"
                  required
                  value={formTglBayar}
                  onChange={(e) => setFormTglBayar(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>

              {/* Metode Pembayaran */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Metode Pembayaran *
                </label>
                <select
                  value={formMetode}
                  onChange={(e) => setFormMetode(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="Transfer Bank">
                    Transfer Bank (BCA / Mandiri / BRI)
                  </option>
                  <option value="QRIS / E-Wallet">
                    QRIS / E-Wallet (GoPay / OVO / DANA)
                  </option>
                  <option value="Tunai / Cash">Tunai / Cash</option>
                </select>
              </div>

              {/* Bukti Pembayaran */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Bukti Pembayaran (Struk Transfer / Foto Kwitansi)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-dashed border-slate-400 bg-slate-50 hover:bg-slate-100 cursor-pointer text-xs font-semibold text-slate-700">
                    <Upload className="w-4 h-4 text-[#0F4C81]" />
                    <span>Pilih File Gambar / PDF</span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {formBuktiNama && (
                    <span className="text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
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
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={Boolean(existingDuplicatePayment)}
                className="px-5 py-2 rounded-lg bg-[#0F4C81] hover:bg-blue-900 disabled:bg-slate-300 text-white text-xs font-semibold shadow-sm"
              >
                {editingPaymentId ? "Simpan Perubahan" : "Simpan Pembayaran"}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Sub-Navigation Tabs Keuangan */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="flex border-b border-slate-200 bg-slate-50 overflow-x-auto">
          <button
            onClick={() => setSubTab("status_iuran")}
            className={`px-5 py-3.5 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition ${
              subTab === "status_iuran"
                ? "border-[#0F4C81] text-[#0F4C81] bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Status Iuran Bulanan
          </button>
          <button
            onClick={() => setSubTab("matriks_tahunan")}
            className={`px-5 py-3.5 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition ${
              subTab === "matriks_tahunan"
                ? "border-[#0F4C81] text-[#0F4C81] bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Matriks Iuran Tahunan (Per Warga)
          </button>
          <button
            onClick={() => setSubTab("riwayat_bayar")}
            className={`px-5 py-3.5 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition flex items-center gap-2 ${
              subTab === "riwayat_bayar"
                ? "border-[#047857] text-[#047857] bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <span>Riwayat Pembayaran & Bukti ({iuranPayments.length})</span>
            {iuranPayments.filter(
              (p) => p.statusVerifikasi === "Menunggu Verifikasi",
            ).length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px]">
                {
                  iuranPayments.filter(
                    (p) => p.statusVerifikasi === "Menunggu Verifikasi",
                  ).length
                }{" "}
                Baru
              </span>
            )}
          </button>
          <button
            onClick={() => setSubTab("buku_kas")}
            className={`px-5 py-3.5 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition ${
              subTab === "buku_kas"
                ? "border-[#0F4C81] text-[#0F4C81] bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Buku Kas Umum (Masuk & Keluar)
          </button>
        </div>

        {/* TAB 1: STATUS IURAN BULANAN (DARI DATABASE WARGA + RIWAYAT PEMBAYARAN) */}
        {subTab === "status_iuran" && (
          <div className="p-6 space-y-5">
            {/* Filter & Rekap */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Periode Bulan & Tahun
                  </label>
                  <input
                    type="month"
                    value={parsePeriodeToMonthValue(selectedPeriode)}
                    onChange={(e) => {
                      if (!e.target.value) return;
                      const formatted = formatMonthValueToPeriode(
                        e.target.value,
                      );
                      setSelectedPeriode(formatted);
                      if (
                        !periodeList.some(
                          (p) => p.toLowerCase() === formatted.toLowerCase(),
                        )
                      ) {
                        setPeriodeList((prev) => [...prev, formatted]);
                      }
                    }}
                    className="px-3 py-2 rounded-lg border border-slate-300 text-sm font-bold text-slate-900 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Filter Blok
                  </label>
                  <select
                    value={filterBlok}
                    onChange={(e) => setFilterBlok(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 bg-white"
                  >
                    <option value="SEMUA">Semua Blok</option>
                    {bloks.map((b) => (
                      <option key={b} value={b}>
                        Blok {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Filter Status
                  </label>
                  <select
                    value={filterStatusIuran}
                    onChange={(e) => setFilterStatusIuran(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 bg-white"
                  >
                    <option value="SEMUA">Semua Status</option>
                    <option value="LUNAS">Lunas</option>
                    <option value="BELUM LUNAS">Belum Lunas</option>
                    <option value="MENUNGGU VERIFIKASI">
                      Menunggu Verifikasi
                    </option>
                  </select>
                </div>
              </div>

              {/* Ringkasan Rekap & Tombol Posting Ketua RT */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="text-xs bg-white px-4 py-2.5 rounded-lg border border-slate-200">
                  <span className="text-slate-600">
                    Periode <strong>{selectedPeriode}</strong>:{" "}
                  </span>
                  <span className="font-bold text-emerald-700">
                    {rekapBulanan.lunas} Lunas
                  </span>
                  <span className="mx-1.5 text-slate-300">|</span>
                  <span className="font-bold text-red-600">
                    {rekapBulanan.belumCount} Belum Lunas
                  </span>
                  <span className="text-slate-500">
                    {" "}
                    (dari {rekapBulanan.total} rumah)
                  </span>
                </div>

                {(isKetuaRT || isAdmin || isBendahara) && (
                  <button
                    onClick={handlePostBelumLunas}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-xs transition"
                  >
                    <Megaphone className="w-3.5 h-3.5" />
                    Posting Belum Lunas ke Pengumuman
                  </button>
                )}
              </div>
            </div>

            {/* Form Tambah Periode Baru */}
            {showAddPeriode && (isAdmin || canManageFinance) && (
              <form
                onSubmit={handleAddPeriode}
                className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 flex flex-wrap items-center gap-3"
              >
                <span className="text-xs font-bold text-[#0F4C81]">
                  Pilih Bulan & Tahun Periode Baru:
                </span>
                <input
                  type="month"
                  required
                  value={newPeriodeMonthVal}
                  onChange={(e) => setNewPeriodeMonthVal(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-blue-300 text-sm bg-white font-semibold"
                />
                <span className="text-xs text-slate-600">
                  ({formatMonthValueToPeriode(newPeriodeMonthVal)})
                </span>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-[#0F4C81] text-white text-xs font-semibold"
                >
                  Simpan Periode
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddPeriode(false)}
                  className="text-xs text-slate-500"
                >
                  Batal
                </button>
              </form>
            )}

            {/* Tabel Status Iuran Warga */}
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs uppercase border-b border-slate-200">
                    <th className="py-3 px-4">No. Rumah</th>
                    <th className="py-3 px-4">Nama Kepala Keluarga</th>
                    <th className="py-3 px-4">Tagihan / Bln</th>
                    <th className="py-3 px-4">Status ({selectedPeriode})</th>
                    <th className="py-3 px-4">Tgl Bayar & Metode</th>
                    <th className="py-3 px-4">Bukti / Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {statusBulananWarga.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="py-7 text-center text-xs text-slate-500"
                      >
                        Tidak ada data warga yang cocok dengan filter periode,
                        blok, atau status yang dipilih.
                      </td>
                    </tr>
                  ) : (
                    statusBulananWarga.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                          {row.noRumah}
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-800">
                          {row.namaKK}
                        </td>
                        <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                          {formatRupiah(row.iuranWajib)}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          {row.statusBayar === "LUNAS" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                              <CheckCircle2 className="w-3.5 h-3.5" /> LUNAS
                            </span>
                          ) : row.statusBayar === "MENUNGGU VERIFIKASI" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                              <Clock className="w-3.5 h-3.5" /> MENUNGGU
                              VERIFIKASI
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700">
                              <XCircle className="w-3.5 h-3.5" /> BELUM LUNAS
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600">
                          {row.payment ? (
                            <div>
                              <div className="font-semibold text-slate-800">
                                {row.payment.tglBayar}
                              </div>
                              <div>{row.payment.metode}</div>
                            </div>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {row.payment?.buktiNama && (
                              <button
                                onClick={() => setPreviewBukti(row.payment)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-[#0F4C81] hover:bg-blue-100 text-xs font-semibold"
                              >
                                <Eye className="w-3.5 h-3.5" /> Bukti
                              </button>
                            )}

                            {row.statusBayar === "MENUNGGU VERIFIKASI" &&
                              canManageFinance && (
                                <button
                                  onClick={() =>
                                    handleVerifyPayment(row.payment.id)
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#047857] text-white text-xs font-semibold"
                                >
                                  <Check className="w-3.5 h-3.5" /> Verifikasi
                                </button>
                              )}

                            {row.statusBayar === "BELUM LUNAS" &&
                              (canManageFinance ||
                                (isWarga &&
                                  currentUser.noRumah === row.noRumah)) && (
                                <button
                                  onClick={() => {
                                    setEditingPaymentId(null);
                                    setDuplicateError("");
                                    setFormNoRumah(row.noRumah);
                                    setFormNamaKK(row.namaKK);
                                    setFormPeriodeMonth(
                                      parsePeriodeToMonthValue(selectedPeriode),
                                    );
                                    setFormNominal(
                                      String(row.iuranWajib || 50000),
                                    );
                                    setShowPaymentForm(true);
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0F4C81] text-white text-xs font-semibold"
                                >
                                  <Plus className="w-3.5 h-3.5" /> Bayar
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

        {/* TAB BARU: MATRIKS IURAN TAHUNAN PER WARGA & PER BULAN DENGAN WARNA */}
        {subTab === "matriks_tahunan" && (
          <div className="p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 flex-1">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Filter Tahun
                  </label>
                  <select
                    value={matriksTahun}
                    onChange={(e) => setMatriksTahun(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-bold text-slate-900 bg-white"
                  >
                    {tahunOptions.map((yr) => (
                      <option key={yr} value={yr}>
                        Tahun {yr}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Filter Bulan
                  </label>
                  <select
                    value={matriksBulanFilter}
                    onChange={(e) => setMatriksBulanFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 bg-white"
                  >
                    <option value="SEMUA">Semua Bulan (Jan - Des)</option>
                    {BULAN_INDO.map((b, i) => (
                      <option key={b} value={String(i + 1).padStart(2, "0")}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Filter Blok
                  </label>
                  <select
                    value={matriksBlokFilter}
                    onChange={(e) => setMatriksBlokFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 bg-white"
                  >
                    <option value="SEMUA">Semua Blok</option>
                    {bloks.map((b) => (
                      <option key={b} value={b}>
                        Blok {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                    Cari Warga / Rumah
                  </label>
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

              {/* Legenda Warna Status */}
              <div className="flex flex-wrap items-center gap-2 text-xs bg-white px-3.5 py-2.5 rounded-lg border border-slate-200">
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                  <span className="w-3 h-3 rounded-xs bg-emerald-500 inline-block" />{" "}
                  Lunas
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800">
                  <span className="w-3 h-3 rounded-xs bg-amber-400 inline-block" />{" "}
                  Menunggu
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-red-700">
                  <span className="w-3 h-3 rounded-xs bg-red-100 border border-red-300 inline-block" />{" "}
                  Belum Bayar
                </span>
              </div>
            </div>

            {/* Tabel Matriks Warga x Bulan */}
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 uppercase border-b border-slate-200">
                    <th className="py-3 px-3 sticky left-0 bg-slate-100 z-10">
                      No. Rumah
                    </th>
                    <th className="py-3 px-3 min-w-[160px]">
                      Nama Kepala Keluarga
                    </th>
                    {matriksTahunanData.monthsToDisplay.map((m) => (
                      <th
                        key={m.num}
                        className="py-3 px-2 text-center min-w-[64px]"
                      >
                        {matriksBulanFilter === "SEMUA" ? m.singkat : m.nama}
                      </th>
                    ))}
                    <th className="py-3 px-3 text-center">Total Lunas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {matriksTahunanData.rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={matriksTahunanData.monthsToDisplay.length + 3}
                        className="py-8 text-center text-slate-500"
                      >
                        Tidak ada data warga sesuai filter.
                      </td>
                    </tr>
                  ) : (
                    matriksTahunanData.rows.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap sticky left-0 bg-white">
                          {row.noRumah}
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-800 whitespace-nowrap">
                          {row.namaKK}
                        </td>
                        {row.monthStatuses.map((ms) => {
                          const canQuickPay =
                            ms.status === "BELUM" &&
                            (canManageFinance ||
                              (isWarga && currentUser.noRumah === row.noRumah));

                          return (
                            <td
                              key={ms.num}
                              className="py-2 px-1.5 text-center"
                            >
                              {ms.status === "LUNAS" ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    ms.payment && setPreviewBukti(ms.payment)
                                  }
                                  title={`LUNAS (${ms.targetLabel}) - Tgl: ${ms.payment?.tglBayar || "-"} (${ms.payment?.metode || "-"})`}
                                  className="w-full py-1.5 px-1 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10px] shadow-2xs transition"
                                >
                                  LUNAS
                                </button>
                              ) : ms.status === "MENUNGGU" ? (
                                <span
                                  title={`Menunggu Verifikasi Bendahara (${ms.targetLabel})`}
                                  className="block w-full py-1.5 px-1 rounded-md bg-amber-400 text-slate-900 font-bold text-[10px]"
                                >
                                  PROSES
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  disabled={!canQuickPay}
                                  onClick={() => {
                                    if (!canQuickPay) return;
                                    setEditingPaymentId(null);
                                    setDuplicateError("");
                                    setFormNoRumah(row.noRumah);
                                    setFormNamaKK(row.namaKK);
                                    setFormPeriodeMonth(ms.targetYm);
                                    setFormNominal(
                                      String(row.iuranWajib || 50000),
                                    );
                                    setShowPaymentForm(true);
                                  }}
                                  title={
                                    canQuickPay
                                      ? `Belum Bayar (${ms.targetLabel}) - Klik untuk input pembayaran`
                                      : `Belum Bayar (${ms.targetLabel})`
                                  }
                                  className={`w-full py-1.5 px-1 rounded-md bg-red-50 border border-red-200 text-red-700 font-semibold text-[10px] ${
                                    canQuickPay
                                      ? "hover:bg-red-100 cursor-pointer"
                                      : "cursor-default"
                                  }`}
                                >
                                  BELUM
                                </button>
                              )}
                            </td>
                          );
                        })}
                        <td className="py-2.5 px-3 text-center font-extrabold text-[#0F4C81] whitespace-nowrap">
                          {row.totalLunasTahun} /{" "}
                          {matriksTahunanData.monthsToDisplay.length} Bln
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: RIWAYAT PEMBAYARAN & BUKTI (FILTER, SEARCH, EDIT & HAPUS) */}
        {subTab === "riwayat_bayar" && (
          <div className="p-6 space-y-4">
            {/* Bar Filter & Search Riwayat Pembayaran */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchRiwayat}
                  onChange={(e) => setSearchRiwayat(e.target.value)}
                  placeholder="Cari rumah, nama KK, ID..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <select
                value={filterRiwayatPeriode}
                onChange={(e) => setFilterRiwayatPeriode(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                <option value="SEMUA">Semua Periode Bulan</option>
                {periodeList.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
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
                <option value="SEMUA">Semua Metode Bayar</option>
                <option value="Transfer Bank">Transfer Bank</option>
                <option value="QRIS / E-Wallet">QRIS / E-Wallet</option>
                <option value="Tunai / Cash">Tunai / Cash</option>
              </select>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs uppercase border-b border-slate-200">
                    <th className="py-3 px-4">ID & Tgl Bayar</th>
                    <th className="py-3 px-4">Rumah & Warga</th>
                    <th className="py-3 px-4">Tipe & Periode</th>
                    <th className="py-3 px-4">Nominal & Metode</th>
                    <th className="py-3 px-4">Status & Input</th>
                    <th className="py-3 px-4">Bukti & Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredAndSortedIuranPayments.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="py-8 text-center text-slate-500 text-xs"
                      >
                        Tidak ada riwayat pembayaran yang sesuai dengan
                        pencarian atau filter.
                      </td>
                    </tr>
                  ) : (
                    filteredAndSortedIuranPayments.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="font-mono text-xs font-bold text-slate-700">
                            {item.id}
                          </div>
                          <div className="text-xs text-slate-500">
                            {item.tglBayar}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900">
                            {item.noRumah}
                          </div>
                          <div className="text-xs text-slate-600">
                            {item.namaKK}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-800">
                            {item.tipeTransaksi}
                          </div>
                          <div className="text-xs text-slate-500">
                            Periode: {item.periode}
                          </div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="font-bold text-[#047857]">
                            {formatRupiah(item.nominal)}
                          </div>
                          <div className="text-xs text-slate-500">
                            {item.metode}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          {item.statusVerifikasi === "Terverifikasi" ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                              <CheckCircle2 className="w-3 h-3" /> Terverifikasi
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                              <Clock className="w-3 h-3" /> Menunggu Verifikasi
                            </span>
                          )}
                          <div className="text-[11px] text-slate-400 mt-1">
                            Oleh: {item.diinputOleh}
                          </div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {item.buktiNama && (
                              <button
                                onClick={() => setPreviewBukti(item)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 text-[#0F4C81] hover:bg-blue-100 text-xs font-semibold"
                              >
                                <Eye className="w-3.5 h-3.5" /> Bukti
                              </button>
                            )}

                            {canManageFinance &&
                              item.statusVerifikasi ===
                                "Menunggu Verifikasi" && (
                                <button
                                  onClick={() => handleVerifyPayment(item.id)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#047857] text-white text-xs font-semibold"
                                >
                                  <Check className="w-3.5 h-3.5" /> Sahkan
                                </button>
                              )}

                            {canManageFinance && (
                              <>
                                <button
                                  onClick={() => handleEditPayment(item)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-semibold"
                                >
                                  <Edit3 className="w-3.5 h-3.5" /> Edit
                                </button>
                                {confirmDeleteId === item.id ? (
                                  <>
                                    <button
                                      onClick={() =>
                                        handleDeletePayment(item.id)
                                      }
                                      className="px-2 py-1 rounded bg-red-600 text-white text-xs font-bold"
                                    >
                                      Ya, Hapus
                                    </button>
                                    <button
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="px-2 py-1 rounded bg-slate-200 text-slate-700 text-xs"
                                    >
                                      Batal
                                    </button>
                                  </>
                                ) : (
                                  <button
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

        {/* TAB 3: BUKU KAS UMUM (FILTER, SEARCH, EDIT & HAPUS) */}
        {subTab === "buku_kas" && (
          <div className="p-6 space-y-5">
            {canManageFinance && (
              <form
                onSubmit={handleSaveKasLainnya}
                className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={kasTanggal}
                    onChange={(e) => setKasTanggal(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {editingKasId
                      ? "Edit Keterangan Transaksi Kas"
                      : "Keterangan Transaksi Kas"}
                  </label>
                  <input
                    type="text"
                    required
                    value={kasKeterangan}
                    onChange={(e) => setKasKeterangan(e.target.value)}
                    placeholder="Contoh: Pembelian lampu jalan gang C2"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Jenis & Nominal (Rp)
                  </label>
                  <div className="flex gap-1.5">
                    <select
                      value={kasTipe}
                      onChange={(e) => setKasTipe(e.target.value)}
                      className="px-2 py-2 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                    >
                      <option value="keluar">Keluar (-)</option>
                      <option value="masuk">Masuk (+)</option>
                    </select>
                    <input
                      type="number"
                      required
                      min="1000"
                      value={kasNominal}
                      onChange={(e) => setKasNominal(e.target.value)}
                      placeholder="Nominal"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                    />
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="submit"
                    className="flex-1 py-2 px-3 rounded-lg bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold"
                  >
                    {editingKasId ? "Simpan" : "+ Catat Kas"}
                  </button>
                  {editingKasId && (
                    <button
                      type="button"
                      onClick={resetKasForm}
                      className="py-2 px-2.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-600"
                    >
                      Batal
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* Bar Filter & Search Buku Kas Umum */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchKas}
                  onChange={(e) => setSearchKas(e.target.value)}
                  placeholder="Cari keterangan transaksi kas..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <select
                value={filterKasTipe}
                onChange={(e) => setFilterKasTipe(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                <option value="SEMUA">Semua Jenis (Masuk & Keluar)</option>
                <option value="masuk">Pemasukan (+)</option>
                <option value="keluar">Pengeluaran (-)</option>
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
                    onClick={() => setFilterKasBulan("")}
                    className="px-2.5 py-2 rounded-lg bg-slate-200 text-xs font-semibold text-slate-700"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs uppercase border-b border-slate-200">
                    <th className="py-3 px-4">Tanggal</th>
                    <th className="py-3 px-4">Keterangan</th>
                    <th className="py-3 px-4">Jenis</th>
                    <th className="py-3 px-4 text-right">Nominal</th>
                    {canManageFinance && (
                      <th className="py-3 px-4 text-right">Aksi</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredAndSortedKasLainnya.map((k) => (
                    <tr key={k.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap font-medium">
                        {k.tanggal}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-800">
                        {k.keterangan}
                      </td>
                      <td className="py-3 px-4">
                        {k.tipe === "masuk" ? (
                          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">
                            MASUK
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 text-xs font-bold">
                            KELUAR
                          </span>
                        )}
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-bold whitespace-nowrap ${k.tipe === "masuk" ? "text-[#047857]" : "text-red-600"}`}
                      >
                        {k.tipe === "masuk" ? "+" : "-"}{" "}
                        {formatRupiah(k.nominal)}
                      </td>
                      {canManageFinance && (
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              onClick={() => handleEditKas(k)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-semibold"
                            >
                              <Edit3 className="w-3.5 h-3.5" /> Edit
                            </button>
                            {confirmDeleteKasId === k.id ? (
                              <>
                                <button
                                  onClick={() => handleDeleteKas(k.id)}
                                  className="px-2 py-1 rounded bg-red-600 text-white text-xs font-bold"
                                >
                                  Ya, Hapus
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteKasId(null)}
                                  className="px-2 py-1 rounded bg-slate-200 text-slate-700 text-xs"
                                >
                                  Batal
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={() => setConfirmDeleteKasId(k.id)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Hapus
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                  <tr className="bg-emerald-50/40">
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                      Rekap Iuran
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      Total Pemasukan Iuran Warga Terverifikasi (
                      {
                        iuranPayments.filter(
                          (p) => p.statusVerifikasi === "Terverifikasi",
                        ).length
                      }{" "}
                      transaksi)
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">
                        MASUK
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-[#047857] whitespace-nowrap">
                      + {formatRupiah(financialSummary.totalIuranTerverifikasi)}
                    </td>
                    {canManageFinance && (
                      <td className="py-3 px-4 text-right text-xs text-slate-400">
                        Otomatis
                      </td>
                    )}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Modal Preview Bukti Pembayaran */}
      {previewBukti && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-base">
                  Bukti Pembayaran Iuran
                </h4>
                <p className="text-xs text-slate-500">
                  {previewBukti.noRumah} • {previewBukti.namaKK}
                </p>
              </div>
              <button
                onClick={() => setPreviewBukti(null)}
                className="p-1 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">ID Transaksi:</span>
                <span className="font-mono font-bold">{previewBukti.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Jenis & Periode:</span>
                <span className="font-semibold">
                  {previewBukti.tipeTransaksi} ({previewBukti.periode})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Nominal & Metode:</span>
                <span className="font-bold text-[#047857]">
                  {formatRupiah(previewBukti.nominal)} ({previewBukti.metode})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Nama File Lampiran:</span>
                <span className="font-medium text-blue-700">
                  {previewBukti.buktiNama}
                </span>
              </div>
            </div>

            {previewBukti.buktiData &&
            previewBukti.buktiData.startsWith("data:image") ? (
              <div className="rounded-xl overflow-hidden border border-slate-200 max-h-64 flex items-center justify-center bg-slate-100">
                <img
                  src={previewBukti.buktiData}
                  alt="Bukti Transfer"
                  className="max-h-64 object-contain"
                />
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-blue-50 border border-blue-200 text-center text-xs text-blue-900">
                <FileText className="w-8 h-8 mx-auto mb-2 text-[#0F4C81]" />
                <p className="font-bold">
                  Dokumen Terlampir: {previewBukti.buktiNama}
                </p>
                <p className="text-blue-700 mt-1">
                  Tercatat pada sistem tanggal {previewBukti.tglBayar}
                </p>
              </div>
            )}

            <button
              onClick={() => setPreviewBukti(null)}
              className="w-full py-2.5 rounded-xl bg-slate-800 text-white text-xs font-semibold"
            >
              Tutup Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 3B. ASET INVENTARIS RT VIEW (KHUSUS ROLE PENGURUS)
// ============================================================================

function InventarisView({
  inventarisList,
  setInventarisList,
  isPengurus,
  showNotification,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [namaAset, setNamaAset] = useState("");
  const [jumlahAset, setJumlahAset] = useState("1");
  const [kondisiAset, setKondisiAset] = useState("Baik");
  const [lokasiAset, setLokasiAset] = useState("Gudang Pos Ronda RT. 06");
  const [fotoData, setFotoData] = useState("");
  const [fotoNama, setFotoNama] = useState("");
  const [searchInv, setSearchInv] = useState("");
  const [previewFotoModal, setPreviewFotoModal] = useState(null);

  const handleUploadFotoAset = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFotoNama(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setFotoData(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setEditingId(null);
    setNamaAset("");
    setJumlahAset("1");
    setKondisiAset("Baik");
    setLokasiAset("Gudang Pos Ronda RT. 06");
    setFotoData("");
    setFotoNama("");
    setShowForm(false);
  };

  const handleSaveAset = (e) => {
    e.preventDefault();
    if (!namaAset.trim()) return;
    if (editingId) {
      setInventarisList((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                nama: namaAset.trim(),
                jumlah: Number(jumlahAset) || 1,
                kondisi: kondisiAset,
                lokasi: lokasiAset.trim() || "-",
                fotoData: fotoData || item.fotoData,
                fotoNama: fotoNama || item.fotoNama,
              }
            : item,
        ),
      );
      showNotification("Data aset inventaris RT berhasil diperbarui.");
    } else {
      const newAset = {
        id: `inv-${Date.now()}`,
        nama: namaAset.trim(),
        jumlah: Number(jumlahAset) || 1,
        kondisi: kondisiAset,
        lokasi: lokasiAset.trim() || "-",
        fotoData,
        fotoNama,
      };
      setInventarisList([newAset, ...inventarisList]);
      showNotification("Aset inventaris baru berhasil ditambahkan.");
    }
    resetForm();
  };

  const handleEditAset = (item) => {
    setEditingId(item.id);
    setNamaAset(item.nama);
    setJumlahAset(String(item.jumlah));
    setKondisiAset(item.kondisi || "Baik");
    setLokasiAset(item.lokasi || "");
    setFotoData(item.fotoData || "");
    setFotoNama(item.fotoNama || "");
    setShowForm(true);
  };

  const handleDeleteAset = (id) => {
    setInventarisList((prev) => prev.filter((item) => item.id !== id));
    showNotification("Data aset inventaris dihapus.", "info");
  };

  const filteredInventaris = inventarisList.filter(
    (item) =>
      item.nama.toLowerCase().includes(searchInv.toLowerCase()) ||
      (item.lokasi &&
        item.lokasi.toLowerCase().includes(searchInv.toLowerCase())),
  );

  const totalUnitAset = inventarisList.reduce(
    (acc, item) => acc + Number(item.jumlah || 0),
    0,
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Aset & Inventaris RT. 06 / RW. 016
            </h2>
            <p className="text-xs text-slate-500">
              Pendataan barang inventaris milik warga RT. 06 Perumahan Griya
              Family 4 ({inventarisList.length} jenis barang • {totalUnitAset}{" "}
              total unit)
            </p>
          </div>
          {isPengurus && (
            <button
              onClick={() => {
                if (showForm) resetForm();
                else setShowForm(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold shadow-xs"
            >
              {showForm ? (
                <X className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              <span>
                {showForm ? "Tutup Form Aset" : "Tambah Aset Inventaris"}
              </span>
            </button>
          )}
        </div>

        {/* Form Input / Edit Aset Inventaris */}
        {showForm && isPengurus && (
          <form
            onSubmit={handleSaveAset}
            className="mb-6 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4"
          >
            <h3 className="text-sm font-bold text-[#0F4C81]">
              {editingId
                ? "Edit Data Aset Inventaris"
                : "Input Aset Inventaris Baru"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Aset / Barang *
                </label>
                <input
                  type="text"
                  required
                  value={namaAset}
                  onChange={(e) => setNamaAset(e.target.value)}
                  placeholder="Contoh: Tenda Lipat 3x6m / Kursi Plastik"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Jumlah (Unit) *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={jumlahAset}
                  onChange={(e) => setJumlahAset(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kondisi Barang
                </label>
                <select
                  value={kondisiAset}
                  onChange={(e) => setKondisiAset(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="Baik">Baik</option>
                  <option value="Perlu Perbaikan">Perlu Perbaikan</option>
                  <option value="Rusak">Rusak</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Lokasi Penyimpanan
                </label>
                <input
                  type="text"
                  value={lokasiAset}
                  onChange={(e) => setLokasiAset(e.target.value)}
                  placeholder="Contoh: Gudang Pos Ronda RT. 06"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Foto Aset (Upload Gambar)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-dashed border-slate-400 bg-white hover:bg-slate-100 cursor-pointer text-xs font-semibold text-slate-700">
                    <Upload className="w-4 h-4 text-[#0F4C81]" />
                    <span>Pilih Foto Aset</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadFotoAset}
                      className="hidden"
                    />
                  </label>
                  {fotoNama && (
                    <span className="text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                      {fotoNama}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#047857] text-white text-xs font-semibold"
              >
                {editingId ? "Simpan Perubahan" : "Simpan Aset"}
              </button>
            </div>
          </form>
        )}

        {/* Pencarian Aset */}
        <div className="relative mb-5">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={searchInv}
            onChange={(e) => setSearchInv(e.target.value)}
            placeholder="Cari nama aset atau lokasi penyimpanan..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        {/* Grid Kartu Aset Inventaris */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredInventaris.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-xs flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => setPreviewFotoModal(item)}
                  className="h-40 bg-slate-100 flex items-center justify-center overflow-hidden cursor-pointer relative group"
                >
                  {item.fotoData ? (
                    <img
                      src={item.fotoData}
                      alt={item.nama}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-4 text-slate-400">
                      <Package className="w-10 h-10 mx-auto mb-1.5 text-[#0F4C81]/60" />
                      <span className="text-[11px] font-medium block">
                        {item.fotoNama || "Belum ada foto"}
                      </span>
                    </div>
                  )}
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0F4C81] text-white shadow-xs">
                    {item.jumlah} Unit
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.kondisi === "Baik"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.kondisi === "Perlu Perbaikan"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.kondisi}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm leading-snug">
                    {item.nama}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Lokasi: {item.lokasi}
                  </p>
                </div>
              </div>

              {isPengurus && (
                <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setPreviewFotoModal(item)}
                    className="text-xs font-semibold text-[#0F4C81] hover:underline inline-flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" /> Detail
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleEditAset(item)}
                      className="p-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100"
                      title="Edit Aset"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteAset(item.id)}
                      className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                      title="Hapus Aset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal Preview Foto Aset */}
      {previewFotoModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-base">
                  {previewFotoModal.nama}
                </h4>
                <p className="text-xs text-slate-500">
                  Jumlah: {previewFotoModal.jumlah} Unit • Kondisi:{" "}
                  {previewFotoModal.kondisi}
                </p>
              </div>
              <button
                onClick={() => setPreviewFotoModal(null)}
                className="p-1 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {previewFotoModal.fotoData ? (
              <div className="rounded-xl overflow-hidden border border-slate-200 max-h-64 flex items-center justify-center bg-slate-100">
                <img
                  src={previewFotoModal.fotoData}
                  alt={previewFotoModal.nama}
                  className="max-h-64 object-contain"
                />
              </div>
            ) : (
              <div className="p-8 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
                <Package className="w-10 h-10 mx-auto mb-2 text-[#0F4C81]" />
                <p className="font-bold text-slate-700">
                  {previewFotoModal.nama}
                </p>
                <p className="mt-1">
                  Lokasi Penyimpanan: {previewFotoModal.lokasi}
                </p>
              </div>
            )}
            <button
              onClick={() => setPreviewFotoModal(null)}
              className="w-full py-2.5 rounded-xl bg-slate-800 text-white text-xs font-semibold"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. DATABASE WARGA VIEW
// ============================================================================

function DatabaseWargaView({
  wargaList,
  setWargaList,
  bloks,
  setBloks,
  akunWargaList,
  isPengurus,
  isKetuaRT,
  isAdmin,
  onNavigate,
  showNotification,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBlok, setFilterBlok] = useState("SEMUA");
  const [showAddBlok, setShowAddBlok] = useState(false);
  const [newBlokName, setNewBlokName] = useState("");

  // Bulk Paste Excel Data Warga
  const [showBulkImport, setShowBulkImport] = useState(false);
  const [bulkPasteText, setBulkPasteText] = useState("");

  // Form Tambah / Edit Warga
  const [showFormWarga, setShowFormWarga] = useState(false);
  const [editingWargaId, setEditingWargaId] = useState(null);
  const [blokWarga, setBlokWarga] = useState(bloks[0] || "C1");
  const [nomorUnit, setNomorUnit] = useState("");
  const [namaKK, setNamaKK] = useState("");
  const [statusHuni, setStatusHuni] = useState("Tetap");
  const [anggotaKeluarga, setAnggotaKeluarga] = useState("3");
  const [iuranWajib, setIuranWajib] = useState("50000");
  const [hpWarga, setHpWarga] = useState("");

  const handleAddBlok = (e) => {
    e.preventDefault();
    const clean = newBlokName.trim().toUpperCase();
    if (!clean) return;
    if (bloks.includes(clean)) {
      showNotification(`Blok ${clean} sudah terdaftar.`, "info");
      return;
    }
    setBloks([...bloks, clean]);
    setBlokWarga(clean);
    setNewBlokName("");
    setShowAddBlok(false);
    showNotification(`Blok ${clean} berhasil ditambahkan ke daftar blok!`);
  };

  const handleDeleteBlok = (blokToRemove) => {
    const dipakaiWarga = wargaList.some((w) => w.blok === blokToRemove);
    if (dipakaiWarga) {
      showNotification(
        `Blok ${blokToRemove} masih digunakan oleh data warga. Pindahkan/hapus warga blok ${blokToRemove} terlebih dahulu.`,
        "error",
      );
      return;
    }
    const updated = bloks.filter((b) => b !== blokToRemove);
    setBloks(updated);
    if (filterBlok === blokToRemove) setFilterBlok("SEMUA");
    if (blokWarga === blokToRemove) setBlokWarga(updated[0] || "");
    showNotification(`Blok ${blokToRemove} berhasil dihapus.`, "info");
  };

  const resetFormWarga = () => {
    setEditingWargaId(null);
    setBlokWarga(bloks[0] || "C1");
    setNomorUnit("");
    setNamaKK("");
    setStatusHuni("Tetap");
    setAnggotaKeluarga("3");
    setIuranWajib("50000");
    setHpWarga("");
    setShowFormWarga(false);
  };

  const handleSaveWarga = (e) => {
    e.preventDefault();
    if (!nomorUnit.trim() || !namaKK.trim()) return;
    const formattedNoRumah = nomorUnit.includes("/")
      ? nomorUnit.trim().toUpperCase()
      : `${blokWarga} / ${nomorUnit.trim().padStart(2, "0")}`;

    if (editingWargaId) {
      setWargaList((prev) =>
        prev.map((w) =>
          w.id === editingWargaId
            ? {
                ...w,
                noRumah: formattedNoRumah,
                blok: blokWarga,
                namaKK: namaKK.trim(),
                statusHuni,
                anggotaKeluarga: Number(anggotaKeluarga),
                iuranWajib: Number(iuranWajib),
                hp: hpWarga.trim(),
              }
            : w,
        ),
      );
      showNotification("Data warga berhasil diperbarui.");
    } else {
      const newWarga = {
        id: `w-${Date.now()}`,
        noRumah: formattedNoRumah,
        blok: blokWarga,
        namaKK: namaKK.trim(),
        statusHuni,
        anggotaKeluarga: Number(anggotaKeluarga),
        iuranWajib: Number(iuranWajib),
        hp: hpWarga.trim() || "-",
      };
      setWargaList([...wargaList, newWarga]);
      showNotification(
        `Data warga ${formattedNoRumah} (${namaKK.trim()}) ditambahkan ke database.`,
      );
    }
    resetFormWarga();
  };

  const handleEditWarga = (w) => {
    setEditingWargaId(w.id);
    setBlokWarga(w.blok);
    const unitOnly = w.noRumah.split("/")[1]?.trim() || w.noRumah;
    setNomorUnit(unitOnly);
    setNamaKK(w.namaKK);
    setStatusHuni(w.statusHuni);
    setAnggotaKeluarga(String(w.anggotaKeluarga));
    setIuranWajib(String(w.iuranWajib));
    setHpWarga(w.hp);
    setShowFormWarga(true);
  };

  const handleDeleteWarga = (id) => {
    setWargaList((prev) => prev.filter((w) => w.id !== id));
    showNotification("Data warga dihapus dari database.", "info");
  };

  // Proses Tempel Data Sekaligus dari Excel (Tab / Koma / Titik Koma / Pipe)
  const handleBulkImportWarga = (e) => {
    e.preventDefault();
    const lines = bulkPasteText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length === 0) return;

    const newBloksSet = new Set(bloks);
    const existingRumahMap = new Map(
      wargaList.map((w) => [w.noRumah.replace(/\s+/g, "").toLowerCase(), w]),
    );

    const addedItems = [];
    let skippedHeaderCount = 0;

    lines.forEach((line, idx) => {
      // Pisahkan dengan Tab (copy-paste langsung dari Excel), titik koma, koma, atau pipe
      const cols = line.includes("\t")
        ? line.split("\t")
        : line.includes(";")
          ? line.split(";")
          : line.includes("|")
            ? line.split("|")
            : line.split(",");

      const cleanCols = cols.map((c) => c.trim());
      if (cleanCols.length < 2) return;

      // Lewati baris header jika ada kata "no rumah" / "nama"
      const firstLower = cleanCols[0].toLowerCase();
      const secondLower = cleanCols[1].toLowerCase();
      if (
        (firstLower.includes("rumah") ||
          firstLower === "no" ||
          firstLower === "blok") &&
        (secondLower.includes("nama") || secondLower.includes("kepala"))
      ) {
        skippedHeaderCount += 1;
        return;
      }

      const rawRumah = cleanCols[0].toUpperCase();
      const namaKKVal = cleanCols[1];
      if (!rawRumah || !namaKKVal) return;

      // Deteksi Blok & Format No. Rumah (misal "C1 / 05" atau "C1-05" atau "C1 05")
      let detectedBlok = bloks[0] || "C1";
      let formattedRumah = rawRumah;
      const matchRumah = rawRumah.match(
        /^([A-Z0-9]+)\s*[\/\- ]\s*([A-Z0-9]+)$/,
      );
      if (matchRumah) {
        detectedBlok = matchRumah[1];
        formattedRumah = `${matchRumah[1]} / ${matchRumah[2].padStart(2, "0")}`;
      } else {
        const prefixMatch = rawRumah.match(/^([A-Z]+\d*)/);
        if (prefixMatch) detectedBlok = prefixMatch[1];
      }

      newBloksSet.add(detectedBlok);

      const statusVal =
        cleanCols[2] && cleanCols[2].toLowerCase().includes("kontrak")
          ? "Kontrak"
          : "Tetap";
      const iuranRaw = cleanCols[3]
        ? Number(cleanCols[3].replace(/[^0-9]/g, ""))
        : 50000;
      const iuranVal = iuranRaw > 0 ? iuranRaw : 50000;
      const hpVal = cleanCols[4] || "-";

      const normalizedKey = formattedRumah.replace(/\s+/g, "").toLowerCase();
      if (!existingRumahMap.has(normalizedKey)) {
        const newObj = {
          id: `w-bulk-${Date.now()}-${idx}`,
          noRumah: formattedRumah,
          blok: detectedBlok,
          namaKK: namaKKVal,
          statusHuni: statusVal,
          anggotaKeluarga: 3,
          iuranWajib: iuranVal,
          hp: hpVal,
        };
        addedItems.push(newObj);
        existingRumahMap.set(normalizedKey, newObj);
      }
    });

    if (addedItems.length === 0) {
      showNotification(
        "Tidak ada data baru yang ditambahkan (pastikan format kolom: No. Rumah [Tab] Nama KK, dan nomor rumah belum duplikat).",
        "error",
      );
      return;
    }

    setBloks(Array.from(newBloksSet));
    setWargaList((prev) => [...prev, ...addedItems]);
    setBulkPasteText("");
    setShowBulkImport(false);
    showNotification(
      `Berhasil mengimpor ${addedItems.length} data warga baru dari Excel!${
        skippedHeaderCount > 0 ? " (1 baris judul dilewati)" : ""
      }`,
    );
  };

  const filteredWarga = wargaList.filter((w) => {
    const matchBlok = filterBlok === "SEMUA" || w.blok === filterBlok;
    const matchSearch =
      w.namaKK.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.noRumah.toLowerCase().includes(searchQuery.toLowerCase());
    return matchBlok && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Database Warga RT. 06 / RW. 016
            </h2>
            <p className="text-xs text-slate-500">
              Sumber data induk untuk status iuran bulanan, absensi kegiatan,
              serta pembuatan akun login warga.
            </p>
          </div>
          {isPengurus && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowBulkImport(!showBulkImport);
                  setShowFormWarga(false);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition"
              >
                <Upload className="w-4 h-4" />
                {showBulkImport
                  ? "Tutup Tempel Excel"
                  : "Tempel Data Excel (Sekaligus)"}
              </button>
              <button
                type="button"
                onClick={() => setShowAddBlok(!showAddBlok)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#0F4C81] text-[#0F4C81] hover:bg-blue-50 text-xs font-semibold transition"
              >
                <Plus className="w-4 h-4" />
                {showAddBlok ? "Tutup Kelola Blok" : "Tambah / Kelola Blok"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowBulkImport(false);
                  if (showFormWarga) resetFormWarga();
                  else setShowFormWarga(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold shadow-xs transition"
              >
                <UserPlus className="w-4 h-4" />
                {showFormWarga ? "Tutup Form Warga" : "Tambah Warga"}
              </button>
            </div>
          )}
        </div>

        {/* Form Tempel Data Warga Sekaligus dari Excel */}
        {showBulkImport && isPengurus && (
          <form
            onSubmit={handleBulkImportWarga}
            className="mb-6 p-5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#047857]">
                Tempel (Paste) Data Warga Sekaligus dari Microsoft Excel /
                Google Sheets
              </h3>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white border border-emerald-200 text-emerald-800 font-semibold">
                Format Kolom: No. Rumah | Nama Kepala Keluarga | Status
                (Tetap/Kontrak) | Nominal Iuran | No. WA
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Blok dan salin (Ctrl+C) baris data warga dari Excel Anda, lalu
              tempel (Ctrl+V) ke kotak di bawah ini. Kolom ke-3 sampai ke-5
              bersifat opsional (jika kosong otomatis diisi{" "}
              <strong>Tetap</strong> & <strong>Rp 50.000</strong>).
            </p>
            <textarea
              rows="6"
              required
              value={bulkPasteText}
              onChange={(e) => setBulkPasteText(e.target.value)}
              placeholder={`Contoh tempelan dari Excel (pisahkan kolom dengan Tab atau koma):\nC4 / 01\tBpk. Rahmat Hidayat\tTetap\t50000\t0812-4401-4401\nC4 / 02\tBpk. Surya Saputra\tKontrak\t50000\t0813-4402-4402\nC4 / 03\tBpk. Andi Wijaya`}
              className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-300 text-xs font-mono bg-white"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowBulkImport(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#047857] hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs"
              >
                Proses & Simpan Semua Warga
              </button>
            </div>
          </form>
        )}

        {/* Form Tambah Blok Baru & Kelola Daftar Blok */}
        {showAddBlok && isPengurus && (
          <div className="mb-5 p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-3">
            <form
              onSubmit={handleAddBlok}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="text-xs font-bold text-[#0F4C81]">
                Tambah Kode Blok Perumahan:
              </span>
              <input
                type="text"
                required
                value={newBlokName}
                onChange={(e) => setNewBlokName(e.target.value)}
                placeholder="Misal: C4 atau D1"
                className="px-3 py-1.5 rounded-lg border border-blue-300 text-sm bg-white uppercase w-40"
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#0F4C81] text-white text-xs font-semibold"
              >
                Simpan Blok
              </button>
              <button
                type="button"
                onClick={() => setShowAddBlok(false)}
                className="text-xs text-slate-500"
              >
                Tutup
              </button>
            </form>

            <div className="pt-2 border-t border-blue-200/70">
              <p className="text-[11px] font-bold text-slate-700 mb-2">
                Daftar Blok Aktif (Klik X untuk menghapus blok yang tidak
                dipakai):
              </p>
              <div className="flex flex-wrap gap-2">
                {bloks.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-blue-200 text-xs font-bold text-slate-800"
                  >
                    <span>Blok {b}</span>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleDeleteBlok(b)}
                        className="text-red-500 hover:text-red-700"
                        title={`Hapus Blok ${b}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Form Tambah / Edit Warga */}
        {showFormWarga && isPengurus && (
          <form
            onSubmit={handleSaveWarga}
            className="mb-6 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4"
          >
            <h3 className="text-sm font-bold text-slate-900">
              {editingWargaId
                ? "Edit Data Kepala Keluarga"
                : "Tambah Kepala Keluarga Baru"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Blok *
                </label>
                <select
                  value={blokWarga}
                  onChange={(e) => setBlokWarga(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  {bloks.map((b) => (
                    <option key={b} value={b}>
                      Blok {b}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor Rumah *
                </label>
                <input
                  type="text"
                  required
                  value={nomorUnit}
                  onChange={(e) => setNomorUnit(e.target.value)}
                  placeholder="Contoh: 14"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Kepala Keluarga *
                </label>
                <input
                  type="text"
                  required
                  value={namaKK}
                  onChange={(e) => setNamaKK(e.target.value)}
                  placeholder="Nama lengkap KK"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Status Huni
                </label>
                <select
                  value={statusHuni}
                  onChange={(e) => setStatusHuni(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="Tetap">Warga Tetap</option>
                  <option value="Kontrak">Warga Kontrak / Sewa</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Iuran Wajib / Bulan (Rp)
                </label>
                <input
                  type="number"
                  required
                  value={iuranWajib}
                  onChange={(e) => setIuranWajib(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor WhatsApp
                </label>
                <input
                  type="text"
                  value={hpWarga}
                  onChange={(e) => setHpWarga(e.target.value)}
                  placeholder="0812-xxxx-xxxx"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={resetFormWarga}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#047857] text-white text-xs font-semibold"
              >
                Simpan Data Warga
              </button>
            </div>
          </form>
        )}

        {/* Filter & Search */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama kepala keluarga atau nomor rumah..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <select
            value={filterBlok}
            onChange={(e) => setFilterBlok(e.target.value)}
            className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
          >
            <option value="SEMUA">Semua Blok ({bloks.join(", ")})</option>
            {bloks.map((b) => (
              <option key={b} value={b}>
                Blok {b}
              </option>
            ))}
          </select>
        </div>

        {/* Tabel Warga */}
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-700 text-xs uppercase border-b border-slate-200">
                <th className="py-3 px-4">No. Rumah</th>
                <th className="py-3 px-4">Kepala Keluarga</th>
                <th className="py-3 px-4">Status Huni</th>
                <th className="py-3 px-4">Iuran / Bln</th>
                <th className="py-3 px-4">Status Akun Portal</th>
                {isPengurus && <th className="py-3 px-4">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredWarga.map((w) => {
                const punyaAkun = akunWargaList.find(
                  (a) => a.wargaId === w.id || a.noRumah === w.noRumah,
                );
                return (
                  <tr key={w.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                      {w.noRumah}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">
                        {w.namaKK}
                      </div>
                      <div className="text-xs text-slate-500">WA: {w.hp}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          w.statusHuni === "Tetap"
                            ? "bg-blue-100 text-[#0F4C81]"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {w.statusHuni}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-700 whitespace-nowrap">
                      {formatRupiah(w.iuranWajib)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {punyaAkun ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Terdaftar (
                          {punyaAkun.username})
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">
                          Belum ada akun
                        </span>
                      )}
                    </td>
                    {isPengurus && (
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditWarga(w)}
                            className="p-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100"
                            title="Edit Warga"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          {(isKetuaRT || isAdmin) && !punyaAkun && (
                            <button
                              onClick={() => onNavigate("akun_warga")}
                              className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold"
                            >
                              + Buat Akun
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteWarga(w.id)}
                            className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                            title="Hapus Warga"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. KELOLA AKUN WARGA VIEW (KHUSUS KETUA RT & ADMIN)
// ============================================================================

function KelolaAkunWargaView({
  wargaList,
  akunWargaList,
  setAkunWargaList,
  currentUser,
  showNotification,
}) {
  const [selectedWargaId, setSelectedWargaId] = useState("");
  const [usernameInput, setUsernameInput] = useState("");
  const [pinInput, setPinInput] = useState("");
  const [searchAkun, setSearchAkun] = useState("");
  const [editingAkunId, setEditingAkunId] = useState(null);
  const [editPinValue, setEditPinValue] = useState("");

  const wargaBelumPunyaAkun = useMemo(() => {
    return wargaList.filter(
      (w) =>
        !akunWargaList.some(
          (a) =>
            a.wargaId === w.id ||
            a.noRumah.toLowerCase() === w.noRumah.toLowerCase(),
        ),
    );
  }, [wargaList, akunWargaList]);

  const handleSelectWargaForAkun = (wId) => {
    setSelectedWargaId(wId);
    const found = wargaList.find((w) => w.id === wId);
    if (found) {
      const autoUser = found.noRumah.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
      setUsernameInput(autoUser);
      setPinInput(String(Math.floor(1000 + Math.random() * 9000)));
    } else {
      setUsernameInput("");
      setPinInput("");
    }
  };

  const handleCreateAkun = (e) => {
    e.preventDefault();
    const targetWarga = wargaList.find((w) => w.id === selectedWargaId);
    if (!targetWarga || !usernameInput.trim() || !pinInput.trim()) return;

    const cleanUser = usernameInput.trim().toLowerCase();
    if (akunWargaList.some((a) => a.username.toLowerCase() === cleanUser)) {
      showNotification(
        `Username "${cleanUser}" sudah digunakan akun lain.`,
        "error",
      );
      return;
    }

    const newAkun = {
      id: `acc-${Date.now()}`,
      wargaId: targetWarga.id,
      noRumah: targetWarga.noRumah,
      namaKK: targetWarga.namaKK,
      username: cleanUser,
      pin: pinInput.trim(),
      aktif: true,
      dibuatOleh: currentUser?.role === "admin" ? "Admin" : "Ketua RT",
      tglDibuat: new Date().toISOString().split("T")[0],
    };

    setAkunWargaList([newAkun, ...akunWargaList]);
    setSelectedWargaId("");
    setUsernameInput("");
    setPinInput("");
    showNotification(
      `Akun login warga untuk ${targetWarga.namaKK} (${targetWarga.noRumah}) berhasil dibuat!`,
    );
  };

  const handleToggleAktif = (id) => {
    setAkunWargaList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, aktif: !a.aktif } : a)),
    );
    showNotification("Status keaktifan akun warga diperbarui.", "info");
  };

  const handleSaveResetPin = (id) => {
    if (!editPinValue.trim()) return;
    setAkunWargaList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, pin: editPinValue.trim() } : a)),
    );
    setEditingAkunId(null);
    setEditPinValue("");
    showNotification("PIN login warga berhasil diperbarui.");
  };

  const handleDeleteAkun = (id) => {
    setAkunWargaList((prev) => prev.filter((a) => a.id !== id));
    showNotification("Akun login warga telah dihapus.", "info");
  };

  const filteredAkun = akunWargaList.filter(
    (a) =>
      a.namaKK.toLowerCase().includes(searchAkun.toLowerCase()) ||
      a.noRumah.toLowerCase().includes(searchAkun.toLowerCase()) ||
      a.username.toLowerCase().includes(searchAkun.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900">
            Manajemen Akun Login Warga (Khusus Ketua RT)
          </h2>
          <p className="text-xs text-slate-500">
            Buatkan username & PIN agar warga terdaftar dapat login untuk
            melihat rincian kas, mengonfirmasi pembayaran iuran, dan mengajukan
            surat pengantar.
          </p>
        </div>

        {/* Form Pembuatan Akun Warga Baru */}
        <form
          onSubmit={handleCreateAkun}
          className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4 mb-6"
        >
          <h3 className="text-sm font-bold text-[#0F4C81] flex items-center gap-2">
            <UserPlus className="w-4 h-4" /> Buat Akun Warga Baru dari Database
            Warga
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pilih Kepala Keluarga *
              </label>
              <select
                required
                value={selectedWargaId}
                onChange={(e) => handleSelectWargaForAkun(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              >
                <option value="">
                  -- Pilih Warga ({wargaBelumPunyaAkun.length} belum punya akun)
                  --
                </option>
                {wargaBelumPunyaAkun.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.noRumah} — {w.namaKK}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Username Login *
              </label>
              <input
                type="text"
                required
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="Misal: c105"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                PIN Login (4-6 Digit) *
              </label>
              <input
                type="text"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Misal: 1105"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white font-mono"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs"
            >
              Buat & Aktifkan Akun Warga
            </button>
          </div>
        </form>

        {/* Pencarian Akun */}
        <div className="relative mb-4">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchAkun}
            onChange={(e) => setSearchAkun(e.target.value)}
            placeholder="Cari username, nomor rumah, atau nama warga..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>

        {/* Tabel Akun Warga Terdaftar */}
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-700 text-xs uppercase border-b border-slate-200">
                <th className="py-3 px-4">No. Rumah & Warga</th>
                <th className="py-3 px-4">Username</th>
                <th className="py-3 px-4">PIN Login</th>
                <th className="py-3 px-4">Status Akun</th>
                <th className="py-3 px-4">Dibuat</th>
                <th className="py-3 px-4">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredAkun.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{a.noRumah}</div>
                    <div className="text-xs text-slate-600">{a.namaKK}</div>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-[#0F4C81]">
                    {a.username}
                  </td>
                  <td className="py-3 px-4 font-mono">
                    {editingAkunId === a.id ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={editPinValue}
                          onChange={(e) => setEditPinValue(e.target.value)}
                          className="w-20 px-2 py-1 rounded border border-slate-300 text-xs"
                        />
                        <button
                          onClick={() => handleSaveResetPin(a.id)}
                          className="px-2 py-1 rounded bg-[#047857] text-white text-xs font-semibold"
                        >
                          Simpan
                        </button>
                        <button
                          onClick={() => setEditingAkunId(null)}
                          className="px-2 py-1 rounded bg-slate-200 text-slate-700 text-xs"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-semibold">
                        {a.pin}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {a.aktif ? (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                        Aktif
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700">
                        Nonaktif
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-500">
                    <div>{a.tglDibuat}</div>
                    <div>oleh {a.dibuatOleh}</div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setEditingAkunId(a.id);
                          setEditPinValue(a.pin);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-semibold"
                      >
                        Reset PIN
                      </button>
                      <button
                        onClick={() => handleToggleAktif(a.id)}
                        className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#0F4C81] hover:bg-blue-100 text-xs font-semibold"
                      >
                        {a.aktif ? "Nonaktifkan" : "Aktifkan"}
                      </button>
                      <button
                        onClick={() => handleDeleteAkun(a.id)}
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                        title="Hapus Akun"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
// 6. PROGRAM KERJA VIEW (TAMBAH, EDIT & HAPUS OLEH PENGURUS)
// ============================================================================

function ProgramView({
  programs,
  setPrograms,
  isPengurus,
  isKetuaRT,
  isAdmin,
  showNotification,
}) {
  const canEdit = isPengurus || isKetuaRT || isAdmin;
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [namaProg, setNamaProg] = useState("");
  const [kategoriProg, setKategoriProg] = useState("Keamanan");
  const [targetProg, setTargetProg] = useState("");
  const [anggaranProg, setAnggaranProg] = useState("");
  const [progressProg, setProgressProg] = useState("10");

  const resetForm = () => {
    setEditingId(null);
    setNamaProg("");
    setKategoriProg("Keamanan");
    setTargetProg("");
    setAnggaranProg("");
    setProgressProg("10");
    setShowForm(false);
  };

  const handleSaveProgram = (e) => {
    e.preventDefault();
    if (!namaProg.trim()) return;
    const progVal = Math.min(100, Math.max(0, Number(progressProg) || 0));

    if (editingId) {
      setPrograms((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                nama: namaProg.trim(),
                kategori: kategoriProg,
                target: targetProg.trim() || "Triwulan IV 2026",
                anggaran: anggaranProg.trim() || "Kas RT",
                progress: progVal,
                status: progVal >= 100 ? "Selesai" : "Berjalan",
              }
            : p,
        ),
      );
      showNotification("Program kerja RT berhasil diperbarui.");
    } else {
      const item = {
        id: `prg-${Date.now()}`,
        nama: namaProg.trim(),
        kategori: kategoriProg,
        target: targetProg.trim() || "Triwulan IV 2026",
        progress: progVal,
        anggaran: anggaranProg.trim() || "Kas RT",
        status: progVal >= 100 ? "Selesai" : "Berjalan",
      };
      setPrograms([item, ...programs]);
      showNotification("Program kerja RT baru berhasil ditambahkan.");
    }
    resetForm();
  };

  const handleEditProgram = (p) => {
    setEditingId(p.id);
    setNamaProg(p.nama);
    setKategoriProg(p.kategori);
    setTargetProg(p.target);
    setAnggaranProg(p.anggaran);
    setProgressProg(String(p.progress));
    setShowForm(true);
  };

  const handleDeleteProgram = (id) => {
    setPrograms((prev) => prev.filter((p) => p.id !== id));
    showNotification("Program kerja RT dihapus.", "info");
  };

  const updateProgress = (id, newProg) => {
    setPrograms((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              progress: Number(newProg),
              status: Number(newProg) >= 100 ? "Selesai" : "Berjalan",
            }
          : p,
      ),
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">
              Program Kerja RT. 06 / RW. 016
            </h2>
            <p className="text-xs text-slate-500">
              Rencana dan realisasi pembangunan fasilitas lingkungan Griya
              Family 4
            </p>
          </div>
          {canEdit && (
            <button
              type="button"
              onClick={() => {
                if (showForm) resetForm();
                else setShowForm(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-xs font-semibold shadow-xs"
            >
              {showForm ? (
                <X className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              <span>{showForm ? "Tutup Form" : "Tambah Program Kerja"}</span>
            </button>
          )}
        </div>

        {canEdit && showForm && (
          <form
            onSubmit={handleSaveProgram}
            className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
          >
            <h3 className="text-xs font-bold text-[#0F4C81] uppercase">
              {editingId
                ? "Edit Program Kerja RT"
                : "Tambah Program Kerja Baru"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Program Kerja *
                </label>
                <input
                  type="text"
                  required
                  value={namaProg}
                  onChange={(e) => setNamaProg(e.target.value)}
                  placeholder="Contoh: Pengecatan Marka Jalan & Portal Gang"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kategori
                </label>
                <select
                  value={kategoriProg}
                  onChange={(e) => setKategoriProg(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="Keamanan">Keamanan</option>
                  <option value="Infrastruktur">Infrastruktur</option>
                  <option value="Kebersihan">Kebersihan</option>
                  <option value="Sosial">Sosial</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Waktu
                </label>
                <input
                  type="text"
                  value={targetProg}
                  onChange={(e) => setTargetProg(e.target.value)}
                  placeholder="Misal: Desember 2026"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Anggaran & Progres (%)
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={anggaranProg}
                    onChange={(e) => setAnggaranProg(e.target.value)}
                    placeholder="Rp 1.000.000"
                    className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={progressProg}
                    onChange={(e) => setProgressProg(e.target.value)}
                    className="w-16 px-2 py-2 rounded-lg border border-slate-300 text-xs bg-white font-bold"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={resetForm}
                className="px-3.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              >
                Batal
              </button>
              <button
                type="submit"
                className="py-1.5 px-4 rounded-lg bg-[#047857] text-white text-xs font-semibold"
              >
                {editingId ? "Simpan Perubahan" : "Simpan Program"}
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {programs.map((p) => (
            <div
              key={p.id}
              className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-blue-100 text-[#0F4C81] text-xs font-bold">
                  {p.kategori}
                </span>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      p.status === "Selesai"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {p.status}
                  </span>
                  {canEdit && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleEditProgram(p)}
                        className="p-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100"
                        title="Edit Program"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProgram(p.id)}
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                        title="Hapus Program"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
              <h3 className="font-bold text-slate-900 text-base">{p.nama}</h3>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Target: {p.target}</span>
                <span>Anggaran: {p.anggaran}</span>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Progres Realisasi</span>
                  <span>{p.progress}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${p.progress >= 100 ? "bg-[#047857]" : "bg-[#0F4C81]"}`}
                    style={{ width: `${p.progress}%` }}
                  />
                </div>
                {canEdit && (
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={p.progress}
                    onChange={(e) => updateProgress(p.id, e.target.value)}
                    className="w-full mt-2 accent-[#0F4C81]"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. ABSENSI KEGIATAN WARGA VIEW (TAMBAH, EDIT & HAPUS OLEH PENGURUS)
// ============================================================================

function AbsensiView({
  absensiList,
  setAbsensiList,
  wargaList,
  isPengurus,
  isKetuaRT,
  isAdmin,
  showNotification,
}) {
  const canEdit = isPengurus || isKetuaRT || isAdmin;
  const [selectedId, setSelectedId] = useState(absensiList[0]?.id || "");
  const [editingAbsId, setEditingAbsId] = useState(null);
  const [newKegiatan, setNewKegiatan] = useState("");
  const [newJenis, setNewJenis] = useState("Kerja Bakti");
  const [newTanggal, setNewTanggal] = useState(
    new Date().toISOString().split("T")[0],
  );

  const currentAbsensi =
    absensiList.find((a) => a.id === selectedId) || absensiList[0];

  const resetAbsForm = () => {
    setEditingAbsId(null);
    setNewKegiatan("");
    setNewJenis("Kerja Bakti");
    setNewTanggal(new Date().toISOString().split("T")[0]);
  };

  const handleSaveKegiatan = (e) => {
    e.preventDefault();
    if (!newKegiatan.trim()) return;
    if (editingAbsId) {
      setAbsensiList((prev) =>
        prev.map((a) =>
          a.id === editingAbsId
            ? {
                ...a,
                kegiatan: newKegiatan.trim(),
                jenis: newJenis,
                tanggal: newTanggal,
              }
            : a,
        ),
      );
      showNotification("Data sesi kegiatan absensi berhasil diperbarui.");
    } else {
      const item = {
        id: `abs-${Date.now()}`,
        kegiatan: newKegiatan.trim(),
        jenis: newJenis,
        tanggal: newTanggal,
        hadir: [],
        izin: [],
      };
      setAbsensiList([item, ...absensiList]);
      setSelectedId(item.id);
      showNotification("Daftar hadir kegiatan baru berhasil dibuat.");
    }
    resetAbsForm();
  };

  const handleEditKegiatan = (item) => {
    setEditingAbsId(item.id);
    setNewKegiatan(item.kegiatan);
    setNewJenis(item.jenis);
    setNewTanggal(item.tanggal);
  };

  const handleDeleteKegiatan = (id) => {
    const updated = absensiList.filter((a) => a.id !== id);
    setAbsensiList(updated);
    if (selectedId === id) setSelectedId(updated[0]?.id || "");
    if (editingAbsId === id) resetAbsForm();
    showNotification("Sesi kegiatan absensi berhasil dihapus.", "info");
  };

  const toggleStatusWarga = (noRumah, targetStatus) => {
    if (!canEdit || !currentAbsensi) return;
    setAbsensiList((prev) =>
      prev.map((item) => {
        if (item.id !== currentAbsensi.id) return item;
        const cleanHadir = item.hadir.filter((r) => r !== noRumah);
        const cleanIzin = item.izin.filter((r) => r !== noRumah);
        if (targetStatus === "hadir") cleanHadir.push(noRumah);
        if (targetStatus === "izin") cleanIzin.push(noRumah);
        return { ...item, hadir: cleanHadir, izin: cleanIzin };
      }),
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 mb-1">
          Absensi Keikutsertaan Warga
        </h2>
        <p className="text-xs text-slate-500 mb-6">
          Rekap kehadiran warga pada kegiatan Kerja Bakti, Ronda Tiap Gang, dan
          Rapat Warga
        </p>

        {canEdit && (
          <form
            onSubmit={handleSaveKegiatan}
            className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
          >
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {editingAbsId ? "Edit Nama Kegiatan" : "Nama Kegiatan Baru"}
              </label>
              <input
                type="text"
                required
                value={newKegiatan}
                onChange={(e) => setNewKegiatan(e.target.value)}
                placeholder="Contoh: Ronda Malam Gang C3"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Jenis & Tanggal
              </label>
              <div className="flex gap-1.5">
                <select
                  value={newJenis}
                  onChange={(e) => setNewJenis(e.target.value)}
                  className="px-2 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="Kerja Bakti">Kerja Bakti</option>
                  <option value="Ronda Malam">Ronda Malam</option>
                  <option value="Rapat Warga">Rapat Warga</option>
                </select>
                <input
                  type="date"
                  value={newTanggal}
                  onChange={(e) => setNewTanggal(e.target.value)}
                  className="w-full px-2 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
            </div>
            <div className="flex gap-1.5">
              <button
                type="submit"
                className="flex-1 py-2 px-3 rounded-lg bg-[#0F4C81] text-white text-xs font-semibold"
              >
                {editingAbsId ? "Simpan Perubahan" : "+ Buat Sesi"}
              </button>
              {editingAbsId && (
                <button
                  type="button"
                  onClick={resetAbsForm}
                  className="py-2 px-2.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        )}

        {/* Pilihan Sesi Kegiatan */}
        <div className="flex flex-wrap gap-2 mb-5">
          {absensiList.map((a) => (
            <button
              key={a.id}
              onClick={() => setSelectedId(a.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                currentAbsensi?.id === a.id
                  ? "bg-[#0F4C81] text-white border-[#0F4C81]"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              [{a.jenis}] {a.kegiatan} ({a.tanggal})
            </button>
          ))}
        </div>

        {currentAbsensi && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-blue-50/70 p-4 rounded-xl border border-blue-100 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-slate-900">
                  {currentAbsensi.kegiatan}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                  Hadir: {currentAbsensi.hadir.length} Rumah
                </span>
                <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold">
                  Izin: {currentAbsensi.izin.length} Rumah
                </span>
                <span className="px-2.5 py-1 rounded-full bg-slate-200 text-slate-700 font-bold">
                  Tidak Hadir:{" "}
                  {Math.max(
                    0,
                    wargaList.length -
                      currentAbsensi.hadir.length -
                      currentAbsensi.izin.length,
                  )}{" "}
                  Rumah
                </span>
              </div>

              {canEdit && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleEditKegiatan(currentAbsensi)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 font-semibold"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit Sesi
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteKegiatan(currentAbsensi.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 font-semibold"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus Sesi
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {wargaList.map((w) => {
                const isHadir = currentAbsensi.hadir.includes(w.noRumah);
                const isIzin = currentAbsensi.izin.includes(w.noRumah);
                return (
                  <div
                    key={w.id}
                    className="p-3.5 rounded-xl border border-slate-200 bg-white flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-900">
                          {w.noRumah}
                        </span>
                        {isHadir ? (
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800">
                            Hadir
                          </span>
                        ) : isIzin ? (
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-800">
                            Izin
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-500">
                            Absen
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5 truncate">
                        {w.namaKK}
                      </p>
                    </div>

                    {canEdit && (
                      <div className="flex gap-1.5 pt-1 border-t border-slate-100">
                        <button
                          onClick={() => toggleStatusWarga(w.noRumah, "hadir")}
                          className={`flex-1 py-1 rounded text-[11px] font-semibold ${
                            isHadir
                              ? "bg-[#047857] text-white"
                              : "bg-slate-100 text-slate-600 hover:bg-emerald-50"
                          }`}
                        >
                          Hadir
                        </button>
                        <button
                          onClick={() => toggleStatusWarga(w.noRumah, "izin")}
                          className={`flex-1 py-1 rounded text-[11px] font-semibold ${
                            isIzin
                              ? "bg-amber-600 text-white"
                              : "bg-slate-100 text-slate-600 hover:bg-amber-50"
                          }`}
                        >
                          Izin
                        </button>
                        <button
                          onClick={() => toggleStatusWarga(w.noRumah, "none")}
                          className="px-2 py-1 rounded text-[11px] bg-slate-100 text-slate-500 hover:bg-red-50"
                        >
                          Reset
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 8. GALERI KEGIATAN VIEW (TAMBAH, EDIT & HAPUS OLEH PENGURUS)
// ============================================================================

function GaleriView({
  galeriList,
  setGaleriList,
  isPengurus,
  showNotification,
}) {
  const [editingId, setEditingId] = useState(null);
  const [judul, setJudul] = useState("");
  const [kategori, setKategori] = useState("Kerja Bakti");
  const [deskripsi, setDeskripsi] = useState("");
  const [fotoData, setFotoData] = useState("");
  const [fotoNama, setFotoNama] = useState("");

  const handleUploadFotoGaleri = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFotoNama(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setFotoData(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setEditingId(null);
    setJudul("");
    setKategori("Kerja Bakti");
    setDeskripsi("");
    setFotoData("");
    setFotoNama("");
  };

  const handleSaveGaleri = (e) => {
    e.preventDefault();
    if (!judul.trim()) return;

    if (editingId) {
      setGaleriList((prev) =>
        prev.map((g) =>
          g.id === editingId
            ? {
                ...g,
                judul: judul.trim(),
                kategori,
                deskripsi: deskripsi.trim() || g.deskripsi,
                fotoData: fotoData || g.fotoData,
                fotoNama: fotoNama || g.fotoNama,
              }
            : g,
        ),
      );
      showNotification("Dokumentasi galeri kegiatan berhasil diperbarui.");
    } else {
      const item = {
        id: `gal-${Date.now()}`,
        judul: judul.trim(),
        tanggal: new Date().toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        kategori,
        warna: "#0F4C81",
        deskripsi:
          deskripsi.trim() ||
          "Dokumentasi kegiatan warga RT. 06 / RW. 016 Perumahan Griya Family 4.",
        fotoData,
        fotoNama,
      };
      setGaleriList([item, ...galeriList]);
      showNotification("Dokumentasi kegiatan berhasil ditambahkan ke galeri.");
    }
    resetForm();
  };

  const handleEditGaleri = (g) => {
    setEditingId(g.id);
    setJudul(g.judul);
    setKategori(g.kategori);
    setDeskripsi(g.deskripsi);
    setFotoData(g.fotoData || "");
    setFotoNama(g.fotoNama || "");
  };

  const handleDeleteGaleri = (id) => {
    setGaleriList((prev) => prev.filter((g) => g.id !== id));
    if (editingId === id) resetForm();
    showNotification("Dokumentasi galeri dihapus.", "info");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 mb-1">
          Galeri Kegiatan Warga RT. 06
        </h2>
        <p className="text-xs text-slate-500 mb-6">
          Arsip dokumentasi kebersamaan warga Perumahan Griya Family 4
        </p>

        {isPengurus && (
          <form
            onSubmit={handleSaveGaleri}
            className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
          >
            <h3 className="text-xs font-bold text-[#0F4C81] uppercase">
              {editingId
                ? "Edit Dokumentasi Galeri"
                : "Tambah Dokumentasi Kegiatan Baru"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Judul Dokumentasi *
                </label>
                <input
                  type="text"
                  required
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  placeholder="Judul foto kegiatan..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kategori
                </label>
                <select
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="Kerja Bakti">Kerja Bakti</option>
                  <option value="Rapat Warga">Rapat Warga</option>
                  <option value="Acara Warga">Acara Warga</option>
                  <option value="Sosial & PKK">Sosial & PKK</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Keterangan Singkat
                </label>
                <input
                  type="text"
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  placeholder="Deskripsi kegiatan..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Upload Foto (Opsional)
                </label>
                <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-dashed border-slate-400 bg-white hover:bg-slate-100 cursor-pointer text-xs font-semibold text-slate-700">
                  <Upload className="w-4 h-4 text-[#0F4C81]" />
                  <span className="truncate">{fotoNama || "Pilih Foto"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadFotoGaleri}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                >
                  Batal
                </button>
              )}
              <button
                type="submit"
                className="py-2 px-4 rounded-lg bg-[#047857] text-white text-xs font-semibold"
              >
                {editingId ? "Simpan Perubahan" : "+ Tambah Galeri"}
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {galeriList.map((g) => (
            <div
              key={g.id}
              className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-xs flex flex-col justify-between"
            >
              <div>
                {g.fotoData ? (
                  <div className="h-44 bg-slate-100 relative overflow-hidden">
                    <img
                      src={g.fotoData}
                      alt={g.judul}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/75 text-white text-[11px] font-bold">
                      {g.kategori} • {g.tanggal}
                    </span>
                  </div>
                ) : (
                  <div
                    className="h-40 flex flex-col items-center justify-center text-white p-4 text-center"
                    style={{ backgroundColor: g.warna }}
                  >
                    <ImageIcon className="w-10 h-10 mb-2 opacity-80" />
                    <span className="text-xs uppercase tracking-wider font-bold opacity-90">
                      {g.kategori}
                    </span>
                    <span className="text-[11px] opacity-75 mt-0.5">
                      {g.tanggal}
                    </span>
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 text-base">
                    {g.judul}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {g.deskripsi}
                  </p>
                </div>
              </div>

              {isPengurus && (
                <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleEditGaleri(g)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-semibold"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteGaleri(g.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. ADMINISTRASI SURAT VIEW (WARGA LOGIN & KETUA RT)
// ============================================================================

function AdministrasiView({
  suratList,
  setSuratList,
  currentUser,
  isLoggedIn,
  isKetuaRT,
  isAdmin,
  onOpenLogin,
  showNotification,
}) {
  const canApprove = isKetuaRT || isAdmin;
  const [noRumah, setNoRumah] = useState(currentUser?.noRumah || "");
  const [pemohon, setPemohon] = useState(
    currentUser?.role === "warga" ? currentUser.name : "",
  );
  const [nik, setNik] = useState("");
  const [jenisSurat, setJenisSurat] = useState(
    "Surat Pengantar Pembuatan / Perpanjangan KTP & KK",
  );
  const [keperluan, setKeperluan] = useState("");
  const [selectedPrintSurat, setSelectedPrintSurat] = useState(null);

  useEffect(() => {
    if (currentUser?.role === "warga") {
      setNoRumah(currentUser.noRumah);
      setPemohon(currentUser.name);
    }
  }, [currentUser]);

  const handleAjukanSurat = (e) => {
    e.preventDefault();
    if (!noRumah.trim() || !pemohon.trim() || !keperluan.trim()) return;
    const newSurat = {
      id: `SRT-06-${String(suratList.length + 1).padStart(3, "0")}`,
      noRumah: noRumah.trim(),
      pemohon: pemohon.trim(),
      nik: nik.trim() || "321607xxxxxxxxxx",
      jenisSurat,
      keperluan: keperluan.trim(),
      tanggal: new Date().toISOString().split("T")[0],
      status: canApprove ? "Disetujui" : "Menunggu Persetujuan",
    };
    setSuratList([newSurat, ...suratList]);
    setNik("");
    setKeperluan("");
    showNotification("Permohonan surat pengantar RT berhasil dikirim.");
  };

  const handleApprove = (id) => {
    setSuratList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "Disetujui" } : s)),
    );
    showNotification("Surat pengantar telah disetujui Ketua RT.");
  };

  const visibleSurat = useMemo(() => {
    if (canApprove) return suratList;
    if (currentUser?.role === "warga") {
      return suratList.filter(
        (s) => s.noRumah.toLowerCase() === currentUser.noRumah.toLowerCase(),
      );
    }
    return [];
  }, [suratList, canApprove, currentUser]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 mb-1">
          Layanan Pengurusan Administrasi & Surat Pengantar RT
        </h2>
        <p className="text-xs text-slate-500 mb-6">
          Pengajuan surat pengantar domisili, KTP/KK, SKCK, maupun surat
          keterangan usaha bagi warga RT. 06 Griya Family 4.
        </p>

        {!isLoggedIn ? (
          <div className="p-6 rounded-xl bg-amber-50 border border-amber-200 text-center space-y-3">
            <Lock className="w-8 h-8 text-amber-700 mx-auto" />
            <h3 className="font-bold text-slate-900 text-base">
              Login Akun Warga Diperlukan
            </h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              Untuk mengajukan permohonan surat pengantar resmi RT. 06, silakan
              masuk menggunakan akun warga yang telah dibuatkan oleh Ketua RT.
            </p>
            <button
              onClick={onOpenLogin}
              className="px-5 py-2.5 rounded-xl bg-[#0F4C81] text-white text-xs font-semibold"
            >
              Login Sekarang
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleAjukanSurat}
            className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4 mb-6"
          >
            <h3 className="text-sm font-bold text-[#0F4C81]">
              Formulir Pengajuan Surat Pengantar
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  No. Rumah *
                </label>
                <input
                  type="text"
                  required
                  readOnly={currentUser.role === "warga"}
                  value={noRumah}
                  onChange={(e) => setNoRumah(e.target.value)}
                  placeholder="Contoh: C1 / 02"
                  className={`w-full px-3 py-2 rounded-lg border border-slate-300 text-sm ${
                    currentUser.role === "warga"
                      ? "bg-slate-100 font-semibold"
                      : "bg-white"
                  }`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Pemohon *
                </label>
                <input
                  type="text"
                  required
                  value={pemohon}
                  onChange={(e) => setPemohon(e.target.value)}
                  placeholder="Nama lengkap sesuai KTP"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  NIK (16 Digit)
                </label>
                <input
                  type="text"
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  placeholder="3216xxxxxxxxxxxx"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Jenis Surat Pengantar *
                </label>
                <select
                  value={jenisSurat}
                  onChange={(e) => setJenisSurat(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="Surat Pengantar Pembuatan / Perpanjangan KTP & KK">
                    Pengantar KTP & Kartu Keluarga
                  </option>
                  <option value="Surat Keterangan Domisili Warga">
                    Surat Keterangan Domisili
                  </option>
                  <option value="Surat Pengantar SKCK Kepolisian">
                    Pengantar SKCK Kepolisian
                  </option>
                  <option value="Surat Keterangan Usaha (SKU)">
                    Surat Keterangan Usaha (SKU)
                  </option>
                  <option value="Surat Pengantar Nikah / KUA">
                    Surat Pengantar Nikah (N1-N4)
                  </option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Keterangan / Keperluan *
                </label>
                <input
                  type="text"
                  required
                  value={keperluan}
                  onChange={(e) => setKeperluan(e.target.value)}
                  placeholder="Jelaskan keperluan pengurusan berkas..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-xs font-semibold"
              >
                Kirim Pengajuan Surat
              </button>
            </div>
          </form>
        )}

        {/* Daftar Riwayat Surat */}
        {isLoggedIn && (
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-700 text-xs uppercase border-b border-slate-200">
                  <th className="py-3 px-4">No. Reg & Tanggal</th>
                  <th className="py-3 px-4">Pemohon</th>
                  <th className="py-3 px-4">Jenis Surat & Keperluan</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {visibleSurat.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="py-6 text-center text-xs text-slate-500"
                    >
                      Belum ada pengajuan surat untuk akun Anda.
                    </td>
                  </tr>
                ) : (
                  visibleSurat.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="font-mono font-bold text-xs text-slate-800">
                          {s.id}
                        </div>
                        <div className="text-xs text-slate-500">
                          {s.tanggal}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">
                          {s.pemohon}
                        </div>
                        <div className="text-xs text-slate-500">
                          Rumah {s.noRumah}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-800">
                          {s.jenisSurat}
                        </div>
                        <div className="text-xs text-slate-500">
                          {s.keperluan}
                        </div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {s.status === "Disetujui" ? (
                          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                            Disetujui
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                            Menunggu Persetujuan
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {canApprove && s.status !== "Disetujui" && (
                            <button
                              onClick={() => handleApprove(s.id)}
                              className="px-2.5 py-1 rounded-lg bg-[#047857] text-white text-xs font-semibold"
                            >
                              Setujui
                            </button>
                          )}
                          <button
                            onClick={() => setSelectedPrintSurat(s)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-[#0F4C81] hover:bg-blue-100 text-xs font-semibold"
                          >
                            <Printer className="w-3.5 h-3.5" /> Preview Surat
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Preview Surat Resmi */}
      {selectedPrintSurat && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 border border-slate-200 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="text-center border-b-2 border-slate-900 pb-3">
              <p className="text-xs font-bold uppercase tracking-wider">
                Rukun Tetangga 06 / Rukun Warga 016
              </p>
              <p className="text-sm font-extrabold uppercase">
                Perumahan Griya Family 4
              </p>
              <p className="text-[11px] text-slate-600">
                Desa Sarimukti, Kecamatan Cibitung, Kabupaten Bekasi, Jawa Barat
                17520
              </p>
            </div>
            <div className="text-center py-1">
              <h4 className="font-bold underline uppercase text-sm">
                {selectedPrintSurat.jenisSurat}
              </h4>
              <p className="text-xs text-slate-600">
                Nomor: {selectedPrintSurat.id}/RT.06-RW.016/GF4/2026
              </p>
            </div>
            <div className="text-xs text-slate-800 space-y-2 leading-relaxed">
              <p>
                Yang bertanda tangan di bawah ini Ketua RT. 06 / RW. 016
                Perumahan Griya Family 4, Desa Sarimukti, Kecamatan Cibitung,
                Kabupaten Bekasi, menerangkan bahwa:
              </p>
              <div className="pl-4 space-y-1 font-medium">
                <p>
                  Nama Lengkap : <strong>{selectedPrintSurat.pemohon}</strong>
                </p>
                <p>NIK : {selectedPrintSurat.nik}</p>
                <p>
                  Alamat : Perumahan Griya Family 4 Blok{" "}
                  {selectedPrintSurat.noRumah}, RT. 06 / RW. 016, Desa
                  Sarimukti, Cibitung, Kab. Bekasi
                </p>
                <p>Keperluan : {selectedPrintSurat.keperluan}</p>
              </div>
              <p className="pt-2">
                Demikian surat pengantar ini dibuat dengan sebenarnya untuk
                dapat dipergunakan sebagaimana mestinya.
              </p>
            </div>
            <div className="flex justify-end pt-4 text-xs text-center">
              <div>
                <p>Cibitung, {selectedPrintSurat.tanggal}</p>
                <p className="font-bold mt-1">Ketua RT. 06 / RW. 016</p>
                <div className="my-3 inline-block px-3 py-1 border border-emerald-700 text-emerald-800 font-bold rounded text-[10px]">
                  {selectedPrintSurat.status === "Disetujui"
                    ? "TERVERIFIKASI DIGITAL RT.06"
                    : "MENUNGGU TANDA TANGAN"}
                </div>
                <p className="font-bold underline">Bpk. H. Ahmad Fauzi</p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <button
                onClick={() => setSelectedPrintSurat(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
              >
                Tutup
              </button>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F4C81] text-white text-xs font-semibold"
              >
                <Printer className="w-3.5 h-3.5" /> Cetak Dokumen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODAL MODIFIKASI MENU (KHUSUS ADMIN)
// ============================================================================

function MenuEditorModal({
  menuItems,
  setMenuItems,
  onClose,
  showNotification,
}) {
  const moveItem = (index, direction) => {
    const newArr = [...menuItems];
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= newArr.length) return;
    [newArr[index], newArr[targetIdx]] = [newArr[targetIdx], newArr[index]];
    setMenuItems(newArr);
  };

  const toggleVisibility = (id) => {
    setMenuItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, visible: !m.visible } : m)),
    );
  };

  const updateLabel = (id, newLabel) => {
    setMenuItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, label: newLabel } : m)),
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Modifikasi Menu Navigasi (Admin)
            </h3>
            <p className="text-xs text-slate-500">
              Ubah nama menu, atur urutan tampilan, atau sembunyikan modul
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
          {menuItems.map((m, idx) => (
            <div
              key={m.id}
              className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50"
            >
              <div className="flex flex-col">
                <button
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  className="p-0.5 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === menuItems.length - 1}
                  className="p-0.5 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                value={m.label}
                onChange={(e) => updateLabel(m.id, e.target.value)}
                className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
              />
              <button
                onClick={() => toggleVisibility(m.id)}
                disabled={m.id === "dashboard"}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                  m.visible
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {m.visible ? "Tampil" : "Sembunyi"}
              </button>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
          <button
            onClick={() => {
              setMenuItems(DEFAULT_MENU_ITEMS);
              showNotification("Menu dikembalikan ke pengaturan awal.", "info");
            }}
            className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600"
          >
            Reset Default
          </button>
          <button
            onClick={() => {
              onClose();
              showNotification("Perubahan susunan menu berhasil disimpan.");
            }}
            className="px-5 py-2 rounded-lg bg-[#0F4C81] text-white text-xs font-semibold"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// KOMPONEN PEMBATAS AKSES & MODAL LOGIN
// ============================================================================

function RestrictedAccessView({ title, description, onOpenLogin }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-xl mx-auto shadow-xs space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
        <Lock className="w-7 h-7" />
      </div>
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
      <div className="pt-2">
        <button
          onClick={onOpenLogin}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-sm font-semibold shadow-sm transition"
        >
          <LogIn className="w-4 h-4" />
          Masuk ke Akun Portal
        </button>
      </div>
    </div>
  );
}

function LoginModal({ onClose, akunWargaList, onLoginSuccess }) {
  const [loginMode, setLoginMode] = useState("warga"); // 'warga' | 'pengurus'
  const [username, setUsername] = useState("");
  const [pinWarga, setPinWarga] = useState("");
  const [selectedRole, setSelectedRole] = useState("bendahara");
  const [pinPengurus, setPinPengurus] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleLoginWarga = (e) => {
    e.preventDefault();
    setErrorMsg("");
    const found = akunWargaList.find(
      (a) =>
        a.username.toLowerCase() === username.trim().toLowerCase() &&
        a.pin === pinWarga.trim(),
    );
    if (!found) {
      setErrorMsg(
        "Username atau PIN warga tidak sesuai. Hubungi Ketua RT jika belum memiliki akun.",
      );
      return;
    }
    if (!found.aktif) {
      setErrorMsg(
        "Akun warga Anda sedang dinonaktifkan sementara oleh Ketua RT.",
      );
      return;
    }
    onLoginSuccess({
      role: "warga",
      name: found.namaKK,
      noRumah: found.noRumah,
      wargaId: found.wargaId,
      username: found.username,
    });
  };

  const handleLoginPengurus = (e) => {
    e.preventDefault();
    setErrorMsg("");
    const credentials = {
      admin: { pin: "1234", name: "Administrator Portal RT. 06" },
      ketua_rt: { pin: "0616", name: "Bpk. H. Ahmad Fauzi (Ketua RT. 06)" },
      bendahara: {
        pin: "2026",
        name: "Ibu Siti Aminah, S.E. (Bendahara RT. 06)",
      },
    };
    const target = credentials[selectedRole];
    if (pinPengurus.trim() !== target.pin) {
      setErrorMsg(
        "PIN Pengurus salah. Silakan periksa kembali PIN akses Anda.",
      );
      return;
    }
    onLoginSuccess({
      role: selectedRole,
      name: target.name,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">
              Login Portal RT. 06
            </h3>
            <p className="text-xs text-slate-500">
              Perumahan Griya Family 4 • Sarimukti
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Switch Mode Login */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
          <button
            type="button"
            onClick={() => {
              setLoginMode("warga");
              setErrorMsg("");
            }}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              loginMode === "warga"
                ? "bg-white text-[#0F4C81] shadow-xs"
                : "text-slate-600"
            }`}
          >
            Login Warga
          </button>
          <button
            type="button"
            onClick={() => {
              setLoginMode("pengurus");
              setErrorMsg("");
            }}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              loginMode === "pengurus"
                ? "bg-white text-[#047857] shadow-xs"
                : "text-slate-600"
            }`}
          >
            Login Pengurus RT
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {loginMode === "warga" ? (
          <form onSubmit={handleLoginWarga} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Username Warga
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Contoh: c102"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                PIN Login Warga
              </label>
              <input
                type="password"
                required
                value={pinWarga}
                onChange={(e) => setPinWarga(e.target.value)}
                placeholder="Masukkan PIN"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="p-3 rounded-xl bg-blue-50 text-[11px] text-blue-900">
              <strong>Demo Akun Warga:</strong> Username{" "}
              <code className="font-mono font-bold">c102</code> • PIN{" "}
              <code className="font-mono font-bold">1102</code> (Bpk. Budi
              Santoso - C1 / 02). Akun warga baru dibuatkan oleh Ketua RT.
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#0F4C81] hover:bg-blue-900 text-white text-sm font-semibold shadow-sm"
            >
              Masuk sebagai Warga
            </button>
          </form>
        ) : (
          <form onSubmit={handleLoginPengurus} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Jabatan / Role Pengurus
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white font-semibold"
              >
                <option value="bendahara">
                  Bendahara RT (Kelola Kas & Iuran)
                </option>
                <option value="ketua_rt">
                  Ketua RT. 06 (Akun Warga, Surat & Program)
                </option>
                <option value="admin">Admin Sistem (Akses Penuh & Menu)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                PIN Akses Pengurus
              </label>
              <input
                type="password"
                required
                value={pinPengurus}
                onChange={(e) => setPinPengurus(e.target.value)}
                placeholder="Masukkan PIN Pengurus"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 text-[11px] text-emerald-900 space-y-0.5">
              <div>
                <strong>PIN Demo Pengurus:</strong>
              </div>
              <div>
                • Bendahara: <code className="font-mono font-bold">2026</code> |
                Ketua RT: <code className="font-mono font-bold">0616</code> |
                Admin: <code className="font-mono font-bold">1234</code>
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#047857] hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm"
            >
              Masuk sebagai Pengurus
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
