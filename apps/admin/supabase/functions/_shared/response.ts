// Shared response helpers for Edge Functions
import { corsHeaders } from './cors.ts';

/** Return a JSON success response with CORS headers. */
export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

/** Return a JSON error response with CORS headers. */
export function errorResponse(
  message: string,
  status = 400,
  code?: string,
): Response {
  return new Response(
    JSON.stringify({ error: message, ...(code ? { code } : {}) }),
    {
      status,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    },
  );
}
