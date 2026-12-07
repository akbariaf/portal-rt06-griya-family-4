import { supabase } from '../lib/supabaseClient';

export async function loginWithUsernamePin(username, pin) {
  const { data, error } = await supabase.functions.invoke('portal-auth', {
    body: { action: 'login', username, pin },
  });
  if (error) throw new Error(data?.error || error.message || 'Login gagal.');
  if (data?.error) throw new Error(data.error);
  if (!data?.session?.access_token || !data?.session?.refresh_token) {
    throw new Error('Server tidak mengembalikan sesi login yang valid.');
  }
  const { error: sessionError } = await supabase.auth.setSession({
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
  });
  if (sessionError) throw sessionError;
  return getPortalProfile();
}

export async function getPortalProfile() {
  const { data, error } = await supabase.rpc('get_my_portal_profile');
  if (error) throw error;
  if (!data?.active) throw new Error('Profil tidak aktif atau belum terdaftar.');
  return data;
}

export async function restorePortalSession() {
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) throw error;
  if (!session) return null;
  try {
    return await getPortalProfile();
  } catch {
    await supabase.auth.signOut();
    return null;
  }
}

export async function logoutPortal() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function managePortalAccounts(payload) {
  const { data, error } = await supabase.functions.invoke('portal-auth', { body: payload });
  if (error) throw new Error(data?.error || error.message);
  if (data?.error) throw new Error(data.error);
  return data;
}
