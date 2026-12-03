// Supabase Edge Function: assign-secret-santa (Deno runtime). Not implemented yet.
// Deploy with: npx supabase functions deploy assign-secret-santa

Deno.serve(() =>
  new Response(JSON.stringify({ error: "assign-secret-santa is not implemented yet" }), {
    status: 501,
    headers: { "Content-Type": "application/json" },
  }),
);
