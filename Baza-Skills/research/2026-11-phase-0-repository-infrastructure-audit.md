# Phase 0 — Repository & Infrastructure Discovery Audit

Date: 2026-11-29
Repository: Baza-web/baza-firecrawl
Branch audited: baza/automation-platform-foundation
Method: read-only inspection of repository tree, README, SELF_HOST.md, root Docker Compose, API package metadata, API env example, Dockerfile, Helm values and CI workflows.

## Executive result

The repository is a substantial Firecrawl source fork, not yet a Baza application. It contains Firecrawl's API, crawler/browser services, queues, SDKs, examples, deployment templates, tests and CI. Baza's product architecture, team model and skill library are documented, but the Baza frontend, Baza application API, tenant database, agent runtime, skill manager UI, video studio and publishing workflows are not implemented.

**Recommendation:** keep Firecrawl as a private research/crawling service and build the Baza product as a separate application boundary. Do not expose the raw Firecrawl API directly on the public automation domain.

## 1. Existing repository structure

- `apps/api`: TypeScript Firecrawl API and queue/harness.
- `apps/playwright-service-ts`: browser-based scraping service.
- `apps/nuq-postgres`: PostgreSQL image/schema for Firecrawl NuQ queue.
- `apps/local`: Rust-based Firecrawl Local.
- `apps/*-sdk`: SDKs for JavaScript, Python, Go, Rust and other languages.
- `examples/`: integrations and deployment examples.
- `examples/kubernetes/firecrawl-helm/`: Helm deployment templates.
- `.github/workflows/`: CI, tests, image builds and release workflows.
- Root `docker-compose.yaml`: self-hosting stack.
- Baza docs: `BAZA_AUTOMATION_PLATFORM.md`, `Baza-AI-TEAM.md`, `Baza-Skills/`, `AGENTS.md`.

No Baza-owned application directory was found in the audited tree. The planned `apps/baza-automation-web` and `apps/baza-automation-api` are not present.

## 2. Existing build baseline

From `apps/api/package.json` and `apps/api/Dockerfile`:
- Node.js 22 base image.
- pnpm 11.4.0.
- TypeScript and Express 5 API.
- BullMQ/Redis dependencies and Firecrawl NuQ queue infrastructure.
- PostgreSQL client.
- OpenTelemetry packages.
- Native Rust binding and Go HTML-to-Markdown shared library built into the API image.
- Vitest, Oxlint and Oxfmt.
- API, harness and worker entry points.

This is Firecrawl's baseline, not a decision for Baza's frontend or app API. No Baza framework should be chosen until hosting and product-boundary decisions are confirmed.

## 3. Compose topology observed

Root Compose defines API, Playwright service, Redis, RabbitMQ, NuQ PostgreSQL and optional FoundationDB services. Services use a private Docker bridge network. The API is published to the host using the Compose port mapping; dependency services are not published in this file.

## 4. Production blockers

### Critical: API authentication and exposure
The checked-in `SELF_HOST.md` says the baseline self-hosted API is unauthenticated when `USE_DB_AUTHENTICATION=false`; setting that variable alone is not a complete authentication design.

- Do not map Firecrawl port 3002 directly to the public internet.
- Do not point `automation.baza-boutique.com` directly at Firecrawl.
- Keep Firecrawl on a private Docker/network boundary.
- Put an authenticated Baza API in front of it.
- Keep admin and internal listeners private; never expose them through the public reverse proxy.

### Critical: default database credentials
Compose defaults NuQ PostgreSQL credentials to postgres when values are omitted. Replace defaults with unique secrets for any non-local deployment. Never commit secret values.

### Critical: persistence and recovery
The self-host guide explicitly says root Compose defines no persistent volumes for NuQ PostgreSQL, Redis or RabbitMQ. Data durability, backups and restore tests must be designed before production.

### High: version pinning
The self-host guide recommends an exact Firecrawl release tag. Pin source commit, container image digests and important dependencies. Do not deploy an unpinned moving branch or mutable latest tags as a production release.

### High: capacity
Compose assigns significant CPU/RAM limits to API and Playwright. Helm examples request multiple GiB for services and several worker replicas. Measure actual VPS capacity and expected crawl concurrency before selecting deployment topology.

### High: SSRF and crawl abuse
Baza must apply server-side URL validation, DNS/IP and redirect checks, block localhost/private/link-local/cloud metadata targets, rate-limit per tenant/domain, constrain depth/concurrency and audit crawl activity. Firecrawl's protections do not replace Baza's own authorization and quota layer.

### High: Helm values are examples, not production defaults
The checked Helm values have NuQ persistence disabled and use mutable latest image tags in example values. Do not deploy them as-is.

## 5. Licensing

The repository includes Firecrawl's AGPL-3.0 licence. Before offering a modified or hosted version to customers, obtain legal review of the exact deployment, modification and service model and any AGPL obligations. This is not legal advice.

## 6. Recommended target topology

```
Internet
  |
HTTPS reverse proxy / WAF
  |
Baza Web App (authenticated)
  |
Baza Application API
  |-- Auth / Workspace / Brand / RBAC
  |-- Agent Orchestrator + durable task queue
  |-- Skill registry / evaluator
  |-- Research / Content / Video services
  |-- Approval and Publishing Gateway
  |
Private service network
  |-- Firecrawl API (not public)
  |-- Playwright service
  |-- Baza PostgreSQL (separate product database)
  |-- Baza queue / Redis
  |-- Object storage for research and media
  |
External model/publishing providers through server-side adapters
```

Keep Firecrawl's internal NuQ database separate from Baza's product database. Do not place Baza tenant tables in Firecrawl's internal queue schema. Use explicit service APIs and asynchronous job contracts.

## 7. Recommended architecture decisions

| Decision | Recommendation |
|---|---|
| Product boundary | Separate Baza app from Firecrawl |
| Firecrawl exposure | Private only |
| Baza database | Separate PostgreSQL database/schema with Baza-owned migrations |
| Queues | Separate Baza workflow queue from Firecrawl crawl queue |
| Media storage | Object storage, not database blobs |
| Agent design | Small orchestrator with bounded specialist workers |
| Publishing | Human approval required |
| Deployment | Pinned releases, secrets, backups, health checks and rollback |

## 8. Facts still needed from the owner

The repository cannot tell us:
1. VPS provider, CPU, RAM, storage, OS and Docker capacity.
2. Whether a production VPS exists and whether it is shared with other Baza systems.
3. DNS provider and current records for automation.baza-boutique.com.
4. Reverse proxy in use (Nginx, Caddy, Traefik or other).
5. Whether to stage first on a temporary hostname.
6. Preferred model providers and monthly budget ceiling.
7. Preferred object storage provider and expected media volume.
8. Whether managed PostgreSQL exists or will be self-hosted.

Do not send credentials in chat or commit them to Git. Configure them later through a secure secret manager/environment.

## 9. Phase 0 exit checklist

- [x] Confirm repository and working branch.
- [x] Inspect root layout and major Firecrawl services.
- [x] Inspect API build/package baseline.
- [x] Inspect Compose service/network topology.
- [x] Inspect environment contract and self-hosting guide.
- [x] Identify unsafe production defaults and security blockers.
- [x] Inspect deployment examples and CI workflows.
- [x] Define Baza/Firecrawl service boundary.
- [ ] Confirm VPS and DNS facts.
- [ ] Choose deployment target and staging strategy.
- [ ] Approve Baza app framework/repository boundary.
- [ ] Pin Firecrawl release/commit for deployment.

## 10. Next engineering phase

After hosting facts and product-boundary decisions are confirmed:
1. Create the Baza application workspace.
2. Add authenticated app shell and workspace/brand selector.
3. Define Baza-owned migrations for users, workspaces, memberships, roles, brands, skills, agents, tasks, approvals and audit events.
4. Add durable task/job model with idempotency, retries, cancellation and event history.
5. Add model/provider adapter interfaces without credentials.
6. Add integration and tenant-isolation tests.
7. Connect Firecrawl only through a private server-side adapter.

## 11. Verification limits

This was a GitHub source audit only. No Codespaces terminal was accessed, Docker containers were not started, dependencies were not installed, tests were not run, no VPS or DNS was changed, no live endpoint was probed and no deployment was performed. Runtime health and hosting capacity remain unverified.
