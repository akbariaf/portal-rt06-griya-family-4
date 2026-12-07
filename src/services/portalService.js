import { supabase } from '../lib/supabaseClient';

export async function fetchAllPortalData() {
  const [
    blokRes,
    wargaRes,
    akunRes,
    iuranRes,
    kasRes,
    inventarisRes,
    prokerRes,
    absensiRes,
    galeriRes,
    suratRes,
  ] = await Promise.all([
    supabase.from('blok_rt').select('*').order('kode_blok', { ascending: true }),
    supabase.from('warga').select('*').order('no_rumah', { ascending: true }),
    supabase.from('akun_warga').select('*').order('no_rumah', { ascending: true }),
    supabase.from('pembayaran_iuran').select('*').order('tanggal_bayar', { ascending: false }),
    supabase.from('buku_kas').select('*').order('tanggal', { ascending: false }),
    supabase.from('inventaris_rt').select('*').order('nama_aset', { ascending: true }),
    supabase.from('program_kerja').select('*').order('created_at', { ascending: false }),
    supabase.from('absensi_kegiatan').select('*').order('tanggal', { ascending: false }),
    supabase.from('galeri_kegiatan').select('*').order('tanggal', { ascending: false }),
    supabase.from('administrasi_surat').select('*').order('tanggal_aju', { ascending: false }),
  ]);

  const errors = [
    blokRes.error,
    wargaRes.error,
    akunRes.error,
    iuranRes.error,
    kasRes.error,
    inventarisRes.error,
    prokerRes.error,
    absensiRes.error,
    galeriRes.error,
    suratRes.error,
  ].filter(Boolean);

  if (errors.length > 0) {
    throw errors[0];
  }

  return {
    blokList: (blokRes.data || []).map((b) => b.kode_blok),
    wargaList: wargaRes.data || [],
    akunWargaList: akunRes.data || [],
    pembayaranList: iuranRes.data || [],
    bukuKasList: kasRes.data || [],
    inventarisList: inventarisRes.data || [],
    programKerjaList: prokerRes.data || [],
    absensiList: absensiRes.data || [],
    galeriList: galeriRes.data || [],
    suratList: suratRes.data || [],
  };
}

export async function simpanWarga(wargaData) {
  const { data, error } = await supabase
    .from('warga')
    .insert([wargaData])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function simpanPembayaranIuran(payload) {
  const dataIuran = {
    no_kwitansi: payload.no_kwitansi,
    no_rumah: payload.no_rumah,
    nama_kk: payload.nama_kk,
    blok: payload.blok,
    periode: payload.periode,
    tanggal_bayar: payload.tanggal_bayar,
    metode_bayar: payload.metode_bayar || 'Transfer',
    nominal_total: 50000,
    pos_sampah: 12000,
    pos_keamanan: 23000,
    pos_kas_rt: 7000,
    pos_pju: 6000,
    pos_kematian_rw: 1000,
    pos_kas_rw: 1000,
    status_verifikasi: payload.status_verifikasi || 'Lunas',
    bukti_url: payload.bukti_url || null,
    catatan: payload.catatan || null,
  };

  const { data, error } = await supabase
    .from('pembayaran_iuran')
    .insert([dataIuran])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function simpanBukuKas(payload) {
  const { data, error } = await supabase
    .from('buku_kas')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;
  return data;
}