# Baza Automation — deployment runbook

Target: https://automation.baza-boutique.com

## Safety boundary

This deployment is for a **new, separate VPS**. Do not run these steps on the existing Baza ERP VPS (162.35.16.168). Do not change the ERP Docker Compose project, Nginx configuration, DNS records or firewall.

The repository branch is source code only. Committing these files does not deploy the application or change DNS.

## Current release scope

The initial Next.js dashboard shell is a UI foundation with placeholder metrics and disabled actions. Authentication, API, database, research queue, Firecrawl integration, AI providers and publishing are not implemented yet. Do not present this shell as a production-ready automation service or collect customer data in it.

## DNS

After a **new VPS** has been purchased and its public IPv4 address is known, create this record at the authoritative DNS provider for baza-boutique.com:

| Type | Name | Value | TTL |
|---|---|---|---|
| A | automation | NEW_VPS_PUBLIC_IPV4 | 300 seconds / Auto |

- Replace NEW_VPS_PUBLIC_IPV4 with the IP shown in the new VPS control panel.
- Do not use the existing ERP IP 162.35.16.168.
- Do not create an AAAA record unless the VPS provider has assigned working IPv6.
- If using Cloudflare proxy, initially set the record to DNS-only until HTTPS issuance and origin health are confirmed; then enable proxy if desired.
- Do not change nameservers or the root/apex records.

## New VPS prerequisites

- Ubuntu 24.04 LTS
- 4 vCPU, 16 GB RAM, 320 GB SSD recommended starting size
- Public IPv4 address
- Inbound TCP 22 (preferably restricted to administrator IP), 80 and 443
- Docker Engine and Docker Compose plugin
- Git access to this repository
- A dedicated non-root deploy user with Docker access

## Deploy the dashboard shell

1. Clone the repository on the new VPS and check out branch baza/automation-platform-foundation.
2. Confirm the DNS A record resolves to the new VPS IP.
3. Install Docker Engine and the Compose plugin using the official Docker Ubuntu instructions.
4. From the repository root, inspect infra/baza-automation/compose.yaml and apps/baza-automation-web/Dockerfile.
5. Build and start only this separate project:

   docker compose -f infra/baza-automation/compose.yaml up -d --build

6. Check status and logs:

   docker compose -f infra/baza-automation/compose.yaml ps

   docker compose -f infra/baza-automation/compose.yaml logs --tail=100

7. Confirm the site responds over HTTPS and that Caddy obtained a valid certificate.

Caddy obtains and renews TLS certificates automatically once DNS points to this VPS and ports 80/443 are reachable.

## Rollback

From the repository root on the new VPS:

   docker compose -f infra/baza-automation/compose.yaml down

This stops only the Baza Automation Compose project and does not touch the ERP server.

## Before production data or public launch

Implement and verify authentication, workspace isolation, server-side authorization, secure sessions, CSRF protection, rate limiting, audit logs, persistent database and backups, provider-secret management, SSRF-safe crawling, monitoring and restore tests. Keep public publishing disabled until explicit approval workflows and platform integrations are tested.

## DNS/provider access boundary

DNS changes must be made at the provider authoritative for baza-boutique.com (for example Cloudflare or the domain registrar DNS panel). No DNS provider credentials or VPS SSH session are available through this repository integration, so DNS and server provisioning are not performed by a Git commit.
