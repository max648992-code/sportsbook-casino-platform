import { createClient } from "npm:@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: corsHeaders });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET") return json({ error: "Method not allowed" }, 405);

  const authorization = req.headers.get("Authorization");
  const token = authorization?.replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Authentication required" }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  let defaultPublishableKey = "";
  try {
    const keys = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") ?? "{}");
    defaultPublishableKey = keys.default ?? "";
  } catch {
    defaultPublishableKey = "";
  }
  const publishableKey =
    Deno.env.get("SUPABASE_ANON_KEY") ??
    Deno.env.get("SUPABASE_PUBLISHABLE_KEY") ??
    defaultPublishableKey;

  if (!supabaseUrl || !publishableKey) {
    return json({ error: "Function auth configuration is unavailable" }, 503);
  }

  const supabase = createClient(supabaseUrl, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return json({ error: "Invalid or expired session" }, 401);

  return json({
    service: "NANGAI VIP",
    status: "limited",
    checkedAt: new Date().toISOString(),
    capabilities: {
      authentication: { enabled: true, mode: "Cambodia phone and password" },
      playerProfiles: { enabled: true },
      adminManagement: { enabled: false, reason: "No verified server-managed administrator roles are configured." },
      walletLedger: { enabled: false, reason: "No audited financial ledger or authorized payment backend is connected." },
      deposits: { enabled: false, reason: "No approved payment provider or signed webhook integration is configured." },
      withdrawals: { enabled: false, reason: "No approved payout provider, identity checks, or dual-control review is configured." },
      sportsData: { enabled: false, reason: "No licensed sports data provider is connected." },
      wagering: { enabled: false, reason: "No licensed sportsbook, risk controls, or settlement service is connected." },
      casinoCatalog: { enabled: false, reason: "No authorized casino content provider is connected." },
      casinoLaunch: { enabled: false, reason: "No authorized provider launch and callback integration is configured." },
    },
    liveMoneyAndWagering: "disabled",
    jurisdictionNotice: {
      market: "Cambodia",
      onlineGambling: "prohibited",
      effectiveDate: "2026-09-30",
      source: "https://akp.gov.kh/index.php/post/detail/382667",
    },
    note: "This endpoint reports readiness only. It does not create balances, payments, bets, or provider sessions.",
  });
});
