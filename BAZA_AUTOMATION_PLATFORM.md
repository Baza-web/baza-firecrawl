# Baza Automation Platform

Target application: https://automation.baza-boutique.com

## Product direction

Build a Baza-owned web application around the Firecrawl engine. Firecrawl remains the crawling/search infrastructure; the Baza application provides the business-facing frontend, workflows, approvals, brand knowledge, publishing and reporting. Do not expose the raw Firecrawl API or its admin routes publicly.

## Experience

- Responsive desktop and mobile dashboard branded for Baza.
- Main navigation: Overview, Discovery, Sources, Crawl Jobs, Research Library, Content Studio, SEO Planner, Publishing Queue, Competitors, Analytics, Integrations, Settings.
- Brand workspace switcher: Baza Boutique, Silver Boutique, Ceylon Gem Boutique, Maison Dor.
- Overview cards: discovery runs, pages indexed, research items awaiting review, drafts in progress, scheduled posts, published content and traffic metrics.
- Every research item and generated asset has source URLs, capture time, brand, status and reviewer/audit history.

## Core workflow

1. Discover topics, keywords, competitor domains or trusted publications.
2. Collect pages through queued Firecrawl search/map/crawl/scrape jobs with per-domain limits and safe URL validation.
3. Store page metadata, extracted text, canonical URL, source and crawl timestamps.
4. Analyse factual summaries, trend signals, keyword clusters and content briefs with source references.
5. Create original articles, product education, Pinterest concepts, social captions and video scripts. Never republish source articles verbatim.
6. Keep content in draft until an authorised human approves it.
7. Publish through explicit platform integrations and a publishing queue; record remote IDs and outcomes.
8. Ingest available analytics and connect performance to content campaigns.

## Initial application architecture

- apps/baza-automation-web: Baza frontend (Next.js/TypeScript, responsive UI).
- apps/baza-automation-api: Baza application API, authentication, RBAC, tenant/brand scoping, workflow orchestration and integrations.
- Firecrawl API: private internal crawling service, reachable only by the application backend on a private network.
- PostgreSQL: Baza-owned records, users, roles, sources, jobs, research documents, content, approvals and publishing records.
- Redis/queue: asynchronous discovery, crawl, AI generation and publishing jobs.
- Object storage: crawl exports, generated media and report artefacts.

These are target components; they are not yet implemented by this document.

## Initial data model

- Workspace, User, Role, Membership
- Brand, BrandGuideline, ProductReference
- Source, SourcePolicy, Competitor
- DiscoveryRun, CrawlJob, CrawledPage
- ResearchItem, TrendSignal, KeywordCluster
- ContentBrief, ContentDraft, ContentAsset
- Approval, PublishingAccount, PublishingJob
- Campaign, AnalyticsSnapshot, AuditEvent

All business records must be scoped to a workspace and, where applicable, a brand. Keep source provenance and generated-content lineage.

## Security and operational requirements

- Authenticate all dashboard and API routes.
- Enforce workspace/brand permissions on the server, not only in the UI.
- Keep Firecrawl, AI-provider and publishing credentials in server-side secrets; never expose them to browser code or Git.
- Do not expose Firecrawl's unauthenticated self-hosted API publicly. Put it behind private networking and a Baza API authentication boundary.
- Validate and restrict crawl targets; block localhost, private IP ranges, cloud metadata endpoints and unsafe redirect destinations to prevent SSRF.
- Apply crawl rate limits, domain allowlists/denylists, job quotas and retention policies.
- Keep approval-before-publish as the default. No unattended public publishing until each platform integration has been tested and explicitly enabled.
- Log access, approvals, publishing actions and integration changes.

## Domain and deployment

- Public application: automation.baza-boutique.com -> frontend behind HTTPS.
- Application API: same-origin /api or a separately protected API hostname.
- Firecrawl API: private service only; never point public DNS directly at port 3002.
- Configure DNS, TLS, reverse proxy, environment secrets, database backups, health checks and rollback on the hosting/VPS environment.
- The GitHub repository and branch are source control only; creating this branch does not deploy or configure DNS.

## Delivery phases

### Phase 0 — repository and deployment discovery
Inspect the fork's package manager, workspace layout, existing UI conventions, self-hosting requirements and target VPS/DNS setup. Pin the Firecrawl release/commit used for deployment.

### Phase 1 — dashboard foundation
Build the responsive shell, authentication boundary, workspace/brand selector, overview page, navigation and health status. Use mock data only until application services are connected.

### Phase 2 — research backend
Add database schema, job queue, source management, Firecrawl adapter, crawl history, provenance and research library.

### Phase 3 — AI content workflow
Add briefs, SEO analysis, draft generation, brand voice rules, source citations and approval states.

### Phase 4 — publishing and analytics
Connect approved publishing channels, scheduling, remote publish status and analytics ingestion.

### Phase 5 — production hardening
RBAC tests, SSRF protection, rate limits, observability, backups, restore tests, security review and production deployment.

## Acceptance criteria for first release

- A user can sign in and select an authorised Baza brand.
- The dashboard works on mobile and desktop.
- A user can add a source/topic and start a crawl.
- Crawl progress and errors are visible.
- Results are saved with source URL and crawl timestamp.
- A user can create an original draft from selected research.
- Drafts cannot be published without an authorised approval.
- No secret or raw Firecrawl admin endpoint is exposed to the browser.