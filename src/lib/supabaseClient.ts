import { createBrowserClient } from "@supabase/ssr";

console.log("ENV URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
console.log("ENV KEY:", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl) {
  throw new Error("Missing SUPABASE URL");
}

if (!supabaseAnonKey) {
  throw new Error("Missing SUPABASE KEY");
}

// Cookie-backed browser client (@supabase/ssr): the session is stored in
// cookies, so server route handlers and server components that read the
// session with createServerClient (see lib/supabaseServer.ts) can see it.
// A plain supabase-js client keeps the session in localStorage instead,
// which the server cannot read — that bounced signed-in buyers back to
// /login when they hit /api/checkout or the members pages.
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);
