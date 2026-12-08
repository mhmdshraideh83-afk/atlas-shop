import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_ANON_KEY, isConfigured } from './config.js';
// Keep the admin auth session in memory only. Opening /admin again requires a fresh sign-in.
export const supabase = isConfigured() ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession:false, autoRefreshToken:true, detectSessionInUrl:true } }) : null;
export async function requireClient(){ if(!supabase) throw new Error('أضف بيانات Supabase في js/config.js أولاً.'); return supabase; }
