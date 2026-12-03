// Supabase Edge Function: send-invitation (Deno runtime). Not implemented yet.
// Deploy with: npx supabase functions deploy send-invitation

Deno.serve(() =>
  new Response(JSON.stringify({ error: "send-invitation is not implemented yet" }), {
    status: 501,
    headers: { "Content-Type": "application/json" },
  }),
);
