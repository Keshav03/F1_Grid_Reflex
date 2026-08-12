import { createClient } from '@supabase/supabase-js';
import { env } from './env.js';

// Service-role key: this client only ever runs server-side, never ships to the browser.
export const supabase = createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
  auth: { persistSession: false },
});
