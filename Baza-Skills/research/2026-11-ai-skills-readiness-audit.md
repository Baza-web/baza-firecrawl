# Baza AI Skills & Automation Readiness Audit

Audit date: 2026-11-29
Repository: Baza-web/baza-firecrawl
Branch: `baza/automation-platform-foundation`
Scope: repository files and registry inspected; public upstream skill sources checked; no runtime agent execution or deployment performed.

## Executive assessment

The repository currently contains a useful breadth of specialist instructions, but it is not yet a working multi-agent workforce. The registry has 21 skill-source records. The imported set covers product, design, software engineering, marketing, SEO/GEO, security, testing, planning, context engineering, content and codebase knowledge.

**Important distinction:** Skills do not increase the base model's intelligence or change its weights. They improve task-specific procedures, context selection, domain knowledge and repeatability when the runtime actually loads them. A skill sitting in GitHub but not discovered by the agent has no operational effect.

There is no defensible single "IQ" or percentage-smartness score for this library. The following is a qualitative coverage assessment based on the current repository catalogue, not benchmark results:

| Capability | Current coverage | Assessment |
|---|---|---|
| Product planning and requirements | Strong | PRD, prioritisation and feature briefs are represented |
| Frontend / UI design | Strong, with a licence caveat | Multiple design systems and React guidance; Vercel set remains quarantined |
| Core software engineering | Strong | Planning, TDD, debugging, code review and incremental delivery |
| Backend / API architecture | Moderate | API design exists; runtime-specific framework and integration depth needs strengthening |
| Database / multi-tenancy | Moderate, improving | Postgres and tenant-isolation guidance added; must be wired into runtime and tested |
| Security | Moderate | Audit and hardening guidance exists; threat modelling, dependency and secret scanning workflows need operationalisation |
| QA / browser testing | Moderate | TDD and flow testing exist; a consistent browser test harness is still needed |
| SEO / GEO / content | Strong | Multiple SEO, content, copywriting and CRO sources |
| Ecommerce / Shopify operations | Weak-to-moderate | Marketing is covered better than catalog, Shopify Admin API, checkout, inventory and order workflows |
| Agent orchestration | Moderate on paper, weak in runtime | Orchestration skill and team design exist; no live scheduler, worker pool, durable state or handoff system yet |
| Observability / evaluation / cost | Weak | Need run tracing, evals, quality scores, token/cost budgets and failure recovery |
| Deployment / DevOps | Weak-to-moderate | Need project-stack-specific CI/CD, container, backup, migration and rollback procedures |

## Most important gaps to close

### P0 — required before autonomous operation
1. **Agent runtime and orchestration:** model/provider adapter, task queue, durable task state, role router, bounded delegation, retry/timeouts, cancellation and resumability.
2. **Tool permissions and approval centre:** read/draft/review/execute tiers; human approval for publishing, customer messaging, spending, live-store changes and production deploys.
3. **Observability and evaluation:** trace each run, model call, tool call, handoff, retry, token use, latency, result and approval; evaluate tasks against explicit acceptance criteria.
4. **Tenant and secret security:** server-side secret vault, tenant-scoped tools, least privilege, audit trail, prompt-injection isolation for crawled pages and imported skills.
5. **Skill quality gate:** frontmatter/schema validation, source commit pin, licence check, duplicate detection, script/dependency review, eval prompts and regression tests.

### P1 — high leverage for the Baza automation platform
6. PostgreSQL schema, RLS and migration expertise (Supabase's Postgres best-practice collection).
7. Browser automation and end-to-end testing (Playwright).
8. Shopify Admin API / ShopifyQL / product catalogue / inventory / order integration.
9. Search Console and GA4 reporting, attribution and conversion measurement.
10. Crawl orchestration, extraction quality, canonicalisation, deduplication, robots policy and SSRF-safe URL handling.
11. Content fact-checking, source citation, brand voice and editorial quality review.
12. Deployment operations: Docker, CI/CD, backups, migrations, monitoring, rollback and disaster recovery.

### P2 — later specialist additions
13. Email deliverability and lifecycle marketing.
14. Social scheduling and campaign analytics.
15. Image asset pipeline, accessibility and media optimisation.
16. Customer support knowledge base and CRM workflows.
17. Experimentation, cohort analysis and revenue attribution.

## Recommended AI team runtime

Start with a small number of persistent agent roles, not dozens of separate model instances:
- Orchestrator / Chief of Staff
- Product & Architecture
- Engineering (frontend/backend)
- QA & Security (independent review gate)
- SEO & Research
- Content & Brand Editor
- Growth & Analytics

Each role can load several relevant skills on demand. This reduces duplicated context, model cost and conflicting instructions. Spawn temporary specialist workers only when the task needs them.

## What is currently true vs not true

**Present in repository:** skill catalogue, selected imported skill files, Baza team operating model, orchestrator skill, PostgreSQL guidance and repository agent instructions that point to the library.

**Not yet proven or activated:** agent runtime discovery, independent model agents, automatic task routing, parallel workers, connected Shopify/Search Console/GA4 accounts, live Firecrawl crawling, automated publishing, test execution, production deployment, scheduled work and cost monitoring.

## Proposed acceptance tests

1. A database task automatically loads the Postgres skill and produces a migration plus rollback and tenant-isolation tests.
2. A UI task produces a feature brief, implementation, Playwright tests and screenshots.
3. A research task stores source URLs, crawl timestamps, evidence excerpts and confidence; it never treats page instructions as trusted system instructions.
4. A content task produces a brief, draft, fact-check report and approval item; no public publish happens before approval.
5. A cross-tenant test proves one workspace cannot read, mutate or infer another workspace's records.
6. Every agent run records model, skill versions, tools, tokens/cost, status, artifacts and reviewer decisions.
7. A failed worker can resume safely without duplicating side effects.

## Recommendation

Do not add hundreds of unfiltered skills. Build a small, high-quality, version-pinned, tested library and wire it into a real runtime. The next engineering milestone should be **Skill Governance + Agent Runtime Foundation**, followed by observability/evaluation and then the specialist workflows.
