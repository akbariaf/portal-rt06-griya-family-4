import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

const url = Deno.env.get('SUPABASE_URL')!;
const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
const publicClient = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });

const normalizeUsername = (value: unknown) => String(value ?? '').trim().toLowerCase();
const validPin = (value: unknown) => /^\d{8,12}$/.test(String(value ?? ''));
const validUsername = (value: string) => /^[a-z0-9._-]{3,32}$/.test(value);
const internalEmail = (username: string) => `${username}@login.portalrt06.invalid`;

async function getCaller(req: Request) {
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return null;
  const { data: account } = await admin.from('portal_accounts')
    .select('id, role, active, username').eq('auth_user_id', data.user.id).maybeSingle();
  if (!account?.active || !['admin', 'ketua_rt'].includes(account.role)) return null;
  return { user: data.user, account };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method tidak diizinkan.' }, 405);

  try {
    const body = await req.json();
    const action = String(body.action || 'login');

    if (action === 'login') {
      const username = normalizeUsername(body.username);
      const pin = String(body.pin ?? '');
      if (!validUsername(username) || !validPin(pin)) return json({ error: 'Username atau PIN tidak valid.' }, 400);

      const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
      const { data: allowed, error: limitError } = await admin.rpc('consume_portal_login_attempt', {
        p_username: username, p_ip: ip,
      });
      if (limitError || allowed !== true) return json({ error: 'Terlalu banyak percobaan. Coba lagi 15 menit kemudian.' }, 429);

      const { data: account, error: accountError } = await admin.from('portal_accounts')
        .select('auth_email, active').eq('username', username).maybeSingle();
      if (accountError || !account?.active) return json({ error: 'Username atau PIN salah, atau akun tidak aktif.' }, 401);

      const { data, error } = await publicClient.auth.signInWithPassword({ email: account.auth_email, password: pin });
      if (error || !data.session) return json({ error: 'Username atau PIN salah.' }, 401);
      return json({ session: data.session });
    }

    if (action === 'bootstrap_admin') {
      const suppliedSecret = String(body.bootstrapSecret || '');
      const expectedSecret = Deno.env.get('PORTAL_BOOTSTRAP_SECRET') || '';
      if (!expectedSecret || suppliedSecret.length < 24 || suppliedSecret !== expectedSecret) return json({ error: 'Bootstrap secret tidak valid.' }, 403);
      const { count, error: countError } = await admin.from('portal_accounts').select('id', { count: 'exact', head: true });
      if (countError || (count ?? 0) > 0) return json({ error: 'Bootstrap hanya tersedia sebelum akun pertama dibuat.' }, 409);
      const username = normalizeUsername(body.username);
      const pin = String(body.pin ?? '');
      const fullName = String(body.fullName || 'Administrator Portal RT').trim();
      if (!validUsername(username) || !validPin(pin) || fullName.length < 3) return json({ error: 'Username, nama, atau PIN tidak valid. PIN harus 8–12 digit.' }, 400);
      return await createAccount({ username, pin, fullName, role: 'admin', noRumah: null });
    }

    const caller = await getCaller(req);
    if (!caller) return json({ error: 'Akses ditolak. Hanya admin atau Ketua RT yang dapat mengelola akun.' }, 403);

    if (action === 'create_account') {
      const username = normalizeUsername(body.username);
      const pin = String(body.pin ?? '');
      const role = String(body.role || 'warga');
      const fullName = String(body.fullName || '').trim();
      const noRumah = body.noRumah ? String(body.noRumah).trim() : null;
      if (!validUsername(username) || !validPin(pin) || fullName.length < 3 || !['warga','ketua_rt','bendahara','admin'].includes(role)) {
        return json({ error: 'Data akun tidak valid. Username 3–32 karakter dan PIN 8–12 digit.' }, 400);
      }
      if (caller.account.role !== 'admin' && role !== 'warga') return json({ error: 'Ketua RT hanya dapat membuat akun warga.' }, 403);
      return await createAccount({ username, pin, fullName, role, noRumah });
    }

    if (action === 'list_accounts') {
      const { data, error } = await admin.from('portal_accounts')
        .select('id, username, full_name, role, no_rumah, active, created_at').order('created_at', { ascending: false });
      if (error) throw error;
      return json({ accounts: data || [] });
    }

    if (action === 'set_active') {
      const id = String(body.id || '');
      const active = body.active === true;
      const { data, error } = await admin.from('portal_accounts')
        .update({ active, updated_at: new Date().toISOString() }).eq('id', id)
        .select('id, username, active').single();
      if (error) throw error;
      return json({ account: data });
    }

    return json({ error: 'Aksi tidak dikenal.' }, 400);
  } catch (error) {
    console.error('portal-auth error:', error);
    return json({ error: 'Terjadi kesalahan pada layanan autentikasi.' }, 500);
  }
});

async function createAccount(input: { username: string; pin: string; fullName: string; role: string; noRumah: string | null }) {
  const email = internalEmail(input.username);
  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email, password: input.pin, email_confirm: true,
    user_metadata: { portal_username: input.username },
  });
  if (createError || !created.user) return json({ error: createError?.message || 'Gagal membuat akun.' }, 400);

  const { data: account, error: insertError } = await admin.from('portal_accounts').insert({
    auth_user_id: created.user.id, auth_email: email, username: input.username,
    full_name: input.fullName, role: input.role, no_rumah: input.noRumah,
  }).select('id, username, full_name, role, no_rumah, active').single();
  if (insertError) {
    await admin.auth.admin.deleteUser(created.user.id);
    return json({ error: insertError.message }, 400);
  }
  return json({ account }, 201);
}
