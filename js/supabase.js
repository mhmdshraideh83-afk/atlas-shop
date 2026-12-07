import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_ANON_KEY, isConfigured } from './config.js';
export const supabase = isConfigured() ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession:true, autoRefreshToken:true, detectSessionInUrl:true } }) : null;
export async function requireClient(){ if(!supabase) throw new Error('أضف بيانات Supabase في js/config.js أولاً.'); return supabase; }
