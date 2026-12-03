// Supabase Edge Function: send-notification (Deno runtime). Not implemented yet.
// Deploy with: npx supabase functions deploy send-notification

Deno.serve(() =>
  new Response(JSON.stringify({ error: "send-notification is not implemented yet" }), {
    status: 501,
    headers: { "Content-Type": "application/json" },
  }),
);
