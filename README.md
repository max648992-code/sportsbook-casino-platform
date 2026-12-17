# NANGAI VIP — Free Play Platform

A bilingual English and Khmer entertainment website with free knowledge, focus, and memory challenges.

## NANGAI VIP

The frontend branding is **NANGAI VIP**. English is the default interface language and Khmer is available from the language selector. Some less frequently used screens and provider-supplied content may still fall back to English.

## Local development

1. Copy `.env.example` to `.env`.
2. Set `VITE_SUPABASE_URL` to your Supabase project URL.
3. Set `VITE_SUPABASE_ANON_KEY` to the project's publishable key (a legacy anon key is also supported).
4. Set `VITE_HOST_API` only when you have a trusted backend API that implements the endpoints used by this frontend.
5. Install dependencies with `npm install --legacy-peer-deps`, then run `npm run dev`. Use `npm run build` to run the TypeScript check and production build.

Never put a Supabase `service_role` key, database password, provider secret, or signing key in a `VITE_*` variable. Vite exposes these variables to every browser visitor.

## Phone authentication

The configured sign-in method is Cambodia phone number + password (normalized to E.164 with the `+855` country code). To allow sign-up without SMS, phone confirmations must be disabled in Supabase Auth. This means a phone number is **not verified as belonging to the person registering**. Password recovery is not self-service without a verified recovery channel; the current UI directs users to administrator support.

Supabase notes that phone numbers can be recycled. With confirmation disabled, the site cannot prove that a new registrant owns the number. Treat this as a limited account setup until a secure recovery method and stronger account protection are added; do not use it for sensitive accounts.


## Current integration status

The connected Supabase project includes a player `public.profiles` table protected by Row Level Security. Supabase Auth and profiles do not implement the separate platform API expected by the legacy application. An authenticated `platform-status` Edge Function reports integration readiness.

The following backend services are not implemented and remain disabled:

- Wallet balances and transaction ledger
- Deposits, withdrawals, and payment-provider callbacks
- Sports fixtures, odds, bet placement, settlement, and history
- Casino provider catalog, launch sessions, and game callbacks
- Admin roles, audit logs, fraud controls, and support operations

The frontend blocks money-related and external game-provider API requests by default, and fails closed when the platform API is missing. Do not fabricate successful payments, withdrawals, balances, or provider sessions. The `platform-status` Edge Function reports these integrations as disabled.

## Deployment checklist

- Configure Supabase URL and publishable key in the hosting provider; do not commit `.env`.
- Test phone/password registration and sign-in using non-customer test accounts.
- Keep unimplemented financial and external provider integrations disabled.
- Before enabling regulated or third-party functionality, obtain the required approvals and legal review for the intended operating jurisdiction.
- Configure HTTPS, strict allowed origins, monitoring, backups, and rate limits.
- Review dependency audit findings and update the lockfile before any public deployment.

**Status:** Player profiles are implemented with RLS. The authenticated `platform-status` Edge Function is deployed with JWT verification enabled. The frontend fails closed when the platform API is missing and keeps unimplemented financial and provider integrations disabled.
