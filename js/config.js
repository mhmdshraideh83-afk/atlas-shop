// Supabase project URL and public anon/publishable key. Never put a service role key here.
export const SUPABASE_URL = 'https://lingxzxijewklhppwzhj.supabase.co/rest/v1/';
export const SUPABASE_ANON_KEY = 'sb_publishable_VL893_WrMY_ajhGsfUvBNw_uoyyB5rt';
export const WHATSAPP_NUMBER = '96279893075';
export const CURRENCY = 'JOD';
export const isConfigured = () => !SUPABASE_URL.includes('YOUR_PROJECT') && !SUPABASE_ANON_KEY.includes('YOUR_');
