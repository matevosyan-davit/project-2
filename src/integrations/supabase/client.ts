import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// In production, fail fast if required env vars are missing. In development,
// avoid throwing during module evaluation to keep the app booting, but throw
// with a clear message if any Supabase API is actually used.
let supabaseClient: SupabaseClient<Database> | unknown;
const missingEnvMessage = 'Missing Supabase environment variables. Define VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env.local file.';

if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
  if (import.meta.env.PROD) {
    throw new Error(missingEnvMessage);
  }
  // Development fallback: a proxy that throws on use with guidance.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const throwingProxy: any = new Proxy(
    {},
    {
      get() {
        throw new Error(missingEnvMessage);
      },
      apply() {
        throw new Error(missingEnvMessage);
      },
    }
  );
  supabaseClient = throwingProxy;
} else {
  supabaseClient = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      storage: localStorage,
      persistSession: true,
      autoRefreshToken: true,
    }
  });
}

export const supabase = supabaseClient as SupabaseClient<Database>;