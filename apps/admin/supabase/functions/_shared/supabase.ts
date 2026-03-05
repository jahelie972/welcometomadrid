// Shared Supabase client factories for Edge Functions
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Creates a Supabase client with the user's JWT for row-level security.
 * Use this for authenticated operations where RLS should apply.
 */
export function createUserClient(req: Request): SupabaseClient {
  return createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_ANON_KEY')!,
    {
      global: {
        headers: { Authorization: req.headers.get('Authorization')! },
      },
    },
  );
}

/**
 * Creates a Supabase admin client using the service role key.
 * Bypasses RLS — use only for server-side operations.
 */
export function createAdminClient(): SupabaseClient {
  return createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );
}

/**
 * Extracts the authenticated user from the request JWT.
 * Returns the user object or throws an error.
 */
export async function getAuthUser(supabase: SupabaseClient) {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) {
    throw new Error('Unauthorized');
  }
  return user;
}
