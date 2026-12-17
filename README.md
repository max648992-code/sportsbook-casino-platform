
# Sportsbook & Casino Platform

A full-stack software engineering project focused on the architecture and development of modern sports betting and casino platforms.

The project explores scalable web applications, real-time data integration, game management, secure user authentication, and interactive user experiences.

## About the Project

This project demonstrates the technical architecture behind a sportsbook and casino platform, combining sports data services, casino game integrations, backend services, and a responsive frontend.

The primary goal is to explore reliable, maintainable, and scalable software systems for sports and casino applications.

<img alt="Preview Image" src="./public/proj1.png">
<img alt="Preview Image" src="./public/proj2.png">

## Core Features

### Sportsbook System
- Sports event and competition management
- Real-time sports data integration
- Event markets and odds management
- Betting slip interface
- Sports event statistics and results
- Backend APIs for sportsbook operations

### Casino System
- Casino game catalog and game management
- Integration architecture for third-party game providers
- Interactive game interfaces
- Game session management
- Transaction processing architecture
- Support for original game development

### Platform Infrastructure
- User authentication and authorization
- RESTful API architecture
- Real-time data communication
- Database management
- Responsive frontend design
- Logging, monitoring, and error handling
- Scalable backend services

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Next.js, TypeScript |
| Backend | Node.js, Express.js |
| Programming | JavaScript, TypeScript, PHP |
| Database | PostgreSQL, MongoDB |
| APIs | REST APIs, WebSockets |
| Infrastructure | Docker, AWS, Nginx |
| Development | Git, GitHub, CI/CD |

*The technologies listed represent the project's development stack and may vary depending on the implementation.*

## Architecture Overview

```text
                 Frontend Application
                         |
                  API Gateway
                         |
        +----------------+----------------+
        |                |                |
  Sportsbook API     Casino API       User API
        |                |                |
  Sports Data       Game Providers    Authentication
        |                |                |
        +----------------+----------------+
                         |
                    Data Layer
                         |
                PostgreSQL / MongoDB
```

## Engineering Focus

This project focuses on:

- Modular software architecture
- Reliable API integrations
- Real-time data processing
- Secure application development
- Performance optimization
- Maintainable and reusable components
- Scalable backend infrastructure

## Responsible Development

This repository is intended for software engineering, educational, and demonstration purposes.

The project focuses on application architecture, software integrations, and technical implementation.

Any real-money gaming functionality must be developed and operated in accordance with applicable laws, licensing requirements, age restrictions, and responsible gaming standards.

Third-party services and game integrations require appropriate authorization.

## Project Status

🚧 Under Development

Features and architecture may evolve as development progresses.

## NANGAI VIP configuration and current integration status

The frontend branding is **NANGAI VIP**. English is the default interface language; Khmer is available from the language selector. The Khmer resource currently translates the common navigation, account, wallet labels, and basic game/authentication labels. Some less frequently used screens and provider-supplied content may still fall back to English.

### Local development

1. Copy `.env.example` to `.env`.
2. Set `VITE_SUPABASE_URL` to your Supabase project URL.
3. Set `VITE_SUPABASE_ANON_KEY` to the project's publishable key (a legacy anon key is also supported).
4. Set `VITE_HOST_API` only when you have a trusted, deployed platform API that implements the endpoints used by this frontend.
5. Install dependencies with `npm install --legacy-peer-deps`, then run `npm run dev`. Use `npm run build` to run the TypeScript check and production build.

Never put a Supabase `service_role` key, database password, provider secret, or signing key in a `VITE_*` variable. Vite exposes these variables to every browser visitor.

### Phone authentication

The configured sign-in method is Cambodia phone number + password (normalized to E.164 with the `+855` country code). To allow sign-up without SMS, phone confirmations must be disabled in Supabase Auth. This means a phone number is **not verified as belonging to the person registering**. Do not use this mode for high-risk accounts, withdrawals, or identity checks. Password recovery is not self-service without a verified recovery channel; the current UI directs users to administrator support.

### Services that are not included in this frontend repository

The connected Supabase project now includes a player `public.profiles` table protected by Row Level Security. Supabase Auth and profiles do not implement the separate platform API expected by the legacy sportsbook/casino UI. An authenticated `platform-status` Edge Function reports integration readiness. The following are not implemented and remain disabled:

- Wallet balances and transaction ledger
- Deposits, withdrawals, and payment-provider callbacks
- Sports fixtures, odds, bet placement, settlement, and history
- Casino provider catalog, launch sessions, and game callbacks
- Admin roles, audit logs, fraud controls, and support operations

Do not simulate real balances, fabricate successful deposits/withdrawals, or accept bets in the browser. The frontend blocks casino, sports betting, deposit, withdrawal, and balance API requests by default, and fails closed when the platform API is missing. The `platform-status` Edge Function is deployed with JWT verification enabled and reports these features as disabled. Monetary operations would require an authorized server, idempotency, audit trails, reconciliation, and strict access controls.

**Cambodia restriction:** The Royal Government of Cambodia announced that all online gambling and online betting, inside or outside casino premises, are strictly prohibited from 30 September 2026. This project must not be enabled for online wagering in Cambodia. See the official [Agence Kampuchea Presse announcement](https://akp.gov.kh/index.php/post/detail/382667). Any non-gambling deployment or use in another jurisdiction requires separate legal review.

### Deployment checklist

- Configure the environment variables in the hosting provider; do not commit `.env`.
- Confirm Supabase Auth phone provider and confirmation settings.
- Add application tables only with reviewed migrations and Row Level Security policies tailored to each table.
- Deploy the trusted platform API and set `VITE_HOST_API` to its public HTTPS base URL.
- Configure allowed origins, authentication/JWT verification, rate limits, monitoring, backups, and provider webhook signature verification.
- Complete end-to-end tests for registration, sign-in, session expiry, language switching, and all backend workflows in a non-production environment.
- Review dependency audit findings and update the lockfile before production deployment.

**Status:** Player profiles are implemented with RLS. The authenticated `platform-status` Edge Function is deployed with JWT verification enabled. The frontend now fails closed when the platform API is missing and blocks casino, sports betting, deposits, withdrawals, and money-related API calls by default. This repository is not a live-money service and must not be enabled for online wagering in Cambodia. The Royal Government of Cambodia announced that all online gambling and betting, inside or outside casino premises, are strictly prohibited from 30 September 2026; see the official [Agence Kampuchea Presse announcement](https://akp.gov.kh/index.php/post/detail/382667). Keep live wagering and payment integrations disabled. Any non-gambling use or operation in another jurisdiction requires separate legal review.

