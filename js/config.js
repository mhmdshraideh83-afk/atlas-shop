// Supabase project URL and public anon/publishable key. Never put a service role key here.
export const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
export const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
export const WHATSAPP_NUMBER = '96279893075';
export const CURRENCY = 'JOD';
export const isConfigured = () => !SUPABASE_URL.includes('YOUR_PROJECT') && !SUPABASE_ANON_KEY.includes('YOUR_');
